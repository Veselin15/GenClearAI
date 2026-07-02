"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import type { User } from "@/lib/types";
import { getMe, startCheckout } from "@/lib/api";
import { useToast } from "./Toast";
import {
  formatPrice,
  PRO_PRICE_MONTHLY,
  PRO_PRICE_YEARLY_PER_MONTH,
  PRO_PRICE_YEARLY_TOTAL,
  PRO_YEARLY_SAVE_PCT,
} from "@/lib/pricing";

const FREE_FEATURES: ReactNode[] = [
  "1 free anonymous clean — no signup",
  "3 monthly credits after registration",
  "Full 1080p output — same engine as Pro",
  "Live ETA & before/after compare",
  "Google sign-in · personal workspace",
];

const PRO_FEATURES: ReactNode[] = [
  <><strong>Unlimited</strong> videos</>,
  "Priority queue — skip the line",
  "Webhooks & REST API for pipelines",
  "0-hour data retention — instant purge",
  "Batch rendering for agency workflows",
];

export function PricingToggle() {
  const { toast } = useToast();
  // Yearly is the default anchor: best price, best LTV.
  const [yearly, setYearly] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    getMe().then(setUser).catch(() => setUser(null));
  }, []);

  const proPrice = yearly ? PRO_PRICE_YEARLY_PER_MONTH : PRO_PRICE_MONTHLY;
  const proLabel = yearly ? "/ mo, billed yearly" : "/ month";
  const authed = !!user;
  const isPro = user?.plan === "pro";

  async function upgradeNow() {
    setCheckingOut(true);
    try {
      const { url } = await startCheckout(yearly);
      window.location.href = url;
    } catch (err) {
      toast(err instanceof Error ? err.message : "Checkout unavailable", "error");
      setCheckingOut(false);
    }
  }

  return (
    <>
      <div className="pricing-toggle">
        <button type="button" className={!yearly ? "active" : ""} onClick={() => setYearly(false)}>Monthly</button>
        <button type="button" className={yearly ? "active" : ""} onClick={() => setYearly(true)}>
          Yearly <span className="save-tag">Save {PRO_YEARLY_SAVE_PCT}%</span>
        </button>
      </div>
      <p className="pricing-quality-note muted center">
        Free and Pro use the <b>identical</b> processing pipeline — Pro only adds speed &amp; volume.
      </p>
      <div className="pricing lp-pricing-grid">
        <div className="card plan">
          <h3>Free</h3>
          <p className="lp-plan-desc muted">Try GenClear with full-quality output.</p>
          <div className="price">{formatPrice(0)}<span> / month</span></div>
          <ul>
            {FREE_FEATURES.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
          {authed ? (
            <Link className="btn btn-ghost btn-block" href="/app">Open your dashboard</Link>
          ) : (
            <Link className="btn btn-ghost btn-block" href="/register">Create free account</Link>
          )}
        </div>
        <div className="card plan featured">
          <span className="pill pill-pro tag">Most popular</span>
          <h3>Pro</h3>
          <p className="lp-plan-desc muted">For agencies and teams shipping AI video to clients every week.</p>
          <div className="price">{formatPrice(proPrice)}<span>{proLabel}</span></div>
          {yearly && (
            <p className="lp-yearly-total muted">
              {formatPrice(PRO_PRICE_YEARLY_TOTAL)}/year · cancel anytime
            </p>
          )}
          <ul>
            {PRO_FEATURES.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
          {isPro ? (
            <Link className="btn btn-ghost btn-block" href="/account">You&apos;re on Pro — manage plan</Link>
          ) : authed ? (
            <button className="btn btn-primary btn-block" type="button" onClick={upgradeNow} disabled={checkingOut}>
              {checkingOut ? "Redirecting to checkout…" : "Upgrade now — instant activation"}
            </button>
          ) : (
            <Link className="btn btn-primary btn-block" href="/register">Get Pro</Link>
          )}
          <p className="lp-plan-guarantee muted">No quality tier — only queue priority &amp; limits change.</p>
        </div>
      </div>
      <p className="pricing-trust-row muted center">
        🔒 Payments secured by Stripe &nbsp;·&nbsp; Cancel anytime in one click &nbsp;·&nbsp; Pro activates instantly
      </p>
    </>
  );
}
