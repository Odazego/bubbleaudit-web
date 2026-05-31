import { CTAButton } from '@/components/CTAButton';

export function FinalCTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="hero-pattern mx-auto max-w-4xl rounded-[var(--radius-cta)] bg-[var(--color-indigo)]/5 px-8 py-16 text-center ring-1 ring-[var(--color-indigo)]/10 sm:px-16 sm:py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-4xl">
          Ready to see what&rsquo;s inside your{' '}
          <span className="text-[var(--color-indigo)]">Bubble app</span>?
        </h2>
        <p className="mt-3 text-[var(--color-slate-500)]">
          Install BubbleAudit and run your first free preview in 90 seconds.
        </p>
        <div className="mt-8 flex justify-center">
          <CTAButton size="lg" chromeIcon>
            Install for Chrome
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
