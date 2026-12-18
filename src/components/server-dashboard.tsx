'use client';

import { useState } from 'react';
import { SiteHeader } from './dashboard/SiteHeader';
import { Hero } from './dashboard/Hero';
import { StatsRow } from './dashboard/StatsRow';
import { ServiceGrid } from './dashboard/ServiceGrid';
import { ScalingSection, SiteFooter } from './dashboard/Footer';
import { FloatingContact } from './dashboard/FloatingContact';
import { OrderDialog } from './dashboard/OrderDialog';
import { RateDeskDialog } from './dashboard/RateDeskDialog';

export function ServerDashboard() {
  const [orderOpen, setOrderOpen] = useState(false);
  const [rateDeskOpen, setRateDeskOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground selection:bg-primary/30">
      <div className="bg-grid pointer-events-none fixed inset-0 z-0 opacity-20" aria-hidden="true" />
      <SiteHeader onProvision={() => setOrderOpen(true)} />
      <FloatingContact />

      <main className="relative z-10 flex-grow">
        <Hero onGetStarted={() => setOrderOpen(true)} onRateDesk={() => setRateDeskOpen(true)} />
        <StatsRow />
        <ServiceGrid />
        <ScalingSection onJoin={() => setOrderOpen(true)} />
      </main>

      <SiteFooter />
      <OrderDialog open={orderOpen} onOpenChange={setOrderOpen} />
      <RateDeskDialog open={rateDeskOpen} onOpenChange={setRateDeskOpen} />
    </div>
  );
}
