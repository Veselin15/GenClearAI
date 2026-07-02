import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookies used by ${SITE_NAME}.`,
  alternates: { canonical: "/cookies" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "2 July 2026";

const COOKIES = [
  {
    name: "genclear_session",
    purpose: "Keeps you signed in and identifies your account on each request.",
    duration: "30 days",
    type: "Strictly necessary",
  },
  {
    name: "genclear_guest",
    purpose: "Identifies an anonymous (no-account) session so we can apply the one-free-clean limit and show your guest job status.",
    duration: "30 days",
    type: "Strictly necessary",
  },
  {
    name: "session (OAuth state)",
    purpose: "Short-lived cookie used only during Google sign-in to protect against cross-site request forgery.",
    duration: "Cleared after sign-in completes",
    type: "Strictly necessary",
  },
];

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated={LAST_UPDATED}>
      <p className="legal-placeholder">
        <strong>Template notice:</strong> this reflects the cookies our codebase actually sets today.
        If you add analytics, advertising, or any non-essential tracking script later, update this table
        and add a consent banner before those cookies load — strictly-necessary cookies (like the ones
        below) generally do not require consent under GDPR/ePrivacy, but analytics/marketing cookies do.
      </p>

      <p>
        This policy explains the cookies {SITE_NAME} sets in your browser and why. It should be read
        together with our <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2 id="what">1. What cookies we use</h2>
      <p>
        We currently use only <strong>strictly necessary</strong> cookies — small pieces of data stored
        in your browser that are required for the Service to function. We do not use advertising
        cookies, and we do not use third-party analytics cookies on the site.
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", margin: "16px 0 28px" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid var(--border-2)" }}>
            <th style={{ padding: "8px 12px 8px 0", fontSize: ".85rem", color: "var(--text)" }}>Cookie</th>
            <th style={{ padding: "8px 12px", fontSize: ".85rem", color: "var(--text)" }}>Purpose</th>
            <th style={{ padding: "8px 12px", fontSize: ".85rem", color: "var(--text)" }}>Duration</th>
          </tr>
        </thead>
        <tbody>
          {COOKIES.map((c) => (
            <tr key={c.name} style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "10px 12px 10px 0", fontSize: ".88rem" }}><code>{c.name}</code></td>
              <td style={{ padding: "10px 12px", fontSize: ".88rem", color: "var(--muted)" }}>{c.purpose}</td>
              <td style={{ padding: "10px 12px", fontSize: ".88rem", color: "var(--muted)", whiteSpace: "nowrap" }}>{c.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="third-party">2. Cookies set by third parties</h2>
      <p>
        If you go through checkout, <strong>Stripe</strong> may set its own cookies on the Stripe-hosted
        checkout and billing-portal pages (outside our domain) for fraud prevention and to run their
        payment forms. Those are governed by{" "}
        <a href="https://stripe.com/cookies-policy/legal" target="_blank" rel="noopener noreferrer">
          Stripe&apos;s Cookie Policy
        </a>. If you sign in with Google, Google may set cookies on its own sign-in pages, governed by{" "}
        <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">
          Google&apos;s Cookie Policy
        </a>.
      </p>

      <h2 id="manage">3. Managing cookies</h2>
      <p>
        Because we only use strictly-necessary cookies, disabling them will break core functionality
        (you won&apos;t be able to stay signed in or use the anonymous free-clean tier). You can still
        clear or block cookies at any time from your browser settings, but expect some features to stop
        working.
      </p>

      <h2 id="changes">4. Changes to this policy</h2>
      <p>
        If we start using analytics or marketing cookies in the future, we will update this page and
        request consent where required before those cookies are set.
      </p>

      <h2 id="contact">5. Contact</h2>
      <p>
        Questions about cookies can be sent to{" "}
        <a href="mailto:privacy@genclear.net">privacy@genclear.net</a>.
      </p>
    </LegalPage>
  );
}
