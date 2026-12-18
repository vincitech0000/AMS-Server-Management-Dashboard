import 'server-only';

import { createHash, createHmac, randomBytes, timingSafeEqual } from 'crypto';

/**
 * Server-verified captcha. The answer is never sent to the browser: the
 * client only receives an image plus a signed token that carries a salted
 * hash of the answer. Submissions are checked against that token here.
 */

const CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I/L
const LIFETIME_MS = 5 * 60 * 1000;

function secret(): string {
  const configured = process.env.CAPTCHA_SECRET;
  if (configured && configured.length >= 32) return configured;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('CAPTCHA_SECRET must be set (32+ characters) in production.');
  }
  return DEV_SECRET;
}
// Random per process: development tokens are invalid after a restart.
const DEV_SECRET = randomBytes(32).toString('hex');

const usedNonces = new Map<string, number>();
function markUsed(nonce: string, expiresAt: number) {
  const now = Date.now();
  for (const [key, exp] of usedNonces) if (exp < now) usedNonces.delete(key);
  usedNonces.set(nonce, expiresAt);
}

const sha = (value: string) => createHash('sha256').update(value).digest('hex');
const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('base64url');

function randomCode(length = 5): string {
  const bytes = randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i++) out += CHARSET[bytes[i] % CHARSET.length];
  return out;
}

function renderSvg(code: string): string {
  const width = 220;
  const height = 70;
  const lines = Array.from({ length: 6 }, () => {
    const x1 = randomBytes(1)[0] % width, y1 = randomBytes(1)[0] % height;
    const x2 = randomBytes(1)[0] % width, y2 = randomBytes(1)[0] % height;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#475569" stroke-width="2"/>`;
  }).join('');
  const letters = code.split('').map((ch, i) => {
    const x = 22 + i * 38;
    const y = 46 + (randomBytes(1)[0] % 9) - 4;
    const rot = (randomBytes(1)[0] % 31) - 15;
    return `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" font-family="monospace" font-size="34" font-weight="700" fill="#c7d2fe">${ch}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" rx="12" fill="#0f172a"/>${lines}${letters}</svg>`;
}

export interface CaptchaChallenge {
  token: string;
  imageSrc: string;
  expiresAt: number;
}

export function createCaptchaChallenge(): CaptchaChallenge {
  const code = randomCode();
  const salt = randomBytes(16).toString('hex');
  const nonce = randomBytes(12).toString('hex');
  const expiresAt = Date.now() + LIFETIME_MS;
  const payload = Buffer.from(JSON.stringify({ e: expiresAt, s: salt, h: sha(code + salt), n: nonce })).toString('base64url');
  const token = `${payload}.${sign(payload)}`;
  const imageSrc = `data:image/svg+xml;base64,${Buffer.from(renderSvg(code)).toString('base64')}`;
  return { token, imageSrc, expiresAt };
}

/** Returns true only for a valid, unexpired, unused token with the right answer. */
export function verifyCaptcha(token: string, answer: string): boolean {
  const [payload, mac] = token.split('.');
  if (!payload || !mac) return false;

  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;

  let data: { e: number; s: string; h: string; n: string };
  try {
    data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    return false;
  }
  if (typeof data.e !== 'number' || Date.now() > data.e) return false;
  if (usedNonces.has(data.n)) return false;

  const normalized = answer.trim().toUpperCase();
  if (sha(normalized + data.s) !== data.h) return false;

  markUsed(data.n, data.e);
  return true;
}
