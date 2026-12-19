"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Adsterra display banner, embedded directly in the page exactly like the
 * official snippet (a global atOptions object followed by their script).
 *
 * Configured entirely by build-time env vars; renders nothing until set:
 *   NEXT_PUBLIC_ADSTERRA_SCRIPT_BASE  script URL from the Adsterra code minus the key, e.g. https://bauval.org/22
 *   NEXT_PUBLIC_ADSTERRA_BANNER_728   key of the 728×90 banner (desktop / tablet)
 *   NEXT_PUBLIC_ADSTERRA_BANNER_320   key of the 320×50 banner (phones)
 *
 * It must run in the real page: inside a srcdoc or sandboxed iframe the script
 * sees about:srcdoc instead of genclear.net and serves no ads.
 * atOptions is page-global, so render at most one AdsterraBanner per page.
 */
const SCRIPT_BASE = (process.env.NEXT_PUBLIC_ADSTERRA_SCRIPT_BASE?.trim() || "").replace(/\/+$/, "");
const BANNERS = {
  wide: { key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728?.trim() || "", width: 728, height: 90 },
  narrow: { key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320?.trim() || "", width: 320, height: 50 },
} as const;

const SAFE_KEY = /^[a-f0-9]{16,64}$/i;
const SAFE_BASE = /^https:\/\/[a-z0-9.-]+(\/[a-z0-9_-]+)*$/i;

export function AdsterraBanner({ className }: { className?: string }) {
  const [size, setSize] = useState<keyof typeof BANNERS | null>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  // Pick the size once on mount; swapping units mid-page would double-count.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 760px)").matches;
    setSize(wide && BANNERS.wide.key ? "wide" : BANNERS.narrow.key ? "narrow" : "wide");
  }, []);

  const banner = size ? BANNERS[size] : null;
  const enabled = !!banner && SAFE_BASE.test(SCRIPT_BASE) && SAFE_KEY.test(banner.key);

  useEffect(() => {
    const slot = slotRef.current;
    if (!enabled || !banner || !slot) return;

    (window as unknown as { atOptions?: unknown }).atOptions = {
      key: banner.key,
      format: "iframe",
      height: banner.height,
      width: banner.width,
      params: {},
    };
    const script = document.createElement("script");
    script.src = `${SCRIPT_BASE}/${banner.key}`;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    slot.appendChild(script);

    return () => {
      slot.replaceChildren();
    };
  }, [enabled, banner]);

  if (!enabled || !banner) return null;

  return (
    <aside aria-label="Advertisement" className={`adsterra-banner ${className ?? ""}`.trim()}>
      <span className="adsterra-label">Advertisement</span>
      <div
        ref={slotRef}
        style={{ width: banner.width, maxWidth: "100%", minHeight: banner.height, margin: "0 auto", overflow: "hidden" }}
      />
    </aside>
  );
}
