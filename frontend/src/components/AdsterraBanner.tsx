"use client";

import { useEffect, useState } from "react";

/**
 * Adsterra display banner, rendered in its own iframe document.
 *
 * Configured entirely by build-time env vars; renders nothing until set:
 *   NEXT_PUBLIC_ADSTERRA_SCRIPT_BASE  script URL from the Adsterra code minus the key, e.g. https://bauval.org/22
 *   NEXT_PUBLIC_ADSTERRA_BANNER_728   key of the 728×90 banner (desktop / tablet)
 *   NEXT_PUBLIC_ADSTERRA_BANNER_320   key of the 320×50 banner (phones)
 *
 * Why an iframe: Adsterra's atOptions code uses a page-global variable and
 * parser-inserted scripts, so each banner gets a fresh srcdoc document where
 * the official snippet runs exactly as on a static page. It is deliberately
 * NOT sandboxed: Adsterra's script needs storage and cookie access, which an
 * opaque-origin sandbox denies, and with the sandbox no ads were served.
 */
const SCRIPT_BASE = (process.env.NEXT_PUBLIC_ADSTERRA_SCRIPT_BASE?.trim() || "").replace(/\/+$/, "");
const BANNERS = {
  wide: { key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728?.trim() || "", width: 728, height: 90 },
  narrow: { key: process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320?.trim() || "", width: 320, height: 50 },
} as const;

const SAFE_KEY = /^[a-f0-9]{16,64}$/i;
const SAFE_BASE = /^https:\/\/[a-z0-9.-]+(\/[a-z0-9_-]+)*$/i;

function bannerDoc(key: string, width: number, height: number) {
  return `<!doctype html><html><head><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body>
<script>atOptions={'key':'${key}','format':'iframe','height':${height},'width':${width},'params':{}};</script>
<script data-cfasync="false" src="${SCRIPT_BASE}/${key}"></script>
</body></html>`;
}

export function AdsterraBanner({ className }: { className?: string }) {
  const [size, setSize] = useState<keyof typeof BANNERS | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 760px)");
    const pick = () => setSize(mq.matches && BANNERS.wide.key ? "wide" : BANNERS.narrow.key ? "narrow" : "wide");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  if (!SAFE_BASE.test(SCRIPT_BASE)) return null;
  if (!size) return null;
  const { key, width, height } = BANNERS[size];
  if (!SAFE_KEY.test(key)) return null;

  return (
    <aside aria-label="Advertisement" className={`adsterra-banner ${className ?? ""}`.trim()}>
      <span className="adsterra-label">Advertisement</span>
      <iframe
        key={key}
        title="Advertisement"
        width={width}
        height={height}
        srcDoc={bannerDoc(key, width, height)}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        style={{ border: 0, maxWidth: "100%", display: "block", margin: "0 auto" }}
      />
    </aside>
  );
}
