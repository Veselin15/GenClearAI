import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} collects, uses, and protects your data.`,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "10 August 2026";

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated={LAST_UPDATED}>
      <p>
        This Privacy Policy explains what data {SITE_NAME}, operated by{" "}
        <strong>Veselin Veselinov</strong> (&quot;we&quot;, &quot;us&quot;), collects when you use
        our watermark-removal service, why we collect it, and the choices you have. It should be read
        together with our <Link href="/terms">Terms of Service</Link>.
      </p>

      <h2 id="controller">1. Who is responsible for your data</h2>
      <p>
        <strong>Veselin Veselinov</strong>, an individual based in{" "}
        <strong>Dobrich, Bulgaria</strong>, is the data controller for the personal data described
        below. Contact us at <a href="mailto:privacy@genclear.net">privacy@genclear.net</a> for any
        privacy question or request.
      </p>

      <h2 id="data-we-collect">2. Data we collect</h2>
      <h3>Account data</h3>
      <ul>
        <li>Email address and, optionally, your name — collected when you register or sign in with Google.</li>
        <li>Password: we store only a salted <strong>bcrypt hash</strong>, never your plaintext password.</li>
        <li>If you sign in with Google, we receive your Google account ID, email, and name from Google — we do not receive your Google password.</li>
        <li>API keys are stored as a one-way hash; the plaintext key is shown to you once and cannot be recovered by us.</li>
      </ul>
      <h3>Content you upload</h3>
      <ul>
        <li>The video files you upload, and the processed (watermark-removed) output and preview thumbnails generated from them.</li>
        <li>File metadata: original filename, size, duration, resolution, a content hash (SHA-256), and detected watermark type.</li>
      </ul>
      <h3>Usage and device data</h3>
      <ul>
        <li>IP address — used transiently for rate-limiting (e.g. capping anonymous uploads per hour) and abuse prevention.</li>
        <li>Job history: status, progress, processing time, and timestamps for videos you submit.</li>
        <li>Basic technical data sent by your browser (user agent) as part of normal HTTP requests.</li>
      </ul>
      <h3>Payment data</h3>
      <ul>
        <li>
          If you subscribe to Pro, payment is handled entirely by <strong>Stripe</strong>. We never see
          or store your card number. We store only your Stripe customer ID, subscription ID, and
          subscription status so we can grant Pro access.
        </li>
      </ul>
      <h3>Cookies</h3>
      <p>See the <Link href="/cookies">Cookie Policy</Link> for the full list of cookies we set.</p>

      <h2 id="why">3. Why we use your data (legal basis)</h2>
      <ul>
        <li><strong>To provide the Service</strong> — processing your video, maintaining your session, showing your job history. (Contract necessity.)</li>
        <li><strong>To operate a free/paid tier</strong> — tracking credits, plan, and subscription status. (Contract necessity.)</li>
        <li><strong>To prevent abuse</strong> — rate-limiting by IP, blocking suspicious accounts. (Legitimate interest.)</li>
        <li><strong>To process payments</strong> — via Stripe, for Pro subscribers. (Contract necessity.)</li>
        <li><strong>To communicate with you</strong> — transactional emails (e.g. password reset), and, where you have agreed, product updates. (Contract necessity / consent.)</li>
        <li><strong>To comply with the law</strong> — e.g. responding to lawful requests, or reporting unlawful content we become aware of. (Legal obligation.)</li>
      </ul>

      <h2 id="retention">4. How long we keep data</h2>
      <ul>
        <li><strong>Uploaded files and processed results:</strong> deleted automatically — guest uploads within 24 hours, registered free-tier results within 48 hours, and Pro-tier results as soon as ~1 hour after processing. Deleting a job from your dashboard removes it immediately.</li>
        <li><strong>Deduplication cache:</strong> a short-lived cache keyed by a hash of file content (not your identity) lets a re-uploaded identical file return instantly; cache entries are purged after roughly 72 hours.</li>
        <li><strong>Account data:</strong> retained while your account is active. If you delete your account, we delete your personal data and remaining files, except where we must retain limited records (e.g. billing records) to meet legal or tax obligations.</li>
        <li><strong>Server logs:</strong> retained for a limited operational period for security and debugging, then rotated out.</li>
      </ul>

      <h2 id="sharing">5. Who we share data with</h2>
      <p>We share data only with service providers who help us run the Service, under contracts that restrict their use of it:</p>
      <ul>
        <li><strong>Stripe</strong> (payments) — processes your subscription and payment details.</li>
        <li><strong>Google</strong> (OAuth) — if you choose to sign in with Google.</li>
        <li>
          <strong>Google AdSense</strong> (advertising) — on public marketing and guide pages, Google
          and its partners may set cookies or use similar technologies to serve and measure ads. See{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            How Google uses data when you use our partners&apos; sites or apps
          </a>{" "}
          and our <Link href="/cookies">Cookie Policy</Link>. Uploaded videos are not used for ad
          personalization.
        </li>
        <li><strong>Cloudflare</strong> (network/tunnel) — routes traffic to our server and provides DDoS protection.</li>
        <li>
          Video files and processing happen on infrastructure we operate ourselves — <strong>we do not
          send your uploaded video content to any third-party AI or storage provider</strong>.
        </li>
      </ul>
      <p>
        We do not sell your personal data. We may disclose data if required by law, to enforce our{" "}
        <Link href="/terms">Terms</Link>, or to protect the rights, property, or safety of {SITE_NAME},
        our users, or the public.
      </p>

      <h2 id="transfers">6. International transfers</h2>
      <p>
        Some of our service providers (e.g. Stripe, Google, Cloudflare) may process data outside your
        country, including in the United States. Where required, we rely on appropriate safeguards such
        as Standard Contractual Clauses for such transfers.
      </p>

      <h2 id="rights">7. Your rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>access the personal data we hold about you;</li>
        <li>correct inaccurate data (you can update your name and password from your account page);</li>
        <li>request deletion of your data or account;</li>
        <li>request a portable copy of your data;</li>
        <li>object to or restrict certain processing;</li>
        <li>withdraw consent at any time where processing is based on consent;</li>
        <li>lodge a complaint with your local data-protection supervisory authority.</li>
      </ul>
      <p>
        To exercise any of these rights, email{" "}
        <a href="mailto:privacy@genclear.net">privacy@genclear.net</a>. We will respond within the time
        required by applicable law (for example, one month under GDPR, extendable in complex cases).
      </p>

      <h2 id="security">8. Security</h2>
      <p>
        We use industry-standard measures to protect your data, including encrypted password hashing
        (bcrypt), signed and HTTP-only session cookies, time-limited download links, isolated processing
        sandboxes with no outbound internet access for uploaded files, and access controls on our
        infrastructure. No method of transmission or storage is 100% secure, and we cannot guarantee
        absolute security.
      </p>

      <h2 id="children">9. Children&apos;s privacy</h2>
      <p>
        The Service is not directed at children under 16. We do not knowingly collect personal data from
        children under that age. If you believe a child has provided us with personal data, contact us so
        we can delete it.
      </p>

      <h2 id="changes">10. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will post the updated version here with
        a new &quot;Last updated&quot; date, and where changes are material, make reasonable efforts to
        notify registered users.
      </p>

      <h2 id="contact">11. Contact</h2>
      <p>
        For any privacy question, request, or complaint, email{" "}
        <a href="mailto:privacy@genclear.net">privacy@genclear.net</a>.
      </p>
    </LegalPage>
  );
}
