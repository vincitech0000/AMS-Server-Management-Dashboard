import { Star } from 'lucide-react';
import { getApprovedReviews } from '@/app/reviews/actions';
import { RateUsButton } from './RateUsButton';

function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${label}: ${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`h-4 w-4 ${n <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} aria-hidden="true" />
      ))}
    </span>
  );
}

const avg = (values: number[]) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0);

export async function ReviewsSection() {
  const reviews = await getApprovedReviews();
  const serviceAvg = avg(reviews.map((r) => r.serviceRating));
  const supportAvg = avg(reviews.map((r) => r.supportRating));

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="container mx-auto mb-24 scroll-mt-24 px-4">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="reviews-heading" className="font-headline text-3xl font-bold tracking-tight text-white md:text-4xl">Client reviews</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            Honest feedback from operators who use our services and support.
          </p>
        </div>
        <RateUsButton />
      </div>

      {reviews.length > 0 ? (
        <>
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Reviews</p>
              <p className="mt-2 font-headline text-3xl font-bold text-white">{reviews.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Service</p>
              <p className="mt-2 flex items-center gap-3 font-headline text-3xl font-bold text-white">
                {serviceAvg.toFixed(1)} <Stars value={serviceAvg} label="Average service rating" />
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Support</p>
              <p className="mt-2 flex items-center gap-3 font-headline text-3xl font-bold text-white">
                {supportAvg.toFixed(1)} <Stars value={supportAvg} label="Average support rating" />
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.id} className="flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-slate-200">{r.serviceName}</span>
                  <span className="text-xs text-slate-400">{new Date(r.createdAt).toISOString().slice(0, 10)}</span>
                </div>
                <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-300">
                  <span className="flex items-center gap-2">Service <Stars value={r.serviceRating} label="Service rating" /></span>
                  <span className="flex items-center gap-2">Support <Stars value={r.supportRating} label="Support rating" /></span>
                </div>
                <p className="flex-grow text-sm leading-relaxed text-slate-200">&ldquo;{r.comment}&rdquo;</p>
                <p className="mt-4 text-xs font-bold text-slate-400">{r.displayName || 'Anonymous client'}</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-600 p-10 text-center">
          <p className="text-sm font-semibold text-slate-300">No published reviews yet. Be the first to rate us.</p>
        </div>
      )}
    </section>
  );
}
