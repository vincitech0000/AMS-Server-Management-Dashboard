import { LayoutGrid } from 'lucide-react';
import { ServiceCard } from './ServiceCard';
import { services } from '@/config/services';

export function ServiceGrid() {
  return (
    <section className="container mx-auto mb-32 px-4" aria-labelledby="portfolio-heading">
      <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl border border-primary/40 bg-primary/20 p-3 text-primary">
            <LayoutGrid className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 id="portfolio-heading" className="font-headline text-3xl font-black uppercase tracking-tighter text-white">
            Enterprise Portfolio
          </h2>
        </div>
        <div className="ml-8 hidden h-[2px] flex-grow bg-gradient-to-r from-primary/20 to-transparent md:block" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service.name} service={service} />
        ))}
      </div>
    </section>
  );
}
