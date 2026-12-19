"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Adsterra display banners, embedded directly in the page like the official
 * snippet (a global atOptions object followed by their script).
 *
 * Configured by build-time env vars; each banner renders nothing until set:
 *   NEXT_PUBLIC_ADSTERRA_SCRIPT_BASE  script URL minus the key, e.g. https://bauval.org/22
 *   NEXT_PUBLIC_ADSTERRA_BANNER_728   728×90 key (wide screens, "leaderboard")
 *   NEXT_PUBLIC_ADSTERRA_BANNER_320   320×50 key (phones, "leaderboard")
 *   NEXT_PUBLIC_ADSTERRA_BANNER_300   300×250 key ("rectangle")
 *
 * It must run in the real page: inside a srcdoc or sandboxed iframe the script
 * sees about:srcdoc instead of genclear.net and serves no ads.
 *
 * atOptions is page-global and read when Adsterra's script executes, so
 * banners are loaded one at a time through a shared queue. That is what lets
 * several banners live on the same page.
 */
const SCRIPT_BASE = (process.env.NEXT_PUBLIC_ADSTERRA_SCRIPT_BASE?.trim() || "").replace(/\/+$/, "");
const UNITS = {
  wide: { key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728?.trim() || "", width: 728, height: 90 },
  narrow: { key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320?.trim() || "", width: 320, height: 50 },
  rectangle: { key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_300?.trim() || "", width: 300, height: 250 },
} as const;
type Unit = (typeof UNITS)[keyof typeof UNITS];

const SAFE_KEY = /^[a-f0-9]{16,64}$/i;
const SAFE_BASE = /^https:\/\/[a-z0-9.-]+(\/[a-z0-9_-]+)*$/i;

let queue: Promise<void> = Promise.resolve();

function loadInto(slot: HTMLElement, unit: Unit) {
  queue = queue.then(
    () =>
      new Promise<void>((resolve) => {
        if (!slot.isConnected) return resolve();
        (window as unknown as { atOptions?: unknown }).atOptions = {
          key: unit.key,
          format: "iframe",
          height: unit.height,
          width: unit.width,
          params: {},
        };
        const script = document.createElement("script");
        script.src = `${SCRIPT_BASE}/${unit.key}`;
        script.async = true;
        script.setAttribute("data-cfasync", "false");
        const done = () => setTimeout(resolve, 150);
        script.onload = done;
        script.onerror = done;
        setTimeout(resolve, 5000); // never let one slow unit stall the rest
        slot.appendChild(script);
      })
  );
}

export function AdsterraBanner({
  className,
  variant = "leaderboard",
}: {
  className?: string;
  /** leaderboard: 728×90 on wide screens, 320×50 on phones. rectangle: 300×250. */
  variant?: "leaderboard" | "rectangle";
}) {
  const [unit, setUnit] = useState<Unit | null>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  // Pick the size once on mount; swapping units mid-page would double-count.
  useEffect(() => {
    if (variant === "rectangle") return setUnit(UNITS.rectangle);
    const wide = window.matchMedia("(min-width: 760px)").matches;
    setUnit(wide && UNITS.wide.key ? UNITS.wide : UNITS.narrow.key ? UNITS.narrow : UNITS.wide);
  }, [variant]);

  const enabled = !!unit && SAFE_BASE.test(SCRIPT_BASE) && SAFE_KEY.test(unit.key);

  useEffect(() => {
    const slot = slotRef.current;
    if (!enabled || !unit || !slot) return;
    loadInto(slot, unit);
    return () => {
      slot.replaceChildren();
    };
  }, [enabled, unit]);

  if (!enabled || !unit) return null;

  return (
    <aside aria-label="Advertisement" className={`adsterra-banner ${className ?? ""}`.trim()}>
      <span className="adsterra-label">Advertisement</span>
      <div
        ref={slotRef}
        style={{ width: unit.width, maxWidth: "100%", minHeight: unit.height, margin: "0 auto", overflow: "hidden" }}
      />
    </aside>
  );
}
