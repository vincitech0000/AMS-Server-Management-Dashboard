import { Cpu, Globe, Network, Shield } from 'lucide-react';

const PILLARS = [
  { title: 'DDoS Protection', body: 'Enterprise-grade filtering with real-time threat mitigation.', icon: Shield },
  { title: 'Anycast DNS', body: 'Proprietary routing network ensuring lowest global latency.', icon: Globe },
  { title: 'NVMe Storage', body: 'High-performance drive arrays for ultra-fast CDR processing.', icon: Cpu },
];

export function ScalingSection({ onJoin }: { onJoin: () => void }) {
  return (
    <section className="container relative mx-auto mb-24 overflow-hidden rounded-[4rem] border border-primary/20 bg-slate-900/50 px-4 py-24 shadow-2xl">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 text-white opacity-[0.03]" aria-hidden="true">
        <Network className="h-full w-full -translate-x-1/4 -rotate-12" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl space-y-12 text-center">
        <div className="space-y-6">
          <h2 className="font-headline text-4xl font-black uppercase leading-none tracking-tighter text-white md:text-6xl">
            Global Scaling <br /><span className="text-primary">Starts Here.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg font-semibold text-slate-400">
            Our clusters are engineered for high-concurrency VoIP operations.
            Experience the power of Tier-4 infrastructure today.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PILLARS.map(({ title, body, icon: Icon }) => (
            <div key={title} className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all hover:border-primary/40">
              <Icon className="mb-6 h-10 w-10 text-primary transition-transform group-hover:scale-110" aria-hidden="true" />
              <h3 className="mb-3 text-xs font-black uppercase tracking-widest text-white">{title}</h3>
              <p className="text-[11px] font-semibold leading-relaxed text-slate-400">{body}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={onJoin}
          className="inline-flex h-16 items-center rounded-full bg-primary px-16 text-xs font-black uppercase tracking-widest text-primary-foreground shadow-2xl shadow-primary/30 transition-transform hover:scale-105"
        >
          Join the Network
        </button>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-slate-950 py-24">
      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="mb-12 flex justify-center gap-12 opacity-20 grayscale transition-all duration-500 hover:grayscale-0" aria-hidden="true">
          <Shield className="h-8 w-8 text-white" />
          <Globe className="h-8 w-8 text-white" />
          <Cpu className="h-8 w-8 text-white" />
        </div>
        <p className="mx-auto max-w-lg text-[11px] font-black uppercase leading-relaxed tracking-[0.4em] text-slate-500">
          AMS CLOUD • Enterprise Network Solutions
        </p>
        <p className="mt-8 text-[10px] font-black uppercase tracking-[0.8em] text-slate-700">
          &copy; {new Date().getFullYear()} AMS PORTAL. MISSION CRITICAL.
        </p>
      </div>
    </footer>
  );
}
