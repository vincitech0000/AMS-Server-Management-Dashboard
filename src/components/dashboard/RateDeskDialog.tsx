'use client';

import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { estimateMonthlyCost, voipRoutes } from '@/config/rates';
import { whatsappLink } from '@/config/site';

interface RateDeskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QUICK_MINUTES = [500, 1000, 5000, 10000];

export function RateDeskDialog({ open, onOpenChange }: RateDeskDialogProps) {
  const [routeName, setRouteName] = useState(voipRoutes[0].name);
  const [minutes, setMinutes] = useState('1000');

  const selectedRoute = voipRoutes.find((r) => r.name === routeName);
  const estimate = useMemo(
    () => estimateMonthlyCost(selectedRoute, parseFloat(minutes)),
    [selectedRoute, minutes],
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-[3rem] border border-white/10 bg-slate-900 p-10 shadow-2xl">
        <DialogHeader className="mb-8">
          <DialogTitle className="font-headline text-3xl font-black uppercase tracking-tighter text-white">Wholesale Rate Desk</DialogTitle>
          <DialogDescription className="mt-2 text-[10px] font-black uppercase tracking-widest text-slate-500">Enterprise-grade termination routes</DialogDescription>
        </DialogHeader>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
            <Label className="ml-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Select Route</Label>
            <Select value={routeName} onValueChange={setRouteName}>
              <SelectTrigger className="mt-3 h-14 rounded-2xl border-slate-700 bg-slate-900 px-6 font-bold text-white focus:ring-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-slate-700 bg-slate-800 p-2 text-white">
                {voipRoutes.map((r) => (
                  <SelectItem key={r.name} value={r.name} className="rounded-xl p-3 font-bold focus:bg-primary">{r.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
            <Label htmlFor="rate-minutes" className="ml-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Monthly Traffic (Mins)</Label>
            <Input
              id="rate-minutes"
              type="number"
              min={0}
              inputMode="numeric"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="mt-3 h-14 rounded-2xl border-slate-700 bg-slate-900 text-center text-xl font-black text-white focus:ring-primary"
            />
            <div className="mt-3 flex flex-wrap justify-center gap-2" role="group" aria-label="Quick minute presets">
              {QUICK_MINUTES.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={minutes === String(m)}
                  onClick={() => setMinutes(String(m))}
                  className={`rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-widest transition-colors ${
                    minutes === String(m)
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-slate-700 text-slate-400 hover:border-primary/50 hover:text-white'
                  }`}
                >
                  {m.toLocaleString()}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl border border-primary/30 bg-primary/10 p-8 md:flex-row">
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/80">Projected Monthly Expenditure</span>
          <span className="text-4xl font-black tracking-tighter text-primary">{estimate}</span>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-700">
          <Table>
            <TableHeader className="bg-slate-800">
              <TableRow className="border-slate-700 hover:bg-transparent">
                <TableHead className="h-14 pl-8 text-[10px] font-black uppercase tracking-widest text-slate-500">Destination</TableHead>
                <TableHead className="h-14 text-center text-[10px] font-black uppercase tracking-widest text-slate-500">Rate (USD)</TableHead>
                <TableHead className="h-14 pr-8 text-right text-[10px] font-black uppercase tracking-widest text-slate-500">Pulse</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {voipRoutes.map((r) => (
                <TableRow key={r.name} className="border-slate-700 transition-colors hover:bg-slate-800">
                  <TableCell className="py-5 pl-8 text-sm font-black text-white">{r.name}</TableCell>
                  <TableCell className="text-center font-mono text-sm font-black text-primary">
                    {r.rate === 0 ? 'Enterprise Inquiry' : r.rate.toFixed(4)}
                  </TableCell>
                  <TableCell className="pr-8 text-right text-[10px] font-black text-slate-500">{r.pulse}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-10">
          <Button asChild className="h-16 w-full rounded-[1.5rem] bg-primary font-black uppercase tracking-widest text-primary-foreground shadow-2xl shadow-primary/30">
            <a
              href={whatsappLink('I would like to inquire about the Global Rate Desk termination services.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request Account Access
              <ArrowRight className="ml-3 h-5 w-5" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
