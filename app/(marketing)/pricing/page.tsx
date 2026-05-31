import type { Metadata } from 'next';
import { Check, Sparkles } from 'lucide-react';

import { CTAButton } from '@/components/CTAButton';
import { WaitlistForm } from '@/components/WaitlistForm';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PRICE_USD } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Pricing',
  description: `Simple pricing for BubbleAudit. $${PRICE_USD} per audit, one-time. Run the free preview before you pay.`,
  alternates: { canonical: '/pricing' },
};

const FEATURES = [
  'Full report across 5 categories',
  'Severity-graded findings',
  'Actionable recommendations',
  'Downloadable JSON of sanitized app',
  'Report accessible for 12 months',
];

const FAQ = [
  {
    q: 'What’s a Workload Unit?',
    a: 'A Workload Unit (WU) is the metering unit Bubble uses to bill server-side work — every workflow run, database query, and scheduled action consumes WUs. BubbleAudit pinpoints which workflows and actions are burning the most so you can cut spend without breaking the app.',
  },
  {
    q: 'Is my app code secure?',
    a: 'Yes. BubbleAudit captures your app structure in the browser and redacts known secret patterns (API keys, JWTs, bearer tokens, AWS keys, GitHub PATs, Slack tokens, high-entropy strings) before anything leaves the page. You see the sanitized payload locally before sending it for analysis.',
  },
  {
    q: 'How long does an audit take?',
    a: 'About 90 seconds end-to-end — capture, sanitize, and analyze. Larger apps with many pages and workflows may take slightly longer.',
  },
  {
    q: 'Do you store my app data?',
    a: 'We only store the sanitized report and the metadata needed to render it. The raw, unsanitized app data never leaves your browser. See the Privacy policy for the full breakdown.',
  },
  {
    q: 'Is this affiliated with Bubble?',
    a: 'No. BubbleAudit is an independent tool and is not affiliated with, endorsed by, or sponsored by Bubble Group, Inc.',
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-5xl">
          Simple pricing. Pay only when you find{' '}
          <span className="text-[var(--color-indigo)]">value</span>.
        </h1>
        <p className="mt-3 text-[var(--color-slate-500)]">
          Run the free preview first. Unlock the full report only if it&rsquo;s worth it.
        </p>
      </header>

      <div className="mx-auto mt-12 mb-4 w-full max-w-md rounded-[var(--radius-cta)] bg-[var(--color-indigo)]/5 px-5 py-4 ring-1 ring-[var(--color-indigo)]/20">
        <div className="flex items-start gap-3">
          <Sparkles
            className="mt-0.5 h-4 w-4 flex-none text-[var(--color-indigo)]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold text-[var(--color-slate-900)]">
              Every audit starts free.
            </p>
            <p className="text-sm text-[var(--color-slate-500)]">
              Run a free 5-finding preview before deciding to unlock the full ${PRICE_USD} report.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-4 w-full max-w-md">
        <div className="rounded-[var(--radius-cta)] bg-white p-8 ring-1 ring-black/[0.08] shadow-sm">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-[var(--color-indigo)]">${PRICE_USD}</span>
            <span className="text-sm text-[var(--color-slate-500)]">per audit, one-time</span>
          </div>
          <ul className="mt-6 space-y-3">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-[var(--color-slate-900)]">
                <Check className="mt-0.5 h-5 w-5 flex-none text-[var(--color-indigo)]" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <CTAButton href="/how-it-works#install" external={false} size="lg" className="mt-8 w-full">
            Run free preview
          </CTAButton>
        </div>
      </div>

      <section
        className="mx-auto mt-12 w-full max-w-md rounded-[var(--radius-cta)] bg-slate-50 p-6 text-center"
        aria-labelledby="pro-soon"
      >
        <h2 id="pro-soon" className="text-base font-semibold text-[var(--color-slate-900)]">
          Pro subscription coming soon
        </h2>
        <p className="mt-2 text-sm text-[var(--color-slate-500)]">
          A Pro tier for teams running regular audits. Get notified when it ships.
        </p>
        <div className="mt-4 flex justify-center">
          <WaitlistForm inputId="pricing-waitlist" ctaLabel="Notify me" />
        </div>
      </section>

      <section
        className="mx-auto mt-20 max-w-3xl"
        aria-labelledby="pricing-faq-heading"
      >
        <h2
          id="pricing-faq-heading"
          className="text-2xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-3xl"
        >
          Frequently <span className="text-[var(--color-indigo)]">asked questions</span>
        </h2>
        <Accordion type="single" collapsible className="mt-6 w-full">
          {FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
