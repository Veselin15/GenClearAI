import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `Cancellation and refund policy for ${SITE_NAME} Pro subscriptions.`,
  alternates: { canonical: "/refund-policy" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "2 July 2026";

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund Policy" updated={LAST_UPDATED}>
      <p className="legal-placeholder">
        <strong>Template notice:</strong> consumer withdrawal/refund rights for digital subscriptions
        differ significantly by country (for example, EU consumers normally have a 14-day right of
        withdrawal for digital services, which can be lost once you expressly consent to immediate
        performance — you must present that consent clearly at checkout if you want to rely on it). Have
        this section reviewed by a lawyer for every country you sell into.
      </p>

      <p>
        This policy explains how cancellations and refunds work for {SITE_NAME} Pro subscriptions. It
        applies alongside our <Link href="/terms">Terms of Service</Link>.
      </p>

      <h2 id="free-tier">1. Free tier — no payment, no refund needed</h2>
      <p>
        The anonymous and registered free tiers do not require payment, so no refund applies. If a free
        job fails or no supported watermark is detected, any credit spent is automatically refunded to
        your account — you don&apos;t need to contact us for that.
      </p>

      <h2 id="cancel">2. Cancelling your Pro subscription</h2>
      <p>
        You can cancel your Pro subscription at any time from <strong>Account → Manage subscription</strong>,
        which opens Stripe&apos;s secure billing portal. Cancellation stops future renewals; you keep Pro
        access until the end of the billing period you already paid for.
      </p>

      <h2 id="refunds">3. Refunds</h2>
      <ul>
        <li>
          <strong>Within 14 days of your first payment:</strong> if you are a consumer in a jurisdiction
          that grants a statutory withdrawal/cooling-off period for digital subscriptions, and you have
          not made substantial use of Pro features (e.g. unlimited processing, priority queue, API
          access) during that time, contact us at{" "}
          <a href="mailto:billing@genclear.net">billing@genclear.net</a> and we will refund that payment.
        </li>
        <li>
          <strong>After that period, or once you have made substantial use of Pro:</strong> payments are
          generally non-refundable, except where required by law or at our discretion (for example, a
          billing error, a duplicate charge, or a proven and sustained Service outage during your billing
          period).
        </li>
        <li>
          <strong>Renewals:</strong> subscriptions renew automatically at the end of each billing period
          unless cancelled beforehand. We do not refund a renewal you forgot to cancel, but if you
          contact us promptly after an unwanted renewal we will consider a goodwill refund on a
          case-by-case basis.
        </li>
        <li>
          <strong>Yearly plans:</strong> if you cancel partway through a prepaid year, you keep access
          until the end of the paid term; we do not provide partial-period refunds except as required by
          law or at our discretion.
        </li>
      </ul>

      <h2 id="how">4. How to request a refund</h2>
      <p>
        Email <a href="mailto:billing@genclear.net">billing@genclear.net</a> from the address on your
        account with your account email and the approximate date of the charge. We aim to respond within
        5 business days. Approved refunds are returned to your original payment method via Stripe and may
        take several business days to appear on your statement.
      </p>

      <h2 id="chargebacks">5. Chargebacks</h2>
      <p>
        Please contact us before filing a chargeback with your bank or card issuer — we can usually
        resolve billing issues faster directly. Accounts with a fraudulent or unresolved chargeback may
        be suspended.
      </p>

      <h2 id="contact">6. Contact</h2>
      <p>
        Billing questions: <a href="mailto:billing@genclear.net">billing@genclear.net</a>. General
        questions: see our <Link href="/terms">Terms of Service</Link> for other contact details.
      </p>
    </LegalPage>
  );
}
