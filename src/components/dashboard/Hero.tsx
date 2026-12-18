'use client';

import Image from 'next/image';
import { ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/app/lib/placeholder-images.json';

interface HeroProps {
  onGetStarted: () => void;
  onRateDesk: () => void;
}

export function Hero({ onGetStarted, onRateDesk }: HeroProps) {
  const bg = placeholderImages.heroCluster;
  return (
    <section className="relative overflow-hidden pb-32 pt-20 md:pb-48 md:pt-32">
      <div className="absolute inset-0 z-0">
        <Image
          src={bg.src}
          alt={bg.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.15] mix-blend-overlay grayscale"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/20 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary-foreground">
          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
          Tier-4 Enterprise Nodes
        </div>
        <h1 className="mb-8 font-headline text-5xl font-black leading-[0.9] tracking-tighter text-white md:text-8xl">
          Next-Gen <br />
          <span className="bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">Infrastructure.</span>
        </h1>
        <p className="mx-auto mb-12 max-w-2xl text-sm font-semibold leading-relaxed text-slate-300 opacity-90 md:text-xl">
          Mission-critical solutions for high-performance VoIP operations.
          Unmatched scalability for VOS3000, VICIBOX, and FusionPBX clusters.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <Button size="lg" onClick={onGetStarted} className="h-14 rounded-full px-12 text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/30">
            Get Started
          </Button>
          <Button size="lg" variant="outline" onClick={onRateDesk} className="h-14 rounded-full border-white/20 bg-white/5 px-12 text-xs font-black uppercase tracking-widest backdrop-blur">
            Rate Desk
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
