import type { Metadata } from 'next';
import { Loader2 } from 'lucide-react';

import { LogoLockup } from '@/components/LogoLockup';

export const metadata: Metadata = {
  title: 'Verifying sign-in',
  description: 'Verifying your BubbleAudit sign-in.',
  robots: { index: false, follow: false },
};

export default function AuthCallbackPage() {
  // TODO: backend phase — read token from URL, verify with Supabase, redirect to /app or /r/<id>
  return (
    <main
      id="main-content"
      className="grid min-h-screen place-items-center px-4 text-center"
    >
      <div className="flex flex-col items-center gap-6">
        <LogoLockup size="md" />
        <Loader2 className="h-6 w-6 animate-spin text-[var(--color-indigo)]" aria-hidden="true" />
        <p className="text-[var(--color-slate-500)]" role="status" aria-live="polite">
          Verifying your sign-in&hellip;
        </p>
      </div>
    </main>
  );
}
