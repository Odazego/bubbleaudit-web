import { Database, Gauge, Shield, Workflow, Zap } from 'lucide-react';

const CARDS = [
  {
    icon: Gauge,
    title: 'Performance',
    description: 'Find the page elements, queries, and assets dragging your editor and live app to a crawl.',
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Spot exposed API keys, unsafe privacy rules, and data types open to the public web.',
  },
  {
    icon: Database,
    title: 'Database hygiene',
    description: 'Catch missing privacy rules, unused fields, and risky data type designs before they bite.',
  },
  {
    icon: Workflow,
    title: 'Workflows',
    description: 'Identify slow, redundant, or broken workflows — and the silent recursive loops eating capacity.',
  },
  {
    icon: Zap,
    title: 'Workload Units',
    description: 'Pinpoint exactly which workflows and actions are burning your monthly Workload Unit budget.',
  },
];

export function WhatWeAudit() {
  return (
    <section
      id="what-we-audit"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:px-6 md:py-24"
      aria-labelledby="what-we-audit-heading"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="what-we-audit-heading"
          className="text-3xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-4xl"
        >
          What we <span className="text-[var(--color-indigo)]">audit</span>
        </h2>
        <p className="mt-3 text-[var(--color-slate-500)]">
          Five categories. One report. Every finding graded by severity with a clear next step.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CARDS.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="rounded-[var(--radius-cta)] bg-white p-6 ring-1 ring-black/[0.08]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-btn)] bg-[var(--color-indigo)]/10 text-[var(--color-indigo)]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[var(--color-slate-900)]">{title}</h3>
            <p className="mt-2 text-sm text-[var(--color-slate-500)] leading-relaxed">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
