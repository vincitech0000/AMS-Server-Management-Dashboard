'use client';

import { useCallback, useState, type ReactNode } from 'react';
import type { Service } from '@/config/services';
import { SiteHeader } from './dashboard/SiteHeader';
import { Hero } from './dashboard/Hero';
import { StatsRow } from './dashboard/StatsRow';
import { ServiceGrid } from './dashboard/ServiceGrid';
import { ScalingSection, SiteFooter } from './dashboard/Footer';
import { FloatingContact } from './dashboard/FloatingContact';
import { OrderDialog } from './dashboard/OrderDialog';
import { RateDeskDialog } from './dashboard/RateDeskDialog';

export function ServerDashboard({ reviews }: { reviews?: ReactNode }) {
  const [orderOpen, setOrderOpen] = useState(false);
  const [orderModule, setOrderModule] = useState<string | undefined>(undefined);
  const [rateDeskOpen, setRateDeskOpen] = useState(false);

  const openOrder = useCallback((module?: string) => {
    setOrderModule(module);
    setOrderOpen(true);
  }, []);

  const requestService = useCallback((service: Service) => openOrder(service.name), [openOrder]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground selection:bg-primary/30">
      <div className="bg-grid pointer-events-none fixed inset-0 z-0 opacity-20" aria-hidden="true" />
      <a href="#portfolio" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to portfolio
      </a>
      <SiteHeader onProvision={() => openOrder()} onRateDesk={() => setRateDeskOpen(true)} />
      <FloatingContact />

      <main className="relative z-10 flex-grow">
        <Hero onGetStarted={() => openOrder()} onRateDesk={() => setRateDeskOpen(true)} />
        <StatsRow />
        <ServiceGrid onRequest={requestService} />
        {reviews}
        <ScalingSection onJoin={() => openOrder()} />
      </main>

      <SiteFooter />
      <OrderDialog open={orderOpen} onOpenChange={setOrderOpen} initialModule={orderModule} />
      <RateDeskDialog open={rateDeskOpen} onOpenChange={setRateDeskOpen} />
    </div>
  );
}
