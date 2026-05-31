import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';

import { CTAButton } from '@/components/CTAButton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'From install to insight in under 2 minutes. See how BubbleAudit captures, sanitizes, and analyzes your Bubble app in 90 seconds.',
  alternates: { canonical: '/how-it-works' },
};

// Indigo emphasis helper — keeps step titles readable in the data array.
function I({ children }: { children: ReactNode }) {
  return <span className="text-[var(--color-indigo)]">{children}</span>;
}

interface Step {
  title: ReactNode;
  body: string;
  screenshot: string;
  id?: string;
  cta?: boolean;
  compat?: boolean;
}

const STEPS: Step[] = [
  {
    id: 'install',
    title: (
      <>
        <I>Install</I> the extension from the Chrome Web Store
      </>
    ),
    body: 'BubbleAudit installs as a standard Chrome extension. No account, no sign-in required to start.',
    screenshot: 'Chrome Web Store listing with Install button',
    cta: true,
    compat: true,
  },
  {
    title: (
      <>
        Open your <I>Bubble.io editor</I>
      </>
    ),
    body: 'Navigate to the app you want to audit at bubble.io/page?type=page. BubbleAudit detects the Bubble editor automatically.',
    screenshot: 'Bubble editor with a project open',
  },
  {
    title: (
      <>
        Click <I>&ldquo;Audit my app&rdquo;</I>
      </>
    ),
    body: 'You can launch from either the floating button injected into the editor or the BubbleAudit popup in your Chrome toolbar.',
    screenshot: 'Floating Audit button overlay on the Bubble editor',
  },
  {
    title: (
      <>
        Wait <I>~90 seconds</I> while we capture, sanitize, and analyze
      </>
    ),
    body: 'We walk your app structure in-page, redact known secret patterns locally, then send only the sanitized payload for AI analysis.',
    screenshot: 'Audit modal with progress bar through 5 scan stages',
  },
  {
    title: (
      <>
        Get your <I>free preview</I> (5 findings) instantly
      </>
    ),
    body: 'Five top findings spanning multiple categories — enough to confirm the report has real value for your app.',
    screenshot: 'Free preview view with 5 findings listed',
  },
  {
    title: (
      <>
        Unlock the <I>full report</I> for $49 to see all findings
      </>
    ),
    body: 'Severity-graded findings across all 5 categories, downloadable sanitized JSON, and 12 months of report access.',
    screenshot: 'Full report view with all findings',
  },
];

const BROWSERS = [
  { name: 'Chrome', src: '/browsers/chrome.svg' },
  { name: 'Edge', src: '/browsers/edge.svg' },
  { name: 'Brave', src: '/browsers/brave.svg' },
  { name: 'Arc', src: '/browsers/arc.svg' },
];

function InlineBrowserCompat() {
  return (
    <div className="mt-6 rounded-[var(--radius-cta)] bg-slate-50 p-4 ring-1 ring-black/[0.06]">
      <p className="text-sm font-medium text-[var(--color-slate-900)]">
        Works on every Chromium browser
      </p>
      <p className="mt-1 text-xs text-[var(--color-slate-500)]">
        Install once from the Chrome Web Store — runs on Chrome, Edge, Brave, and Arc out of the box.
      </p>
      <ul className="mt-3 flex flex-wrap items-center gap-6">
        {BROWSERS.map((b) => (
          <li key={b.name} className="flex items-center gap-2">
            <Image src={b.src} alt={`${b.name} browser`} width={32} height={32} className="h-8 w-8" />
            <span className="sr-only">{b.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-[var(--color-slate-400)]">
        Firefox and Safari support coming later.
      </p>
    </div>
  );
}

const FAQ = [
  {
    q: 'What data leaves my browser?',
    a: 'Only the sanitized representation of your app — your app structure with known secret patterns redacted (API keys, JWTs, bearer tokens, AWS keys, GitHub PATs, Slack tokens, generic high-entropy strings). You see the redacted payload before it leaves the page.',
  },
  {
    q: 'Does BubbleAudit work on private apps?',
    a: 'Yes. BubbleAudit runs inside your Bubble editor session, so it works on any app you have editor access to — public or private.',
  },
  {
    q: 'Will running an audit consume Workload Units?',
    a: 'No. BubbleAudit reads the app structure that already lives in your editor — it does not invoke your workflows or run server-side code, so it does not consume Workload Units.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-24">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-5xl">
          From install to insight in under <span className="text-[var(--color-indigo)]">2 minutes</span>
        </h1>
        <p className="mt-3 text-[var(--color-slate-500)]">
          BubbleAudit runs entirely in your browser. No backend dance, no waiting on a queue.
        </p>
      </header>

      <ol className="mt-12 space-y-12">
        {STEPS.map((step, index) => (
          <li
            key={index}
            id={step.id}
            className="scroll-mt-20 grid items-center gap-6 md:grid-cols-2 md:gap-10"
          >
            <div className={index % 2 === 1 ? 'md:order-2' : ''}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-indigo)] text-sm font-semibold text-white">
                  {index + 1}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-[var(--color-slate-900)] md:text-2xl">
                {step.title}
              </h2>
              <p className="mt-2 text-[var(--color-slate-500)] leading-relaxed">{step.body}</p>
              {step.cta && (
                <div className="mt-4">
                  <CTAButton size="md" chromeIcon>
                    Install for Chrome
                  </CTAButton>
                </div>
              )}
              {step.compat && <InlineBrowserCompat />}
            </div>
            <div
              className={
                'aspect-[3/2] w-full max-w-[600px] grid place-items-center rounded-[var(--radius-cta)] bg-slate-100 px-6 text-center text-sm text-[var(--color-slate-400)] ring-1 ring-black/[0.08] ' +
                (index % 2 === 1 ? 'md:order-1' : '')
              }
              role="img"
              aria-label={`Screenshot placeholder: ${step.screenshot}`}
              style={{ width: '100%', height: 'auto' }}
            >
              [Screenshot: {step.screenshot}]
            </div>
          </li>
        ))}
      </ol>

      <section
        className="mt-20 rounded-[var(--radius-cta)] bg-slate-50 p-8 md:p-10"
        aria-labelledby="security-heading"
      >
        <h2
          id="security-heading"
          className="text-2xl font-semibold tracking-tight text-[var(--color-slate-900)]"
        >
          Your app data never leaves your browser{' '}
          <span className="text-[var(--color-indigo)]">unsanitized</span>
        </h2>
        <p className="mt-3 text-[var(--color-slate-500)] leading-relaxed">
          BubbleAudit runs entirely in your browser. It captures your Bubble app&rsquo;s in-memory
          structure, redacts known secret patterns (Stripe keys, JWTs, bearer tokens, AWS keys,
          GitHub PATs, Slack tokens, generic high-entropy strings) before anything leaves the page,
          and previews the sanitized result locally. This MVP is local-only — no backend, no
          upload, no telemetry. Future versions will send the redacted JSON to bubbleaudit.com for
          AI analysis, with explicit user consent each time.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="how-faq-heading">
        <h2
          id="how-faq-heading"
          className="text-2xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-3xl"
        >
          Common <span className="text-[var(--color-indigo)]">technical questions</span>
        </h2>
        <Accordion type="single" collapsible className="mt-6 w-full">
          {FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`how-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
