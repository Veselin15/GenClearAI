import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookies used by ${SITE_NAME}, including strictly necessary cookies and Google AdSense advertising cookies.`,
  alternates: { canonical: "/cookies" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "10 August 2026";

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
      <p>
        This policy explains the cookies {SITE_NAME} sets in your browser and cookies that third parties
        may set when you visit public pages. It should be read together with our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2 id="what">1. What cookies we use</h2>
      <p>
        We use <strong>strictly necessary</strong> cookies for the Service to function (sign-in, guest
        free-clean limits, and OAuth security). On public marketing and guide pages we may also show
        ads served by <strong>Google AdSense</strong>, which can set advertising / measurement cookies
        as described below.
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

      <h2 id="adsense">2. Google AdSense cookies</h2>
      <p>
        When AdSense is active, Google and its partners may place and read cookies (or use similar
        technologies such as web beacons and IP-based signals) to serve ads, limit how often you see an
        ad, and measure ad performance on our public pages. These technologies may collect information
        about your visits to this and other sites. We do not use your uploaded video files for advertising.
      </p>
      <p>
        Learn how Google uses data when you use partner sites:{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          policies.google.com/technologies/partner-sites
        </a>
        . You can manage ad personalization via{" "}
        <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>{" "}
        and, where available, industry opt-out tools such as the{" "}
        <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">
          Digital Advertising Alliance
        </a>
        .
      </p>

      <h2 id="third-party">3. Other cookies set by third parties</h2>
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

      <h2 id="manage">4. Managing cookies</h2>
      <p>
        Strictly-necessary cookies are required for sign-in and the anonymous free-clean tier. Blocking
        them will break those features. You can clear or block cookies from your browser settings at any
        time, and use the Google / industry controls above for advertising preferences. Where required by
        law (for example under ePrivacy/GDPR for non-essential cookies), we will request consent before
        non-essential advertising cookies are set.
      </p>

      <h2 id="changes">5. Changes to this policy</h2>
      <p>
        If we change how cookies are used, we will update this page with a new &quot;Last updated&quot;
        date.
      </p>

      <h2 id="contact">6. Contact</h2>
      <p>
        Questions about cookies can be sent to{" "}
        <a href="mailto:privacy@genclear.net">privacy@genclear.net</a>.
      </p>
    </LegalPage>
  );
}
