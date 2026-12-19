"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

/**
 * The script-only Adsterra formats. Each is off until its build-time env var
 * holds the script URL from the Adsterra "Get code" dialog.
 *
 *   NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC   popunder (site-wide, once per page load)
 *   NEXT_PUBLIC_ADSTERRA_SOCIALBAR_SRC  social bar (site-wide, once per page load)
 *   NEXT_PUBLIC_ADSTERRA_NATIVE_SRC     native banner; its container id is
 *                                       "container-" + the last path segment
 */
const SAFE_SRC = /^https:\/\/[a-z0-9.-]+(\/[a-z0-9_-]+)+$/i;
const clean = (v: string | undefined) => {
  const s = v?.trim() || "";
  return SAFE_SRC.test(s) ? s : "";
};

const POPUNDER_SRC = clean(process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC);
const SOCIALBAR_SRC = clean(process.env.NEXT_PUBLIC_ADSTERRA_SOCIALBAR_SRC);
const NATIVE_SRC = clean(process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SRC);

/** Popunder + Social Bar, mounted once in the root layout. */
export function AdsterraGlobalScripts() {
  return (
    <>
      {POPUNDER_SRC && (
        <Script id="adsterra-popunder" src={POPUNDER_SRC} strategy="afterInteractive" data-cfasync="false" />
      )}
      {SOCIALBAR_SRC && (
        <Script id="adsterra-socialbar" src={SOCIALBAR_SRC} strategy="lazyOnload" data-cfasync="false" />
      )}
    </>
  );
}

/**
 * Native banner. Its container id is fixed by Adsterra, so render at most one
 * per page (it lives in the site footer).
 */
export function AdsterraNative({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const containerId = NATIVE_SRC ? `container-${NATIVE_SRC.split("/").pop()}` : "";

  useEffect(() => {
    const host = hostRef.current;
    if (!NATIVE_SRC || !host) return;
    const script = document.createElement("script");
    script.src = NATIVE_SRC;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    host.appendChild(script);
    return () => {
      script.remove();
      const box = document.getElementById(containerId);
      if (box) box.replaceChildren();
    };
  }, [containerId]);

  if (!NATIVE_SRC) return null;

  return (
    <aside aria-label="Advertisement" className={`adsterra-banner adsterra-native ${className ?? ""}`.trim()}>
      <span className="adsterra-label">Sponsored</span>
      <div ref={hostRef} />
      <div id={containerId} />
    </aside>
  );
}
