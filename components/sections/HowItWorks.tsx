import { Download, MousePointerClick, FileText } from 'lucide-react';

const STEPS = [
  {
    icon: Download,
    title: 'Install the extension',
    description: 'Add BubbleAudit to Chrome in one click. No account needed to start.',
  },
  {
    icon: MousePointerClick,
    title: 'Open your Bubble editor and click Audit',
    description: 'BubbleAudit captures your app structure, redacts secrets locally, and runs the scan in your browser.',
  },
  {
    icon: FileText,
    title: 'Get your full report in 90 seconds',
    description: 'Severity-graded findings across performance, security, database hygiene, workflows, and Workload Units.',
  },
];

export function HowItWorks() {
  return (
    <section
      className="bg-slate-50 py-16 md:py-24"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-it-works-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-4xl"
          >
            How it <span className="text-[var(--color-indigo)]">works</span>
          </h2>
          <p className="mt-3 text-[var(--color-slate-500)]">
            From install to insight in under two minutes.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              className="rounded-[var(--radius-cta)] bg-white p-6 ring-1 ring-black/[0.08]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-indigo)] text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <Icon className="h-5 w-5 text-[var(--color-slate-400)]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--color-slate-900)]">{title}</h3>
              <p className="mt-2 text-sm text-[var(--color-slate-500)] leading-relaxed">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
