'use client';

import { useEffect, useState } from 'react';
import { Loader2, MessageCircle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { fusionPbxCapacities, serverTypes } from '@/config/rates';
import { whatsappLink } from '@/config/site';
import { captchaMatches, generateCaptcha } from '@/lib/captcha';

interface OrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Step = 'form' | 'reserved';

export function OrderDialog({ open, onOpenChange }: OrderDialogProps) {
  const { toast } = useToast();
  const [step, setStep] = useState<Step>('form');
  const [server, setServer] = useState('');
  const [capacity, setCapacity] = useState('');
  const [captchaText, setCaptchaText] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fresh verification code every time the form is shown.
  useEffect(() => {
    if (open && step === 'form') setCaptchaText(generateCaptcha());
  }, [open, step]);

  const reset = () => {
    setStep('form');
    setServer('');
    setCapacity('');
    setCaptchaInput('');
    setSubmitting(false);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const handleSubmit = async () => {
    if (!captchaMatches(captchaText, captchaInput)) {
      toast({ title: 'Invalid Verification Code', variant: 'destructive' });
      setCaptchaText(generateCaptcha());
      setCaptchaInput('');
      return;
    }
    setSubmitting(true);
    // Placeholder for a real request; keeps the existing UX timing.
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitting(false);
    setStep('reserved');
  };

  const requestMessage = `Infrastructure Request:\nModule: ${server}${capacity ? `\nCapacity: ${capacity}` : ''}`;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900 p-0 shadow-2xl sm:max-w-[500px]">
        {step === 'form' ? (
          <div className="p-10">
            <DialogHeader className="mb-10 text-center">
              <div className="mx-auto mb-6 w-fit rounded-3xl border border-primary/40 bg-primary/20 p-4 text-primary">
                <Zap className="h-8 w-8" aria-hidden="true" />
              </div>
              <DialogTitle className="font-headline text-3xl font-black uppercase tracking-tighter text-white">Infrastructure Node</DialogTitle>
              <DialogDescription className="text-[10px] font-black uppercase tracking-widest text-slate-500">Select deployment specifications</DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="ml-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">System Module</Label>
                <Select value={server} onValueChange={setServer}>
                  <SelectTrigger className="h-14 rounded-2xl border-slate-700 bg-slate-800 px-6 font-bold text-white focus:ring-primary">
                    <SelectValue placeholder="Select Module" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-slate-700 bg-slate-800 p-2 text-white shadow-2xl">
                    {serverTypes.map((t) => (
                      <SelectItem key={t} value={t} className="rounded-xl p-3 font-bold focus:bg-primary">{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {server === 'FusionPBX' && (
                <div className="space-y-3">
                  <Label className="ml-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Call Capacity</Label>
                  <Select value={capacity} onValueChange={setCapacity}>
                    <SelectTrigger className="h-14 rounded-2xl border-slate-700 bg-slate-800 px-6 font-bold text-white focus:ring-primary">
                      <SelectValue placeholder="Channels" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-slate-700 bg-slate-800 p-2 text-white shadow-2xl">
                      {fusionPbxCapacities.map((c) => (
                        <SelectItem key={c.value} value={c.value} className="rounded-xl p-3 font-bold focus:bg-primary">
                          {c.label} — {c.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-3">
                <Label className="ml-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Identity Verification</Label>
                <div className="flex gap-3">
                  <div
                    className="flex h-14 flex-grow select-none items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 font-mono text-2xl font-black italic tracking-[0.4em] text-primary"
                    aria-label="Verification code"
                  >
                    {captchaText}
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCaptchaText(generateCaptcha())}
                    className="h-14 w-14 rounded-2xl border-slate-700 bg-slate-800 hover:bg-primary/20"
                    aria-label="Generate a new code"
                  >
                    <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
                  </Button>
                </div>
                <Input
                  placeholder="Enter code"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  className="h-14 rounded-2xl border-slate-700 bg-slate-800 text-center text-xl font-black tracking-[0.2em] text-white focus:ring-primary"
                  autoComplete="off"
                />
              </div>
            </div>

            <DialogFooter className="mt-10">
              <Button
                onClick={handleSubmit}
                disabled={submitting || !server || !captchaInput}
                className="h-16 w-full rounded-[1.5rem] bg-primary text-xs font-black uppercase tracking-widest text-primary-foreground shadow-2xl shadow-primary/20"
              >
                {submitting ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : <Zap className="mr-2 h-5 w-5" />}
                Deploy to Cloud
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <div className="space-y-8 p-14 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-green-500/20 bg-green-500/10 text-green-500">
              <Zap className="h-9 w-9" aria-hidden="true" />
            </div>
            <div className="space-y-4">
              <h3 className="font-headline text-3xl font-black uppercase leading-none tracking-tighter text-white">Slot Reserved</h3>
              <p className="text-sm font-semibold leading-relaxed text-slate-400">
                Infrastructure block allocated. Connect with a systems engineer to finalize the handshake.
              </p>
            </div>
            <Button asChild className="h-16 w-full rounded-[1.5rem] bg-[#25D366] font-black uppercase tracking-widest text-white hover:bg-[#25D366]/90">
              <a href={whatsappLink(requestMessage)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                <MessageCircle className="mr-3 h-6 w-6" aria-hidden="true" />
                Secure Handshake
              </a>
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
