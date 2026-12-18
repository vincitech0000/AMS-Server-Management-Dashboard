'use client';

import { useMemo, useState } from 'react';
import { LayoutGrid, Search, X } from 'lucide-react';
import { ServiceCard } from './ServiceCard';
import { services, type Service } from '@/config/services';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ServiceGridProps {
  onRequest: (service: Service) => void;
}

const ALL = 'All';

export function ServiceGrid({ onRequest }: ServiceGridProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(services.map((s) => s.category)))],
    [],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCategory = category === ALL || s.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [s.name, s.category, s.type, s.description, ...s.features].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  const hasFilters = query.trim() !== '' || category !== ALL;

  return (
    <section id="portfolio" className="container mx-auto mb-32 scroll-mt-24 px-4" aria-labelledby="portfolio-heading">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl border border-primary/40 bg-primary/20 p-3 text-primary">
            <LayoutGrid className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 id="portfolio-heading" className="font-headline text-3xl font-black uppercase tracking-tighter text-white">
            Enterprise Portfolio
          </h2>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <Input
            type="search"
            aria-label="Search services"
            placeholder="Search services or features"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-12 rounded-2xl border-slate-700 bg-slate-900/80 pl-11 pr-4 text-sm font-semibold text-white placeholder:text-slate-500 focus-visible:ring-primary"
          />
        </div>
      </div>

      <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-slate-700 bg-slate-900/60 text-slate-400 hover:border-primary/50 hover:text-white'
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <p className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-500" aria-live="polite">
        Showing {visible.length} of {services.length} services
      </p>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((service) => (
            <ServiceCard key={service.name} service={service} onRequest={onRequest} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-700 p-12 text-center">
          <p className="mb-4 text-sm font-semibold text-slate-400">No services match &ldquo;{query}&rdquo;.</p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery('');
              setCategory(ALL);
            }}
            className="rounded-full border-slate-700 text-xs font-black uppercase tracking-widest"
          >
            <X className="mr-2 h-4 w-4" aria-hidden="true" />
            Clear filters
          </Button>
        </div>
      )}

      {visible.length > 0 && hasFilters && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory(ALL);
            }}
            className="text-xs font-black uppercase tracking-widest text-primary underline-offset-4 hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
