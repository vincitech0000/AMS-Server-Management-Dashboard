'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getCaptchaChallenge } from '@/app/reviews/actions';

interface CaptchaFieldProps {
  error?: string;
  onTokenChange: (token: string) => void;
  answer: string;
  onAnswerChange: (value: string) => void;
}

export function CaptchaField({ error, onTokenChange, answer, onAnswerChange }: CaptchaFieldProps) {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const challenge = await getCaptchaChallenge();
      setImage(challenge.imageSrc);
      onTokenChange(challenge.token);
      onAnswerChange('');
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <div className="space-y-3">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Verification</span>
      <div className="flex items-center gap-3">
        <div className="flex h-[70px] w-[220px] items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="Verification code image" width={220} height={70} className="h-full w-full" />
          ) : (
            <span className="text-xs text-slate-400">{loading ? 'Loading…' : loadError ? 'Could not load' : ''}</span>
          )}
        </div>
        <Button type="button" variant="outline" size="icon" onClick={refresh} disabled={loading} aria-label="Get a new code" className="h-11 w-11 rounded-xl border-slate-600 bg-transparent">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
        </Button>
      </div>
      <Input
        id="captchaAnswer"
        name="captchaAnswer"
        aria-label="Type the code shown in the image"
        aria-invalid={Boolean(error)}
        placeholder="Type the code above"
        autoComplete="off"
        maxLength={12}
        value={answer}
        onChange={(e) => onAnswerChange(e.target.value)}
        className="h-12 rounded-xl border-slate-600 bg-slate-900 text-base font-semibold uppercase tracking-widest text-white placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400"
      />
      {error && <p role="alert" className="text-xs font-semibold text-red-400">{error}</p>}
    </div>
  );
}
