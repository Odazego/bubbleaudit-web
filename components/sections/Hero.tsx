import { Sparkles } from 'lucide-react';

import { CTAButton } from '@/components/CTAButton';

export function Hero() {
  return (
    <section className="hero-pattern">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-12 text-center md:px-6 md:pb-16 md:pt-20">
        <div className="flex flex-col items-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-indigo)]/10 px-3 py-1 text-xs font-medium text-[var(--color-indigo)] ring-1 ring-[var(--color-indigo)]/20">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Built for Bubble.io developers
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-5xl lg:text-6xl">
            See what&rsquo;s inside your{' '}
            <span className="text-[var(--color-indigo)]">Bubble app</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[var(--color-slate-500)] md:text-lg">
            AI-powered audits find security gaps, performance issues, and Workload Unit drains in
            90 seconds. Free preview, $49 to unlock the full report.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <CTAButton size="lg" chromeIcon>
              Install for Chrome
            </CTAButton>
            <CTAButton href="#what-we-audit" external={false} variant="secondary" size="lg">
              See how it works
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
