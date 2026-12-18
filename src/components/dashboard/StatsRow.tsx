import type { ComponentType, SVGProps } from 'react';
import { Activity, Cpu, Server, Shield, Zap } from 'lucide-react';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const STATS: { label: string; value: string; icon: IconType }[] = [
  { label: 'Carrier Uptime', value: '99.999%', icon: Shield },
  { label: 'Edge Nodes', value: '40+ Global', icon: Server },
  { label: 'NOC Latency', value: '~8ms Peak', icon: Activity },
  { label: 'Activation', value: 'Instant', icon: Zap },
];

export function StatsRow() {
  return (
    <div className="container relative z-20 mx-auto -mt-24 mb-24 px-4">
      <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {STATS.map(({ label, value, icon: Icon }) => (
          <div key={label} className="stats-card group">
            <Icon className="mb-4 h-5 w-5 text-primary transition-transform group-hover:scale-110" aria-hidden="true" />
            <dt className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{label}</dt>
            <dd className="font-headline text-3xl font-black tracking-tighter text-white">{value}</dd>
            <Icon className="absolute right-0 top-0 h-12 w-12 p-3 opacity-5 transition-opacity group-hover:opacity-10" aria-hidden="true" />
          </div>
        ))}
      </dl>
    </div>
  );
}
