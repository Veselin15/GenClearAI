import type { Metadata } from "next";
import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_FAQ } from "@/lib/faq";
import { SITE_URL } from "@/lib/site";
import { AdsterraBanner } from "@/components/AdsterraBanner";

export const metadata: Metadata = {
  title: "FAQ — GenClear Watermark Removal",
  description:
    "Answers about Gemini and Veo watermark removal, pricing, privacy, file formats, API access, and how GenClear differs from AI inpainting.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ — GenClear",
    description: "Common questions about cleaning Gemini and Veo video watermarks.",
    url: `${SITE_URL}/faq`,
  },
};

export default function FaqPage() {
  const items = SITE_FAQ.map(({ q, a }) => ({ q, a }));

  return (
    <div className="lp-shell">
      <TopNav variant="landing" />
      <AdsterraBanner className="page-top-ad" />
      <main className="lp container" id="main-content">
        <header className="guide-hero">
          <p className="lp-section-label">Help</p>
          <h1>Frequently asked questions</h1>
          <p className="section-sub">
            Practical answers for creators and editors using GenClear. Prefer a guided walkthrough? Browse
            the <Link href="/guides">guides library</Link>.
          </p>
        </header>
        <section className="faq-section guide-content" style={{ paddingBottom: 64 }}>
          <FaqAccordion items={items} />
          <p className="muted" style={{ marginTop: 32 }}>
            Still stuck? Email{" "}
            <a href="mailto:support@genclear.net">support@genclear.net</a> or read the{" "}
            <Link href="/about">About</Link> page for who we are and how the product is built.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
