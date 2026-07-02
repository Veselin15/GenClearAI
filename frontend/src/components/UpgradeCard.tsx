"use client";

import { useState } from "react";
import { startCheckout } from "@/lib/api";
import {
  formatPrice,
  PRO_PRICE_MONTHLY,
  PRO_PRICE_YEARLY_PER_MONTH,
  PRO_PRICE_YEARLY_TOTAL,
  PRO_YEARLY_SAVE_PCT,
} from "@/lib/pricing";
import { useToast } from "./Toast";

const BENEFITS = [
  "Unlimited videos — no monthly credits",
  "Priority queue — your jobs jump the line",
  "REST API & webhooks for automation",
  "Instant file purge for client privacy",
];

/** In-context upsell shown at the exact moment a free user runs out of credits. */
export function UpgradeCard({ title = "You're out of credits" }: { title?: string }) {
  const { toast } = useToast();
  const [yearly, setYearly] = useState(true);
  const [loading, setLoading] = useState(false);

  async function upgrade() {
    setLoading(true);
    try {
      const { url } = await startCheckout(yearly);
      window.location.href = url;
    } catch (err) {
      toast(err instanceof Error ? err.message : "Checkout unavailable", "error");
      setLoading(false);
    }
  }

  return (
    <div className="card upgrade-card" role="region" aria-label="Upgrade to Pro">
      <div className="upgrade-card-head">
        <span className="upgrade-card-icon" aria-hidden>🚀</span>
        <div>
          <h3>{title}</h3>
          <p className="muted">Go Pro and never think about credits again — same pixel-perfect engine, zero limits.</p>
        </div>
      </div>
      <ul className="upgrade-benefits">
        {BENEFITS.map((b) => <li key={b}>{b}</li>)}
      </ul>
      <div className="pricing-toggle upgrade-toggle">
        <button type="button" className={!yearly ? "active" : ""} onClick={() => setYearly(false)}>
          Monthly {formatPrice(PRO_PRICE_MONTHLY)}
        </button>
        <button type="button" className={yearly ? "active" : ""} onClick={() => setYearly(true)}>
          Yearly {formatPrice(PRO_PRICE_YEARLY_PER_MONTH)}/mo
          <span className="save-tag">−{PRO_YEARLY_SAVE_PCT}%</span>
        </button>
      </div>
      <button className="btn btn-primary btn-block" type="button" onClick={upgrade} disabled={loading}>
        {loading
          ? "Redirecting to checkout…"
          : yearly
            ? `Upgrade to Pro — ${formatPrice(PRO_PRICE_YEARLY_TOTAL)}/year`
            : `Upgrade to Pro — ${formatPrice(PRO_PRICE_MONTHLY)}/month`}
      </button>
      <p className="upgrade-fineprint muted">
        Payments by Stripe · Cancel anytime · Activates instantly
      </p>
      <p className="upgrade-fineprint muted">
        Not ready? You still get +1 free credit tomorrow.
      </p>
    </div>
  );
}
