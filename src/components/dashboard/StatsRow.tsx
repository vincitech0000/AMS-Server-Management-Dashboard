'use client';

import { useEffect, useRef, useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import { Activity, Server, Shield, Zap } from 'lucide-react';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const STATS: { label: string; value: string; icon: IconType }[] = [
  { label: 'Carrier Uptime', value: '99.999%', icon: Shield },
  { label: 'Edge Nodes', value: '40+ Global', icon: Server },
  { label: 'NOC Latency', value: '~8ms Peak', icon: Activity },
  { label: 'Activation', value: 'Instant', icon: Zap },
];

const NUMBER = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/;

/** Counts a number from 0 up to its target once the element scrolls into view. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(NUMBER);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match) return;
    const el = ref.current;
    if (!el) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const run = () => {
      if (reduce) {
        setDisplay(value);
        return;
      }
      setDisplay(`${prefix}${(0).toFixed(decimals)}${suffix}`);
      const start = performance.now();
      const duration = 1200;
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref} aria-label={value}>{display}</span>;
}

export function StatsRow() {
  return (
    <div className="container relative z-20 mx-auto -mt-24 mb-24 px-4">
      <dl className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {STATS.map(({ label, value, icon: Icon }) => (
          <div key={label} className="stats-card group">
            <Icon className="mb-4 h-5 w-5 text-primary transition-transform group-hover:scale-110" aria-hidden="true" />
            <dt className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{label}</dt>
            <dd className="font-headline text-2xl font-black tracking-tighter text-white md:text-3xl">
              <CountUp value={value} />
            </dd>
            <Icon className="absolute right-0 top-0 h-12 w-12 p-3 opacity-5 transition-opacity group-hover:opacity-10" aria-hidden="true" />
          </div>
        ))}
      </dl>
    </div>
  );
}
