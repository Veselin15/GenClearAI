import type { ReactNode } from "react";
import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import { SiteFooter } from "@/components/SiteFooter";
import { AdsterraBanner } from "@/components/AdsterraBanner";

export type RelatedGuide = { href: string; label: string };

export function GuideShell({
  label,
  title,
  subtitle,
  children,
  ctaTitle,
  ctaBody,
  ctaHref = "/#upload",
  ctaLabel = "Try GenClear free →",
  related = [],
}: {
  label: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  ctaTitle: string;
  ctaBody: string;
  ctaHref?: string;
  ctaLabel?: string;
  related?: RelatedGuide[];
}) {
  return (
    <div className="lp-shell">
      <TopNav variant="landing" />
      <AdsterraBanner className="page-top-ad" />
      <main className="lp container" id="main-content">
        <article>
          <header className="guide-hero">
            <p className="lp-section-label">{label}</p>
            <h1>{title}</h1>
            <p className="section-sub">{subtitle}</p>
          </header>

          <AdsterraBanner variant="rectangle" className="guide-ad" />

          <div className="guide-content">
            {children}

            <AdsterraBanner className="guide-ad" />

            <div className="guide-cta card">
              <h3 style={{ marginTop: 0 }}>{ctaTitle}</h3>
              <p className="muted">{ctaBody}</p>
              <Link href={ctaHref} className="btn btn-primary btn-lg">
                {ctaLabel}
              </Link>
            </div>

            {related.length > 0 && (
              <nav className="guide-related" aria-label="Related guides">
                <h2>Related guides</h2>
                <ul>
                  {related.map((g) => (
                    <li key={g.href}>
                      <Link href={g.href}>{g.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
