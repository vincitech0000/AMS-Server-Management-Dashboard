import type { ComponentType, SVGProps } from 'react';
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Database, DollarSign, Globe, MessageSquare, Phone, Server, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Service, ServiceIconName } from '@/config/services';
import { serverTypes } from '@/config/rates';
import placeholderImages from '@/app/lib/placeholder-images.json';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const ICONS: Record<ServiceIconName, IconType> = {
  phone: Phone,
  globe: Globe,
  server: Server,
  message: MessageSquare,
  dollar: DollarSign,
  database: Database,
  users: Users,
  trending: TrendingUp,
};

interface ServiceCardProps {
  service: Service;
  onRequest: (service: Service) => void;
}

export function ServiceCard({ service, onRequest }: ServiceCardProps) {
  const Icon = ICONS[service.icon] ?? ShoppingCart;
  const logo = service.logoKey ? placeholderImages[service.logoKey] : undefined;
  const isInternal = Boolean(service.href);

  return (
    <Card className="group flex flex-col overflow-hidden rounded-[2rem] border-slate-800 glass-card card-hover">
      <CardHeader className="p-8">
        <div className="mb-6 flex items-start justify-between">
          {logo ? (
            <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-white/10 p-2.5 shadow-inner transition-transform duration-500 group-hover:scale-110">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-full w-full object-contain opacity-80 invert"
              />
            </div>
          ) : (
            <div className="rounded-2xl bg-primary/20 p-4 text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
          )}
          <Badge variant="outline" className="border-primary/40 bg-primary/10 px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-primary">
            {service.category}
          </Badge>
        </div>
        <CardTitle className="font-headline text-2xl font-black tracking-tighter leading-none text-white transition-colors group-hover:text-primary">
          {service.name}
        </CardTitle>
        <p className="mt-3 text-xs font-semibold leading-relaxed text-slate-400">{service.description}</p>
      </CardHeader>

      <CardContent className="flex-grow space-y-2.5 px-8 pb-8">
        {service.features.map((feature) => (
          <div key={feature} className="flex items-center text-[10px] font-bold text-slate-300">
            <span className="mr-3 h-2 w-2 rounded-full border border-primary/30 bg-primary/40" aria-hidden="true" />
            {feature}
          </div>
        ))}
      </CardContent>

      <CardFooter className="border-t border-white/5 bg-white/[0.02] px-8 py-6">
        {isInternal ? (
          <Button asChild variant="outline" className="h-12 w-full rounded-2xl border-primary/40 bg-transparent text-[10px] font-black uppercase tracking-widest text-white hover:bg-primary">
            <Link href={service.href!}>
              Deploy Solution
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : service.accessPoints?.length ? (
          <div className="flex w-full gap-3">
            {service.accessPoints.map((ap) => (
              <Button key={ap.name} asChild variant="outline" className="h-12 flex-1 rounded-2xl border-white/10 bg-transparent text-[10px] font-black uppercase tracking-tighter text-slate-300 hover:bg-primary">
                <a href={ap.url} target="_blank" rel="noopener noreferrer">{ap.name}</a>
              </Button>
            ))}
          </div>
        ) : (
          <Button
            variant="outline"
            onClick={() => onRequest(service)}
            aria-label={`Request ${service.name}`}
            className="h-12 w-full rounded-2xl border-primary/40 bg-transparent text-[10px] font-black uppercase tracking-widest text-white hover:bg-primary"
          >
            {(serverTypes as readonly string[]).includes(service.name) ? 'Request Access' : 'Contact Sales'}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
