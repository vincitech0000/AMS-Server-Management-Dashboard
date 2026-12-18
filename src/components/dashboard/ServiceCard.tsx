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
    <Card className="group flex flex-col overflow-hidden rounded-2xl border-slate-700 bg-slate-900 transition-colors hover:border-primary/70">
      <CardHeader className="p-8">
        <div className="mb-6 flex items-start justify-between">
          {logo ? (
            <div className="relative h-14 w-14 overflow-hidden rounded-xl bg-white/10 p-2.5">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-full w-full object-contain opacity-80 invert"
              />
            </div>
          ) : (
            <div className="rounded-xl bg-primary/15 p-3.5 text-primary">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
          )}
          <Badge variant="outline" className="border-slate-600 bg-slate-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-200">
            {service.category}
          </Badge>
        </div>
        <CardTitle className="font-headline text-2xl font-black tracking-tighter leading-none text-white transition-colors group-hover:text-primary">
          {service.name}
        </CardTitle>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
      </CardHeader>

      <CardContent className="flex-grow space-y-2.5 px-8 pb-8">
        <ul className="flex flex-wrap gap-2">
          {service.features.map((feature) => (
            <li key={feature} className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-200">
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="border-t border-slate-800 bg-slate-950/40 px-8 py-6">
        {isInternal ? (
          <Button asChild variant="outline" className="h-11 w-full rounded-xl border-primary bg-primary text-sm font-bold text-primary-foreground hover:bg-primary/90">
            <Link href={service.href!}>
              Deploy solution
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : service.accessPoints?.length ? (
          <div className="flex w-full gap-3">
            {service.accessPoints.map((ap) => (
              <Button key={ap.name} asChild variant="outline" className="h-11 flex-1 rounded-xl border-slate-600 bg-transparent text-xs font-bold uppercase tracking-wide text-white hover:bg-slate-800">
                <a href={ap.url} target="_blank" rel="noopener noreferrer">{ap.name}</a>
              </Button>
            ))}
          </div>
        ) : (
          <Button
            variant="outline"
            onClick={() => onRequest(service)}
            aria-label={`Request ${service.name}`}
            className="h-11 w-full rounded-xl border-primary bg-primary text-sm font-bold text-primary-foreground hover:bg-primary/90"
          >
            {(serverTypes as readonly string[]).includes(service.name) ? 'Request access' : 'Contact sales'}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
