import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The Terms of Service for ${SITE_NAME}.`,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "2 July 2026";

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated={LAST_UPDATED}>
      <p className="legal-placeholder">
        <strong>Template notice:</strong> this page is a drafting starting point, not legal advice.
        Replace every bracketed placeholder (legal entity name, jurisdiction, contact details) and have
        it reviewed by a qualified lawyer for your country before relying on it — especially the
        consumer-rights, refund, and liability sections, which vary by jurisdiction.
      </p>

      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of {SITE_NAME}{" "}
        (the &quot;Service&quot;), operated by <strong>[YOUR LEGAL ENTITY NAME]</strong>, a
        <strong> [company / sole proprietorship]</strong> based in{" "}
        <strong>[YOUR COUNTRY / JURISDICTION]</strong> (&quot;we&quot;, &quot;us&quot;). By creating an
        account, uploading a file, or otherwise using the Service, you agree to these Terms and to our{" "}
        <Link href="/privacy">Privacy Policy</Link>. If you do not agree, do not use the Service.
      </p>

      <h2 id="service">1. What the Service does</h2>
      <p>
        {SITE_NAME} accepts a video file you upload, automatically detects a supported watermark
        (currently Gemini and Veo watermarks), and processes it using an automated tool to produce a
        version of your file with the watermark removed. Processing happens in an isolated sandbox
        with no outbound internet access. We do not use artificial-intelligence inpainting or
        generative fill — the tool reverses the watermark&apos;s alpha blend mathematically.
      </p>

      <h2 id="eligibility">2. Eligibility and accounts</h2>
      <ul>
        <li>You must be at least <strong>16 years old</strong> (or the age of digital consent in your country, if higher) to create an account.</li>
        <li>You are responsible for keeping your password and any API key confidential, and for all activity under your account.</li>
        <li>You may register with an email/password or via Google sign-in. You must provide accurate information.</li>
        <li>We may suspend or disable an account that violates these Terms, is used fraudulently, or presents a security risk.</li>
      </ul>

      <h2 id="content">3. Your content and your responsibility for it</h2>
      <p>
        You retain all ownership rights in the video files you upload (&quot;Your Content&quot;). By
        uploading, you grant us a limited, non-exclusive license to store, process, and return Your
        Content solely to provide the Service to you. We do not claim ownership of Your Content and do
        not use it to train any model.
      </p>
      <p>You represent and warrant that:</p>
      <ul>
        <li>You own Your Content or otherwise have the necessary rights and permissions to upload it and to have its watermark removed;</li>
        <li>Your use of the Service does not infringe any third party&apos;s copyright, trademark, privacy, or other rights;</li>
        <li>
          you are solely responsible for ensuring that removing a watermark from content you did not
          originally create — including AI-generated content — complies with the terms of service of
          the platform that generated it (for example, Google&apos;s Gemini/Veo terms) and with the law
          applicable to you. We make no representation that doing so is permitted in every case, and we
          disclaim liability for your choice to do so.
        </li>
      </ul>

      <h2 id="prohibited">4. Prohibited use</h2>
      <p>You agree not to use the Service to:</p>
      <ul>
        <li>upload content you do not have the right to process, including content that infringes someone else&apos;s intellectual property or privacy rights;</li>
        <li>upload unlawful content, including child sexual abuse material, non-consensual intimate imagery, or content that facilitates fraud, harassment, or violence;</li>
        <li>attempt to circumvent rate limits, credit limits, or security controls, or to reverse-engineer, scrape, or overload the Service;</li>
        <li>resell or sublicense API access without our prior written consent;</li>
        <li>use the Service in a way that violates applicable export-control, sanctions, or other laws.</li>
      </ul>
      <p>
        We may remove content, refuse processing, or terminate accounts that violate this section, and
        may report unlawful content (such as CSAM) to the relevant authorities as required by law.
      </p>

      <h2 id="plans">5. Free tier, credits, and paid subscriptions</h2>
      <ul>
        <li>Anonymous visitors may process a limited number of files for free, subject to rate limits, without an account.</li>
        <li>Registered free accounts receive a monthly credit allowance that resets on the 1st of each month and does not roll over.</li>
        <li>
          Paid <strong>Pro</strong> subscriptions are billed monthly or yearly in advance via our
          payment processor, Stripe, and renew automatically until cancelled. Prices are shown on our{" "}
          <Link href="/#pricing">pricing page</Link> and may change with notice; changes apply from
          your next renewal.
        </li>
        <li>You can cancel a subscription at any time from your account&apos;s billing portal; cancellation takes effect at the end of the current billing period.</li>
        <li>See our <Link href="/refund-policy">Refund Policy</Link> for cancellations and refunds.</li>
      </ul>

      <h2 id="retention">6. File storage and deletion</h2>
      <p>
        Uploaded files and processed results are stored only long enough to let you download them, then
        automatically deleted. Typical retention windows are: anonymous/guest uploads — 24 hours;
        registered free-tier results — 48 hours; Pro-tier results — as little as 1 hour after
        processing completes. We may retain a short-lived, content-addressed cache (keyed to a hash of
        your file, not to your identity) so that re-uploading an identical file returns an instant
        result; cache entries are purged after a limited period. See our{" "}
        <Link href="/privacy">Privacy Policy</Link> for details.
      </p>

      <h2 id="availability">7. Service availability</h2>
      <p>
        The Service is provided on a best-effort basis. We do not guarantee uninterrupted availability,
        a specific processing time, or that every watermark type will be detected — some files may be
        marked &quot;skipped&quot; if no supported watermark is found, in which case any credit spent is
        refunded automatically. We may modify, suspend, or discontinue features at any time.
      </p>

      <h2 id="api">8. API access</h2>
      <p>
        If you generate an API key, you are responsible for securing it and for all requests made with
        it. We may throttle, rate-limit, or revoke API access that abuses the Service or violates these
        Terms.
      </p>

      <h2 id="ip">9. Our intellectual property</h2>
      <p>
        The Service, including its software, design, and branding, is owned by us or our licensors and
        is protected by intellectual-property law. These Terms do not grant you any rights to our
        trademarks or branding. The underlying watermark-removal engine is built on open-source
        components; see the credits linked in our footer.
      </p>

      <h2 id="disclaimer">10. Disclaimers</h2>
      <p>
        THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF
        ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
        PURPOSE, OR NON-INFRINGEMENT, TO THE MAXIMUM EXTENT PERMITTED BY LAW. Nothing in these Terms
        limits any statutory rights you have as a consumer that cannot be excluded under the law of
        your country of residence.
      </p>

      <h2 id="liability">11. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, {SITE_NAME} and its operator will not be liable for any
        indirect, incidental, special, consequential, or punitive damages, or any loss of data, profits,
        or business, arising from your use of the Service. Our total liability for any claim relating to
        the Service is limited to the amount you paid us in the 12 months before the claim arose, or{" "}
        <strong>[€100 / a fixed cap of your choice]</strong>, whichever is greater. This section does not
        limit liability that cannot be limited under applicable law (for example, liability for death,
        personal injury, or fraud).
      </p>

      <h2 id="termination">12. Termination</h2>
      <p>
        You may stop using the Service and delete your account at any time. We may suspend or terminate
        your access if you breach these Terms, if required by law, or to protect the security or
        integrity of the Service. On termination, your stored files may be deleted immediately.
      </p>

      <h2 id="changes">13. Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. If changes are material, we will make reasonable
        efforts to notify registered users (for example, by email or an in-app notice) before they take
        effect. Continued use of the Service after changes take effect constitutes acceptance.
      </p>

      <h2 id="law">14. Governing law and disputes</h2>
      <p>
        These Terms are governed by the laws of <strong>[YOUR GOVERNING LAW / COUNTRY]</strong>, without
        regard to conflict-of-law principles, unless a mandatory consumer-protection law of your country
        of residence grants you additional rights or a different forum. Any dispute will be resolved in
        the courts of <strong>[YOUR JURISDICTION / VENUE]</strong>, subject to any mandatory consumer
        rights you have to bring proceedings in your own country.
      </p>

      <h2 id="contact">15. Contact</h2>
      <p>
        Questions about these Terms can be sent to{" "}
        <a href="mailto:legal@genclear.net">legal@genclear.net</a>.
      </p>
    </LegalPage>
  );
}
