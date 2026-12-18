'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Database, Network, Zap, Activity, LayoutGrid, Calculator } from 'lucide-react';

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const CDR_URL = 'http://173.208.201.150:7948';

interface SiteHeaderProps {
  onProvision: () => void;
  onRateDesk: () => void;
}

export function SiteHeader({ onProvision, onRateDesk }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeAnd = (action: () => void) => () => {
    setMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-white/5 bg-background/80 backdrop-blur-3xl">
      <div className="container mx-auto flex h-20 items-center justify-between gap-4 px-4">
        <Link href="/" className="group flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/5 bg-[#0a0f1d] shadow-2xl transition-transform group-hover:scale-105 md:h-14 md:w-14">
            <Network className="h-7 w-7 text-indigo-400" aria-hidden="true" />
            <div className="absolute bottom-1.5 left-0 right-0 flex justify-center gap-1" aria-hidden="true">
              <span className="h-1 w-1 rounded-full bg-[#ff4d4d]" />
              <span className="h-1 w-1 rounded-full bg-[#40ff00]" />
              <span className="h-1 w-1 rounded-full bg-[#0099ff]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-xl font-black uppercase leading-none tracking-tighter text-white md:text-2xl">AMS CLOUD</span>
            <span className="mt-1 text-[9px] font-black uppercase tracking-[0.5em] text-indigo-400/80 md:text-[10px]">Infrastructure</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          <Button asChild variant="ghost" size="sm" className="rounded-full px-4 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white">
            <a href="#portfolio">Portfolio</a>
          </Button>
          <Button variant="ghost" size="sm" onClick={onRateDesk} className="rounded-full px-4 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white">
            Rate Desk
          </Button>
          <Button asChild variant="ghost" size="sm" className="rounded-full px-4 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white">
            <Link href="/server-status" className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" aria-hidden="true" />
              NOC Monitor
            </Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="rounded-full px-4 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white">
            <a href={CDR_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Database className="h-4 w-4" aria-hidden="true" />
              Wholesale CDR
            </a>
          </Button>
          <Separator orientation="vertical" className="mx-2 h-8 bg-white/10" />
          <Button onClick={onProvision} className="h-11 rounded-full px-6 text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/30 transition-transform hover:scale-105">
            <Zap className="mr-2 h-4 w-4" aria-hidden="true" />
            Provision
          </Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Button onClick={onProvision} size="sm" className="h-10 rounded-full px-4 text-[10px] font-black uppercase tracking-widest">
            <Zap className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Provision
          </Button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-full border-white/15 bg-transparent" aria-label="Open menu">
                <MenuIcon className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="z-[150] w-[85%] max-w-sm border-white/10 bg-slate-950 p-0 text-white">
              <SheetHeader className="border-b border-white/10 p-6 text-left">
                <SheetTitle className="font-headline text-xl font-black uppercase tracking-tighter text-white">Menu</SheetTitle>
                <SheetDescription className="text-[10px] font-black uppercase tracking-widest text-slate-500">Quick navigation</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-2 p-4" aria-label="Mobile">
                <a href="#portfolio" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 rounded-2xl p-4 text-sm font-black uppercase tracking-widest hover:bg-white/5">
                  <LayoutGrid className="h-5 w-5 text-primary" aria-hidden="true" /> Portfolio
                </a>
                <button type="button" onClick={closeAnd(onRateDesk)} className="flex items-center gap-4 rounded-2xl p-4 text-left text-sm font-black uppercase tracking-widest hover:bg-white/5">
                  <Calculator className="h-5 w-5 text-primary" aria-hidden="true" /> Rate Desk
                </button>
                <Link href="/server-status" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 rounded-2xl p-4 text-sm font-black uppercase tracking-widest hover:bg-white/5">
                  <Activity className="h-5 w-5 text-green-500" aria-hidden="true" /> NOC Monitor
                </Link>
                <a href={CDR_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 rounded-2xl p-4 text-sm font-black uppercase tracking-widest hover:bg-white/5">
                  <Database className="h-5 w-5 text-primary" aria-hidden="true" /> Wholesale CDR
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
