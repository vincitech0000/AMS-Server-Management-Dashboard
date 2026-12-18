'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Activity, Calculator, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/app/lib/placeholder-images.json';

interface HeroProps {
  onGetStarted: () => void;
  onRateDesk: () => void;
}

const PATHS = [
  { title: 'Provision a node', body: 'Pick a module and capacity. Get a reserved slot in minutes.', icon: Zap, action: 'start' as const },
  { title: 'Check wholesale rates', body: 'Live termination pricing for USA, Canada and Puerto Rico routes.', icon: Calculator, action: 'rates' as const },
  { title: 'Watch the NOC', body: 'Real-time status for the global server nodes.', icon: Activity, href: '/server-status' },
];

export function Hero({ onGetStarted, onRateDesk }: HeroProps) {
  const bg = placeholderImages.heroCluster;

  return (
    <section className="relative overflow-hidden border-b border-slate-800 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image src={bg.src} alt="" fill priority sizes="100vw" className="object-cover opacity-[0.08] grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-background" />
      </div>

      <div className="container relative z-10 mx-auto grid items-center gap-12 px-4 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-md border border-primary/50 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-200">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Tier-4 enterprise nodes
          </p>
          <h1 className="font-headline text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl">
            Carrier-grade <span className="text-primary">VoIP infrastructure</span>, ready in minutes.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
            Managed VOS3000, VICIBOX, FusionPBX and billing clusters built for high-concurrency operations.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button size="lg" onClick={onGetStarted} className="h-14 rounded-xl px-8 text-sm font-bold shadow-lg shadow-primary/25">
              Get started
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="outline" onClick={onRateDesk} className="h-14 rounded-xl border-slate-600 bg-transparent px-8 text-sm font-bold text-white hover:bg-slate-800">
              View rate desk
            </Button>
          </div>
        </div>

        <aside aria-label="Next steps" className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl md:p-8">
          <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-400">Where to start</h2>
          <ul className="divide-y divide-slate-800">
            {PATHS.map(({ title, body, icon: Icon, ...rest }) => {
              const content = (
                <>
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-bold text-white">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-300">{body}</span>
                  </span>
                  <ArrowRight className="mt-3 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
                </>
              );
              const cls = 'group flex w-full items-start gap-4 py-5 text-left transition-colors first:pt-0 last:pb-0 hover:text-white';
              return (
                <li key={title}>
                  {'href' in rest && rest.href ? (
                    <Link href={rest.href} className={cls}>{content}</Link>
                  ) : (
                    <button type="button" className={cls} onClick={rest.action === 'rates' ? onRateDesk : onGetStarted}>{content}</button>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}
