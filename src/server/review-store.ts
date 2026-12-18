import 'server-only';
import { cert, getApps, initializeApp, applicationDefault, type App } from 'firebase-admin/app';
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

/** Saves a review as "pending" until it is approved. */
export async function saveReview(input: ReviewInput): Promise<void> {
  await getFirestore(app()).collection(COLLECTION).add({
    ...input,
    status: 'pending',
    createdAt: FieldValue.serverTimestamp(),
  });
}

/** Returns approved reviews only, newest first. */
export async function listApprovedReviews(limit = 50): Promise<StoredReview[]> {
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
