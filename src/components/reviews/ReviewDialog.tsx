'use client';

import { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { services } from '@/config/services';
import { submitReview, type SubmitResult } from '@/app/reviews/actions';
import { CaptchaField } from './CaptchaField';
import { StarRating } from './StarRating';

const SUPPORT = 'Support only';
const SERVICE_OPTIONS = [...services.map((s) => s.name), SUPPORT];

interface ReviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Errors = Record<string, string>;

export function ReviewDialog({ open, onOpenChange }: ReviewDialogProps) {
  const [serviceName, setServiceName] = useState('');
  const [serviceRating, setServiceRating] = useState(0);
  const [supportRating, setSupportRating] = useState(0);
  const [comment, setComment] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const reset = () => {
    setServiceName('');
    setServiceRating(0);
    setSupportRating(0);
    setComment('');
    setDisplayName('');
    setCaptchaAnswer('');
    setHoneypot('');
    setErrors({});
    setFormError('');
    setDone(false);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    setFormError('');

    const fd = new FormData();
    fd.set('serviceName', serviceName);
    fd.set('serviceRating', String(serviceRating || ''));
    fd.set('supportRating', String(supportRating || ''));
    fd.set('comment', comment);
    fd.set('displayName', displayName);
    fd.set('captchaToken', captchaToken);
    fd.set('captchaAnswer', captchaAnswer);
    fd.set('website', honeypot);

    let result: SubmitResult;
    try {
      result = await submitReview(fd);
    } catch {
      result = { ok: false, errors: {}, message: 'Network error. Please try again.' };
    }
    setSubmitting(false);

    if (result.ok) {
      setDone(true);
      return;
    }
    setErrors(result.errors);
    setFormError(result.message);
    if (result.errors.captchaAnswer) setCaptchaAnswer('');
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 p-0 sm:max-w-[560px]">
        {done ? (
          <div className="space-y-5 p-10 text-center">
            <CheckCircle className="mx-auto h-14 w-14 text-green-400" aria-hidden="true" />
            <DialogTitle className="font-headline text-2xl font-bold text-white">Thank you for your review</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-slate-300">
              Your feedback has been received. Reviews are published after a quick check.
            </DialogDescription>
            <Button onClick={() => handleOpenChange(false)} className="h-11 w-full rounded-xl font-bold">Close</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-8">
            <DialogHeader className="mb-6 text-left">
              <DialogTitle className="font-headline text-2xl font-bold tracking-tight text-white">Rate our service</DialogTitle>
              <DialogDescription className="text-sm text-slate-300">
                Tell us about your experience. Your review helps other operators choose with confidence.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-slate-300">Service</Label>
                <Select value={serviceName} onValueChange={setServiceName}>
                  <SelectTrigger aria-invalid={Boolean(errors.serviceName)} className="h-12 rounded-xl border-slate-600 bg-slate-950 font-semibold text-white">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-700 bg-slate-900 text-white">
                    {SERVICE_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s} className="font-semibold focus:bg-primary">{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.serviceName && <p role="alert" className="text-xs font-semibold text-red-400">{errors.serviceName}</p>}
              </div>

              <StarRating label="Service rating" value={serviceRating} onChange={setServiceRating} error={errors.serviceRating} />
              <StarRating label="Support rating" value={supportRating} onChange={setSupportRating} error={errors.supportRating} />

              <div className="space-y-2">
                <Label htmlFor="review-comment" className="text-xs font-bold uppercase tracking-wider text-slate-300">Your review</Label>
                <Textarea
                  id="review-comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={5}
                  maxLength={1000}
                  aria-invalid={Boolean(errors.comment)}
                  placeholder="What went well, and what could be better?"
                  className="rounded-xl border-slate-600 bg-slate-950 text-white placeholder:text-slate-400"
                />
                <div className="flex justify-between text-xs">
                  {errors.comment ? <p role="alert" className="font-semibold text-red-400">{errors.comment}</p> : <span />}
                  <span className="text-slate-400">{comment.length}/1000</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="review-name" className="text-xs font-bold uppercase tracking-wider text-slate-300">Name or company (optional)</Label>
                <Input
                  id="review-name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  maxLength={60}
                  className="h-12 rounded-xl border-slate-600 bg-slate-950 text-white"
                />
              </div>

              {/* Honeypot: hidden from people, often filled by bots. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
              </div>

              <CaptchaField
                error={errors.captchaAnswer}
                onTokenChange={setCaptchaToken}
                answer={captchaAnswer}
                onAnswerChange={setCaptchaAnswer}
              />

              {formError && <p role="alert" className="rounded-xl bg-red-950/60 p-3 text-sm font-semibold text-red-300">{formError}</p>}
            </div>

            <DialogFooter className="mt-8">
              <Button type="submit" disabled={submitting} className="h-12 w-full rounded-xl font-bold">
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
                Submit review
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
