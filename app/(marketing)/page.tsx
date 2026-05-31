import type { Metadata } from 'next';

import { Hero } from '@/components/sections/Hero';
import { WhatWeAudit } from '@/components/sections/WhatWeAudit';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { SocialProof } from '@/components/sections/SocialProof';
import { TrustBlock } from '@/components/sections/TrustBlock';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { WaitlistForm } from '@/components/WaitlistForm';

export const metadata: Metadata = {
  title: 'See what’s inside your Bubble app',
  description:
    'AI-powered audits for Bubble.io apps. Free preview, $49 to unlock the full report across performance, security, database hygiene, workflows, and Workload Units.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeAudit />
      <HowItWorks />
      <SocialProof />
      <TrustBlock />
      <section
        className="mx-auto max-w-3xl px-4 py-16 text-center md:px-6 md:py-20"
        aria-labelledby="waitlist-heading"
      >
        <h2
          id="waitlist-heading"
          className="text-2xl font-semibold tracking-tight text-[var(--color-slate-900)] md:text-3xl"
        >
          Get launch <span className="text-[var(--color-indigo)]">updates</span>
        </h2>
        <p className="mt-3 text-[var(--color-slate-500)]">
          Be first to know when we ship new audit categories and the Pro tier.
        </p>
        <div className="mt-6 flex justify-center">
          <WaitlistForm />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
