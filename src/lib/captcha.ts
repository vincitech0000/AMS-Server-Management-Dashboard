const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * Generates a random verification code. This is a UX speed bump only,
 * not a security control: the check runs in the browser.
 */
export function generateCaptcha(length = 6): string {
  let code = '';
  for (let i = 0; i < length; i++) {
    code += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
  }
  return code;
}

export function captchaMatches(expected: string, input: string): boolean {
  return input.trim().toUpperCase() === expected.toUpperCase();
}
