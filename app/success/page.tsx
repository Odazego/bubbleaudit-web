import type { Metadata } from 'next';
import { CircleCheck } from 'lucide-react';

import { LogoLockup } from '@/components/LogoLockup';

export const metadata: Metadata = {
  title: 'Payment received',
  description: 'Your BubbleAudit payment is confirmed.',
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  // TODO: backend phase — read transaction_id from URL, fetch report metadata, show report link
  return (
    <main
      id="main-content"
      className="grid min-h-screen place-items-center px-4 text-center"
    >
      <div className="flex max-w-md flex-col items-center gap-6">
        <LogoLockup size="md" />
        <CircleCheck className="h-12 w-12 text-[var(--color-indigo)]" aria-hidden="true" />
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-slate-900)]">
            Payment received!
          </h1>
          <p className="mt-2 text-[var(--color-slate-500)]">
            Check your email for your audit report.
          </p>
        </div>
      </div>
    </main>
  );
}
