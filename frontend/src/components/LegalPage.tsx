import type { ReactNode } from "react";
import { TopNav } from "@/components/TopNav";
import { SiteFooter } from "@/components/SiteFooter";
import { AdsterraBanner } from "@/components/AdsterraBanner";

/** Shared chrome for /terms, /privacy, /cookies, /refund-policy. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="lp-shell">
      <TopNav variant="landing" />
      <AdsterraBanner className="page-top-ad" />
      <main className="page container legal-page" id="main-content">
        <h1>{title}</h1>
        <p className="muted legal-updated">Last updated: {updated}</p>
        <div className="legal-body">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
