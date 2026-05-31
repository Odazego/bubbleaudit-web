import { ShieldCheck } from 'lucide-react';

export function TrustBlock() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <div className="flex items-start gap-4 rounded-[var(--radius-cta)] bg-white p-6 ring-1 ring-black/[0.08]">
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-[var(--radius-btn)] bg-[var(--color-indigo)]/10 text-[var(--color-indigo)]">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-[var(--color-slate-900)]">
            Built by a{' '}
            <span className="text-[var(--color-indigo)]">Certified Bubble Developer</span>
          </h2>
          <p className="mt-1 text-sm text-[var(--color-slate-500)] leading-relaxed">
            BubbleAudit is built by a Bubble Certified developer who has shipped production apps
            on Bubble for years. Every check encodes a real lesson from real builds.
          </p>
        </div>
      </div>
    </section>
  );
}
