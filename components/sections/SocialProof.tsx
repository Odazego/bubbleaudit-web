const TESTIMONIALS = [
  {
    quote:
      'BubbleAudit caught two privacy rule gaps my team had missed for months. The full report was worth far more than $49.',
  },
  {
    quote:
      'I cut my monthly Workload Unit spend by 38% after fixing the workflows BubbleAudit flagged. Paid for itself on day one.',
  },
  {
    quote:
      'The 90-second turnaround is unreal. Faster than running anything else on the app and it found things our last manual review missed.',
  },
];

export function SocialProof() {
  return (
    <section
      className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24"
      aria-labelledby="social-proof-heading"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="social-proof-heading"
          className="text-3xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-4xl"
        >
          Trusted by <span className="text-[var(--color-indigo)]">Bubble builders</span>
        </h2>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <li
            key={i}
            className="rounded-[var(--radius-cta)] bg-white p-6 ring-1 ring-black/[0.08]"
          >
            <blockquote className="text-sm leading-relaxed text-[var(--color-slate-900)]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <p className="mt-4 text-xs font-medium text-[var(--color-slate-400)]">
              — Bubble Developer
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
