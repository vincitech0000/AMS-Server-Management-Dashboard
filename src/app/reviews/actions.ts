'use server';

import { headers } from 'next/headers';
import { z } from 'zod';
import { createCaptchaChallenge, verifyCaptcha, type CaptchaChallenge } from '@/server/captcha';
import { listApprovedReviews, saveReview, type StoredReview } from '@/server/review-store';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const recentByIp = new Map<string, number[]>();

function clientKey(h: Headers): string {
  return (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
}

function overRateLimit(key: string): boolean {
  const now = Date.now();
  const hits = (recentByIp.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_LIMIT) {
    recentByIp.set(key, hits);
    return true;
  }
  hits.push(now);
  recentByIp.set(key, hits);
  return false;
}

export async function getCaptchaChallenge(): Promise<CaptchaChallenge> {
  return createCaptchaChallenge();
}

const submissionSchema = z.object({
  serviceName: z.string().min(1, 'Choose a service or Support.').max(60),
  serviceRating: z.coerce.number().int().min(1, 'Rate the service.').max(5),
  supportRating: z.coerce.number().int().min(1, 'Rate our support.').max(5),
  comment: z
    .string()
    .trim()
    .min(20, 'Please write at least 20 characters.')
    .max(1000, 'Please keep it under 1000 characters.'),
  displayName: z.string().trim().max(60).optional(),
  captchaToken: z.string().min(1, 'Please complete the verification.'),
  captchaAnswer: z.string().trim().min(1, 'Enter the code shown in the image.').max(12),
  website: z.string().max(0).optional(), // honeypot: must stay empty
});

export type SubmitResult =
  | { ok: true }
  | { ok: false; errors: Record<string, string>; message: string };

export async function submitReview(formData: FormData): Promise<SubmitResult> {
  // Honeypot: real users never fill this hidden field.
  if (formData.get('website')) return { ok: true };

  if (overRateLimit(clientKey(await headers()))) {
    return { ok: false, errors: {}, message: 'Too many submissions. Please try again in a few minutes.' };
  }

  const parsed = submissionSchema.safeParse({
    serviceName: formData.get('serviceName'),
    serviceRating: formData.get('serviceRating'),
    supportRating: formData.get('supportRating'),
    comment: formData.get('comment'),
    displayName: formData.get('displayName') || undefined,
    captchaToken: formData.get('captchaToken'),
    captchaAnswer: formData.get('captchaAnswer'),
    website: formData.get('website') ?? undefined,
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!errors[key]) errors[key] = issue.message;
    }
    return { ok: false, errors, message: 'Please fix the highlighted fields.' };
  }

  const data = parsed.data;
  if (!verifyCaptcha(data.captchaToken, data.captchaAnswer)) {
    return {
      ok: false,
      errors: { captchaAnswer: 'That code is incorrect or expired. Please try the new code.' },
      message: 'Verification failed.',
    };
  }

  try {
    await saveReview({
      serviceName: data.serviceName,
      serviceRating: data.serviceRating,
      supportRating: data.supportRating,
      comment: data.comment,
      displayName: data.displayName || undefined,
    });
  } catch (error) {
    console.error('Failed to save review:', error);
    return { ok: false, errors: {}, message: 'We could not save your review. Please try again later.' };
  }

  return { ok: true };
}

export async function getApprovedReviews(): Promise<StoredReview[]> {
  try {
    return await listApprovedReviews();
  } catch (error) {
    console.error('Failed to load reviews:', error);
    return [];
  }
}
