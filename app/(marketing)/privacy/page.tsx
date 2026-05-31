import type { Metadata } from 'next';

import { LegalLayout } from '@/components/LegalLayout';
import { SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How BubbleAudit collects, uses, and protects your information. Local secret redaction, no advertising trackers, transparent data storage.',
  alternates: { canonical: '/privacy' },
};

const TOC = [
  { id: 's1', label: '1. Information we collect' },
  { id: 's2', label: '2. How we use your information' },
  { id: 's3', label: '3. Third-party services we use' },
  { id: 's4', label: '4. Where your data is stored' },
  { id: 's5', label: '5. How long we keep your data' },
  { id: 's6', label: '6. Your rights' },
  { id: 's7', label: '7. Security' },
  { id: 's8', label: '8. Children’s privacy' },
  { id: 's9', label: '9. Changes to this policy' },
  { id: 's10', label: '10. Contact' },
];

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="May 30, 2026" toc={TOC}>
      <p>
        This Privacy Policy explains how BubbleAudit (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects,
        uses, and protects your information when you use the BubbleAudit Chrome extension, the
        bubbleaudit.com website, and any related services (collectively, the &ldquo;Service&rdquo;).
      </p>
      <p>
        You can contact us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <p>
        BubbleAudit is an independent tool and is not affiliated with, endorsed by, or sponsored
        by Bubble Group, Inc.
      </p>

      <h2 id="s1">1. Information we collect</h2>

      <h3>1.1 Information you provide directly</h3>
      <ul>
        <li>
          <strong>Email address.</strong> When you choose to run an audit, you provide an email
          address so we can deliver your audit report. We use this email solely to send your
          report and, if applicable, to authenticate you via magic link.
        </li>
        <li>
          <strong>Payment information.</strong> When you purchase a full audit report, payment is
          processed by our payment processor (acting as merchant of record). We do not receive or
          store your card details. We only receive a transaction confirmation containing your
          email, the amount paid, and a transaction ID.
        </li>
      </ul>

      <h3>1.2 Information processed by the browser extension</h3>
      <p>
        When you click &ldquo;Audit my app&rdquo; inside your Bubble.io editor, our extension reads your
        Bubble application&rsquo;s in-memory structure (the <code>window.appquery()</code> object) directly
        within your browser. Before any data leaves your browser, the extension automatically
        redacts known secret patterns including:
      </p>
      <ul>
        <li>API keys (including common live and test key formats)</li>
        <li>JSON Web Tokens (JWTs)</li>
        <li>HTTP Bearer tokens</li>
        <li>Cloud access keys</li>
        <li>Personal access tokens for code-hosting platforms</li>
        <li>Chat-platform tokens</li>
        <li>Generic high-entropy strings 40 characters or longer</li>
      </ul>
      <p>
        Only the sanitized result is transmitted to our servers for AI analysis when you
        explicitly opt into a full audit.
      </p>

      <h3>1.3 Information collected automatically when you use the Service</h3>
      <ul>
        <li>
          <strong>Audit metadata.</strong> When you submit an audit, we receive the sanitized app
          structure, the size of the captured tree, the redaction counts, and a timestamp. We do
          not collect IP addresses, browser fingerprints, or device identifiers from the extension.
        </li>
        <li>
          <strong>Authentication logs.</strong> Our authentication service logs magic-link login
          attempts and successful sessions tied to your email address.
        </li>
      </ul>
      <p>
        We do not use third-party advertising trackers or analytics on the extension or the
        bubbleaudit.com website.
      </p>

      <h2 id="s2">2. How we use your information</h2>
      <p>We use your information to:</p>
      <ul>
        <li>Deliver the audit report you requested</li>
        <li>Authenticate you when you return to view your reports</li>
        <li>Send transactional emails (magic link sign-in, audit completion notifications, payment receipts)</li>
        <li>Improve the accuracy of our AI analysis prompts using aggregated, de-identified audit findings</li>
        <li>Comply with legal obligations and respond to lawful requests</li>
      </ul>
      <p>
        We do not sell your personal information. We do not use your audit data to train
        machine-learning models that are shared or sold to third parties. We do not display
        advertising in the Service.
      </p>

      <h2 id="s3">3. Third-party services we use</h2>
      <p>
        We rely on a small number of third-party providers, each of which processes some of your
        data on our behalf:
      </p>
      <ul>
        <li>
          <strong>AI analysis provider</strong> — analyzes your sanitized audit data under
          commercial API terms that prohibit using your data to train public models.
        </li>
        <li>
          <strong>Managed database provider</strong> — hosts our database and handles magic-link
          authentication.
        </li>
        <li>
          <strong>Transactional email service</strong> — sends magic links, audit completion
          notifications, and payment receipts on our behalf.
        </li>
        <li>
          <strong>Payment processor (acting as merchant of record)</strong> — handles checkout and
          collects/remits applicable sales taxes (VAT, GST, US state sales tax).
        </li>
        <li>
          <strong>Cloud hosting provider</strong> — hosts our backend servers.
        </li>
        <li>
          <strong>Static site hosting and DNS provider</strong> — serves bubbleaudit.com and the
          marketing site.
        </li>
      </ul>
      <p>
        We review and update our service providers periodically; the current list is available on
        request to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2 id="s4">4. Where your data is stored</h2>
      <p>
        Audit content, account data, backend services, and email logs are stored across our
        service providers&rsquo; EU and US regions. Data is transferred internationally as needed to
        provide the Service. Where required by law, we rely on Standard Contractual Clauses or
        equivalent safeguards.
      </p>

      <h2 id="s5">5. How long we keep your data</h2>
      <ul>
        <li>
          <strong>Audit reports:</strong> retained for 12 months from the date of purchase so you
          can revisit them. After 12 months, audit content is permanently deleted unless you have
          requested earlier deletion.
        </li>
        <li>
          <strong>Account email and authentication logs:</strong> retained until you delete your
          account or 24 months of inactivity, whichever comes first.
        </li>
        <li>
          <strong>Payment records:</strong> retained for 7 years as required by applicable tax law
          and payment-processor record requirements.
        </li>
      </ul>

      <h2 id="s6">6. Your rights</h2>
      <p>Depending on where you live, you may have the following rights:</p>
      <ul>
        <li><strong>Access</strong> — request a copy of the personal data we hold about you</li>
        <li><strong>Correction</strong> — request that we correct inaccurate data</li>
        <li><strong>Deletion</strong> — request that we delete your account and associated data</li>
        <li><strong>Portability</strong> — request your audit reports in machine-readable form</li>
        <li><strong>Objection</strong> — object to specific uses of your data</li>
        <li><strong>Withdrawal of consent</strong> — at any time</li>
      </ul>
      <p>
        To exercise any of these rights, email{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We will respond within 30 days.
      </p>
      <p>
        If you are in the European Union or United Kingdom, you also have the right to lodge a
        complaint with your local data protection authority.
      </p>
      <p>
        If you are a California resident, you have additional rights under the California
        Consumer Privacy Act (CCPA), including the right to know what categories of personal
        information we collect and the right to opt out of sale (we do not sell personal
        information).
      </p>

      <h2 id="s7">7. Security</h2>
      <p>We implement reasonable technical and organizational measures to protect your data:</p>
      <ul>
        <li>All data in transit is encrypted via TLS 1.2 or higher</li>
        <li>Database access is restricted by row-level security policies tied to your authenticated email</li>
        <li>API keys for third-party services are stored in environment variables and never exposed in client-side code</li>
        <li>Secret patterns are redacted in your browser before any data is transmitted</li>
      </ul>
      <p>
        No system is perfectly secure. If we become aware of a data breach affecting your
        information, we will notify you within 72 hours of discovery.
      </p>

      <h2 id="s8">8. Children&rsquo;s privacy</h2>
      <p>
        The Service is not intended for individuals under 18 years of age. We do not knowingly
        collect personal information from children. If you believe a child has provided us with
        personal information, please contact{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2 id="s9">9. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Material changes will be
        communicated by email to all registered users and posted prominently on bubbleaudit.com
        at least 14 days before they take effect. Continued use of the Service after changes take
        effect constitutes acceptance.
      </p>

      <h2 id="s10">10. Contact</h2>
      <p>For privacy questions, requests, or complaints:</p>
      <p>
        <strong>Email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>

      <hr className="my-8 border-black/[0.08]" />
      <p className="text-xs italic text-[var(--color-slate-400)]">
        BubbleAudit is an independent tool and is not affiliated with, endorsed by, or sponsored
        by Bubble Group, Inc. &ldquo;Bubble&rdquo; is a trademark of Bubble Group, Inc.
      </p>
    </LegalLayout>
  );
}
