import type { Metadata } from 'next';

import { LegalLayout } from '@/components/LegalLayout';
import { SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The terms under which you may use the BubbleAudit Chrome extension and bubbleaudit.com.',
  alternates: { canonical: '/terms' },
};

const TOC = [
  { id: 't1', label: '1. What BubbleAudit does' },
  { id: 't2', label: '2. Eligibility' },
  { id: 't3', label: '3. Accounts and authentication' },
  { id: 't4', label: '4. Pricing and payment' },
  { id: 't5', label: '5. Refunds' },
  { id: 't6', label: '6. Acceptable use' },
  { id: 't7', label: '7. Your content and our rights' },
  { id: 't8', label: '8. Intellectual property' },
  { id: 't9', label: '9. AI-generated content disclaimer' },
  { id: 't10', label: '10. Disclaimer of warranties' },
  { id: 't11', label: '11. Limitation of liability' },
  { id: 't12', label: '12. Indemnification' },
  { id: 't13', label: '13. Termination' },
  { id: 't14', label: '14. Changes to the Service and these Terms' },
  { id: 't15', label: '15. Governing law and disputes' },
  { id: 't16', label: '16. General provisions' },
  { id: 't17', label: '17. Contact' },
];

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="May 30, 2026" toc={TOC}>
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the BubbleAudit Chrome
        extension, the bubbleaudit.com website, and any related services (collectively, the
        &ldquo;Service&rdquo;) provided by BubbleAudit (&ldquo;BubbleAudit,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
      </p>
      <p>
        By installing the extension, visiting bubbleaudit.com, or purchasing an audit, you agree
        to these Terms. If you do not agree, do not use the Service.
      </p>
      <p>
        BubbleAudit is an independent tool and is not affiliated with, endorsed by, or sponsored
        by Bubble Group, Inc.
      </p>

      <h2 id="t1">1. What BubbleAudit does</h2>
      <p>BubbleAudit is a Chrome extension and accompanying web service that:</p>
      <ul>
        <li>Captures the in-memory structure of your Bubble.io application from within your browser</li>
        <li>Redacts known secret patterns locally before any data leaves your browser</li>
        <li>Provides a free preview of audit findings on every analyzed application</li>
        <li>Optionally transmits the sanitized structure to our servers, where AI models (provided by our AI analysis provider) analyze it</li>
        <li>
          Returns a paid report identifying potential security gaps, performance issues, database
          hygiene concerns, workflow anti-patterns, and Workload Unit cost drains
        </li>
      </ul>
      <p>
        The Service is provided &ldquo;as is&rdquo; and is intended as an advisory tool. Findings
        are heuristic and may include false positives or miss real issues.{' '}
        <strong>
          The Service is not a substitute for professional security review, formal code audit, or
          qualified legal advice.
        </strong>
      </p>

      <h2 id="t2">2. Eligibility</h2>
      <p>
        You must be at least 18 years old and have the legal authority to enter into a binding
        contract to use the Service. If you are using the Service on behalf of an organization,
        you represent that you have authority to bind that organization to these Terms.
      </p>
      <p>
        You may only use BubbleAudit on Bubble applications that you own or for which you have
        explicit written authorization from the owner. Using BubbleAudit on applications you do
        not own or have authorization to audit may violate Bubble&rsquo;s terms of service and may
        constitute unauthorized access under applicable law. You are solely responsible for
        ensuring you have the necessary rights.
      </p>

      <h2 id="t3">3. Accounts and authentication</h2>
      <p>Accounts are created via email magic-link authentication. You are responsible for:</p>
      <ul>
        <li>Maintaining the confidentiality of the email account you use to authenticate</li>
        <li>All activity that occurs under your account</li>
        <li>
          Notifying us promptly at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> if you
          suspect unauthorized access
        </li>
      </ul>
      <p>We may suspend or terminate accounts engaged in fraud, abuse, or violation of these Terms.</p>

      <h2 id="t4">4. Pricing and payment</h2>

      <h3>4.1 Pricing</h3>
      <ul>
        <li>A single audit report costs USD $49 (or local-currency equivalent).</li>
        <li>
          Prices are exclusive of applicable sales taxes (VAT, GST, US state sales tax), which
          are calculated and added at checkout by our payment processor.
        </li>
      </ul>

      <h3>4.2 Free preview before purchase</h3>
      <p>
        Every audit includes a free preview showing a representative sample of findings before
        payment. You are expected to evaluate the free preview before deciding to purchase the
        full report.
      </p>

      <h3>4.3 Payment processor</h3>
      <p>
        Payments are processed by our payment processor, acting as merchant of record. By
        purchasing an audit, you also agree to the payment processor&rsquo;s terms presented at
        checkout.
      </p>

      <h3>4.4 Currency and conversion</h3>
      <p>
        Charges are denominated in USD. Your bank or card issuer may apply foreign exchange or
        international transaction fees, which are your responsibility.
      </p>

      <h2 id="t5">5. Refunds</h2>
      <p>
        Because every audit includes a free preview of findings before payment, all purchases of
        the full report are considered final.
      </p>
      <p>
        We may, at our sole discretion, issue a refund in the following limited circumstances:
      </p>
      <ul>
        <li>The audit failed to complete due to a verified technical fault on our infrastructure</li>
        <li>The full report was not delivered to your email within 24 hours of successful payment</li>
        <li>Duplicate charges caused by a payment processor error</li>
        <li>Other exceptional circumstances we deem reasonable</li>
      </ul>
      <p>
        To request consideration under these circumstances, email{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> within 30 days of purchase with
        your transaction ID and a description of the issue. We will respond within 7 business days.
      </p>
      <p>
        We reserve the right to refuse a refund in cases of suspected fraud, repeated abuse, or
        where the free preview gave the buyer reasonable opportunity to evaluate the Service
        before purchase.
      </p>

      <h2 id="t6">6. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use the Service to audit applications you do not own or have authorization to audit</li>
        <li>
          Attempt to reverse engineer, decompile, or extract the underlying source code of the
          extension beyond what is permitted under the project&rsquo;s open source license (if any)
        </li>
        <li>Use the Service to develop a competing product</li>
        <li>Submit malicious payloads or attempt to exploit the Service&rsquo;s infrastructure</li>
        <li>Resell, sublicense, or transfer audit reports to third parties without our written permission</li>
        <li>Scrape, harvest, or otherwise collect data from the Service through automated means</li>
        <li>Use the Service in violation of any applicable law</li>
      </ul>

      <h2 id="t7">7. Your content and our rights</h2>

      <h3>7.1 Your data</h3>
      <p>
        You retain all rights to the Bubble application data you submit to the Service. We do not
        claim ownership of your audit content.
      </p>

      <h3>7.2 License to operate the Service</h3>
      <p>
        You grant us a limited, non-exclusive, royalty-free license to process your sanitized
        audit data solely to:
      </p>
      <ul>
        <li>Generate the audit report you requested</li>
        <li>Improve our analysis prompts and heuristics using aggregated, de-identified findings</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h3>7.3 Aggregated insights</h3>
      <p>
        We may use aggregated, de-identified information about audit findings (e.g., &ldquo;23% of
        audited apps have a missing privacy rule on the User table&rdquo;) for marketing, product
        improvement, and public reporting. Aggregated information will never identify you, your
        application, or specific findings tied to your account.
      </p>

      <h2 id="t8">8. Intellectual property</h2>
      <p>
        The Service, including the extension code, website design, brand identity (logo, name,
        color palette), and underlying analysis prompts, is owned by BubbleAudit and protected by
        intellectual property laws. Nothing in these Terms grants you any right or license to our
        trademarks or copyrighted materials except as expressly permitted by an applicable open
        source license.
      </p>
      <p>
        &ldquo;Bubble&rdquo; is a trademark of Bubble Group, Inc. We use the name only
        descriptively to identify the platform our Service supports.
      </p>

      <h2 id="t9">9. AI-generated content disclaimer</h2>
      <p>
        Audit reports are generated using AI models provided by our AI analysis provider.
        AI-generated findings may:
      </p>
      <ul>
        <li>Contain inaccuracies, false positives, or false negatives</li>
        <li>Misinterpret application structure</li>
        <li>Recommend approaches that don&rsquo;t fit your specific use case</li>
      </ul>
      <p>
        You are solely responsible for evaluating findings before acting on them. We make no
        warranty that audit reports are exhaustive, error-free, or suitable for any particular
        purpose, including legal or regulatory compliance.
      </p>

      <h2 id="t10">10. Disclaimer of warranties</h2>
      <p>
        The Service is provided <strong>&ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo;</strong>{' '}
        without warranties of any kind, whether express or implied, including (but not limited to)
        implied warranties of merchantability, fitness for a particular purpose, non-infringement,
        or that the Service will be uninterrupted, error-free, secure, or free from harmful
        components.
      </p>
      <p>
        You use the Service at your own risk. We are not responsible for any decisions you make
        based on audit findings, including but not limited to changes to your Bubble application,
        third-party integrations, security configurations, or business operations.
      </p>

      <h2 id="t11">11. Limitation of liability</h2>
      <p>To the maximum extent permitted by law:</p>
      <ul>
        <li>
          In no event will BubbleAudit be liable for any indirect, incidental, special,
          consequential, exemplary, or punitive damages, including loss of profits, revenue, data,
          goodwill, or business opportunity, arising from your use of the Service.
        </li>
        <li>
          BubbleAudit&rsquo;s total cumulative liability for any claim arising out of these Terms
          or the Service will not exceed the greater of (a) the total amount you paid us in the 12
          months preceding the claim, or (b) USD $50.
        </li>
        <li>
          Some jurisdictions do not allow limitations of liability; in such cases, our liability
          is limited to the maximum extent permitted by applicable law.
        </li>
      </ul>

      <h2 id="t12">12. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless BubbleAudit from any claims, damages, losses,
        liabilities, costs, and expenses (including reasonable legal fees) arising from:
      </p>
      <ul>
        <li>Your use of the Service in violation of these Terms</li>
        <li>Your use of BubbleAudit on applications you do not own or have authorization to audit</li>
        <li>Your violation of any third-party rights</li>
        <li>Your violation of any applicable law or regulation</li>
      </ul>

      <h2 id="t13">13. Termination</h2>
      <p>
        You may stop using the Service and request account deletion at any time by emailing{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <p>We may suspend or terminate your access immediately, without notice, if:</p>
      <ul>
        <li>You materially breach these Terms</li>
        <li>We are required to do so by law</li>
        <li>Your account is involved in fraud, abuse, or security incidents</li>
        <li>We discontinue the Service (in which case we will provide at least 30 days&rsquo; notice)</li>
      </ul>

      <h2 id="t14">14. Changes to the Service and these Terms</h2>
      <p>
        We may modify the Service at any time, including adding, removing, or changing features.
        We may also update these Terms. Material changes to these Terms will be communicated by
        email to registered users and posted on bubbleaudit.com at least 14 days before taking
        effect. Continued use after changes take effect constitutes acceptance.
      </p>

      <h2 id="t15">15. Governing law and disputes</h2>
      <p>
        These Terms are governed by the laws of India, without regard to conflict of law
        principles. Any dispute arising out of or relating to these Terms or the Service will be
        resolved exclusively in the courts of India.
      </p>
      <p>
        If you are a consumer in a jurisdiction that gives you mandatory rights to your local
        courts or local consumer protection law, this clause does not limit those rights.
      </p>

      <h2 id="t16">16. General provisions</h2>
      <ul>
        <li>
          <strong>Entire agreement.</strong> These Terms, together with our Privacy Policy,
          constitute the entire agreement between you and BubbleAudit regarding the Service.
        </li>
        <li>
          <strong>Severability.</strong> If any provision is held unenforceable, the rest of the
          Terms remain in effect.
        </li>
        <li>
          <strong>No waiver.</strong> Failure to enforce any provision is not a waiver of our
          right to enforce it later.
        </li>
        <li>
          <strong>Assignment.</strong> You may not assign these Terms without our written consent.
          We may assign these Terms in connection with a merger, acquisition, or sale of assets.
        </li>
        <li>
          <strong>Force majeure.</strong> We are not liable for delays or failures caused by
          events beyond our reasonable control, including natural disasters, war, government
          action, internet outages, or third-party service failures.
        </li>
      </ul>

      <h2 id="t17">17. Contact</h2>
      <p>For questions about these Terms:</p>
      <p>
        <strong>Email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <hr className="my-8 border-black/[0.08]" />
      <p className="text-xs italic text-[var(--color-slate-400)]">
        BubbleAudit is an independent tool and is not affiliated with, endorsed by, or sponsored
        by Bubble Group, Inc.
      </p>
    </LegalLayout>
  );
}
