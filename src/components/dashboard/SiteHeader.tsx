'use client';

import Link from 'next/link';
import { Database, Network, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface SiteHeaderProps {
  onProvision: () => void;
}

export function SiteHeader({ onProvision }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-[100] w-full border-b bg-background/70 backdrop-blur-3xl">
      <div className="container mx-auto flex h-20 items-center justify-between gap-4 px-4">
        <Link href="/" className="group flex items-center gap-4">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-[1.2rem] border border-white/5 bg-[#0a0f1d] p-3 shadow-2xl transition-transform group-hover:scale-105">
            <Network className="h-8 w-8 text-indigo-400" aria-hidden="true" />
            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d4d]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#40ff00]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#0099ff]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-black uppercase leading-none tracking-tighter text-white">AMS CLOUD</span>
            <span className="mt-1.5 text-[10px] font-black uppercase tracking-[0.6em] text-indigo-400/80">Infrastructure</span>
          </div>
        </Link>

        <nav className="flex items-center gap-4" aria-label="Primary">
          <Button asChild variant="ghost" size="sm" className="hidden rounded-full px-6 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white lg:flex">
            <a href="http://173.208.201.150:7948" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Database className="h-4 w-4" aria-hidden="true" />
              Wholesale CDR
            </a>
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden rounded-full px-6 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white sm:flex">
            <Link href="/server-status" className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" aria-hidden="true" />
              NOC Monitor
            </Link>
          </Button>
          <Separator orientation="vertical" className="mx-2 hidden h-8 bg-white/10 sm:block" />
          <Button onClick={onProvision} className="h-11 rounded-full px-8 text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/30 hover:scale-105">
            <Zap className="mr-2 h-4 w-4" aria-hidden="true" />
            Provision
          </Button>
        </nav>
      </div>
    </header>
  );
}
