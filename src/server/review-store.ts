import 'server-only';
import { cert, getApps, initializeApp, applicationDefault, type App } from 'firebase-admin/app';
import { createHash } from 'crypto';
import { getFirestore, FieldValue, Timestamp } from 'firebase-admin/firestore';

export interface ReviewInput {
  serviceName: string;      // a service name or "Support"
  serviceRating: number;    // 1-5
  supportRating: number;    // 1-5
  comment: string;
  displayName?: string;
}

export interface StoredReview extends ReviewInput {
  id: string;
  createdAt: number;
}

const COLLECTION = 'reviews';

function app(): App {
  if (getApps().length) return getApps()[0];
  // On Firebase App Hosting, applicationDefault() uses the built-in service account.
  // Locally, set GOOGLE_APPLICATION_CREDENTIALS to a service account key file.
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  return initializeApp(
    json ? { credential: cert(JSON.parse(json)) } : { credential: applicationDefault() },
  );
}

// Development-only list, used when no Firebase credentials are configured.
const memoryReviews: (ReviewInput & { id: string; status: string; createdAt: number })[] = [];

/** Saves a review as "pending" until it is approved. */
export async function saveReview(input: ReviewInput): Promise<void> {
  if (useMemory()) {
    memoryReviews.push({ ...input, id: String(memoryReviews.length + 1), status: 'pending', createdAt: Date.now() });
    return;
  }
  await getFirestore(app()).collection(COLLECTION).add({
    ...input,
    status: 'pending',
    createdAt: FieldValue.serverTimestamp(),
  });
}

/** Returns approved reviews only, newest first. */
export async function listApprovedReviews(limit = 50): Promise<StoredReview[]> {
  if (useMemory()) {
    return memoryReviews
      .filter((r) => r.status === 'approved')
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, limit);
  }
  const snap = await getFirestore(app())
    .collection(COLLECTION)
    .where('status', '==', 'approved')
    .orderBy('createdAt', 'desc')
    .limit(limit)
    .get();
  return snap.docs.map((doc) => {
    const d = doc.data();
    const created = d.createdAt instanceof Timestamp ? d.createdAt.toMillis() : Date.now();
    return {
      id: doc.id,
      serviceName: d.serviceName,
      serviceRating: d.serviceRating,
      supportRating: d.supportRating,
      comment: d.comment,
      displayName: d.displayName,
      createdAt: created,
    };
  });
}

// ---- Rate limiting and one-use captcha tokens -------------------------------
// Stored in Firestore so every serverless instance shares the same state.
// The in-memory fallback is only used in development or when REVIEW_STORE=memory.

const memoryRate = new Map<string, { count: number; windowStart: number }>();
const memoryNonces = new Map<string, number>();

function useMemory(): boolean {
  if (process.env.REVIEW_STORE === 'memory') return true;
  const hasCredentials = Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_JSON || process.env.GOOGLE_APPLICATION_CREDENTIALS);
  return !hasCredentials && process.env.NODE_ENV !== 'production';
}

const hashKey = (value: string) => createHash('sha256').update(value).digest('hex');

/** Returns true if the request is allowed; counts it against the window. */
export async function rateLimitHit(key: string, limit: number, windowMs: number): Promise<boolean> {
  const now = Date.now();
  if (useMemory()) {
    const entry = memoryRate.get(key);
    const fresh = !entry || now - entry.windowStart >= windowMs;
    const current = fresh ? { count: 0, windowStart: now } : entry;
    if (current.count >= limit) return false;
    memoryRate.set(key, { count: current.count + 1, windowStart: current.windowStart });
    return true;
  }

  const db = getFirestore(app());
  const ref = db.collection('rate_limits').doc(hashKey(key));
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.data();
    const fresh = !data || now - (data.windowStart as number) >= windowMs;
    const count = fresh ? 0 : (data!.count as number);
    const windowStart = fresh ? now : (data!.windowStart as number);
    if (count >= limit) return false;
    tx.set(ref, { count: count + 1, windowStart, expiresAt: Timestamp.fromMillis(windowStart + windowMs) });
    return true;
  });
}

/** Returns true only the first time a captcha nonce is seen. */
export async function consumeCaptchaNonce(nonce: string, expiresAt: number): Promise<boolean> {
  if (useMemory()) {
    if (memoryNonces.has(nonce)) return false;
    const now = Date.now();
    for (const [key, exp] of memoryNonces) if (exp < now) memoryNonces.delete(key);
    memoryNonces.set(nonce, expiresAt);
    return true;
  }

  const db = getFirestore(app());
  const ref = db.collection('captcha_nonces').doc(hashKey(nonce));
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists) return false;
    tx.create(ref, { expiresAt: Timestamp.fromMillis(expiresAt) });
    return true;
  });
}
