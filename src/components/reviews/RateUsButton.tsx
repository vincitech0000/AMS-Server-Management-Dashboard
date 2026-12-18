'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ReviewDialog } from './ReviewDialog';

export function RateUsButton({ variant = 'primary' }: { variant?: 'primary' | 'outline' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        variant={variant === 'primary' ? 'default' : 'outline'}
        className="h-12 rounded-xl px-6 font-bold"
      >
        <Star className="mr-2 h-4 w-4" aria-hidden="true" />
        Rate our service
      </Button>
      <ReviewDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
