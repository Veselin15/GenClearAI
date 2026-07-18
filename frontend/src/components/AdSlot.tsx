"use client";

import { useEffect, useRef } from "react";

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

type AdSlotProps = {
  slot: string;
  format?: string;
  className?: string;
};

// Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT_ID is set (post AdSense approval).
export function AdSlot({ slot, format = "auto", className }: AdSlotProps) {
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!ADSENSE_CLIENT_ID || pushed.current) return;
    pushed.current = true;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // AdSense script not loaded yet (blocked, offline, etc.) — skip silently.
    }
  }, []);

  if (!ADSENSE_CLIENT_ID || !slot) return null;

  return (
    <ins
      ref={insRef}
      className={`adsbygoogle ${className ?? ""}`.trim()}
      style={{ display: "block" }}
      data-ad-client={ADSENSE_CLIENT_ID}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}
