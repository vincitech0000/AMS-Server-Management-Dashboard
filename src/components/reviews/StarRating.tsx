'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  error?: string;
}

export function StarRating({ label, value, onChange, error }: StarRatingProps) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className="space-y-2">
      <span id={`${label}-label`} className="text-xs font-bold uppercase tracking-wider text-slate-300">{label}</span>
      <div role="radiogroup" aria-labelledby={`${label}-label`} className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(5, (value || 0) + 1));
              if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(1, (value || 2) - 1));
            }}
            className="rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Star className={`h-8 w-8 transition-colors ${n <= shown ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} aria-hidden="true" />
          </button>
        ))}
      </div>
      {error && <p role="alert" className="text-xs font-semibold text-red-400">{error}</p>}
    </div>
  );
}
