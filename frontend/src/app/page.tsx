import type { Metadata } from "next";
import { TopNav } from "@/components/TopNav";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { ActivityTicker } from "@/components/ActivityTicker";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PricingToggle } from "@/components/PricingToggle";
import { LandingHero } from "@/components/LandingHero";
import { FeatureCards } from "@/components/FeatureCards";
import { VideoShowcase } from "@/components/VideoShowcase";
import { ComparisonSection } from "@/components/ComparisonSection";
import { LandingCta } from "@/components/LandingCta";
import { QualityPledge } from "@/components/QualityPledge";
import { StructuredData } from "@/components/StructuredData";
import { SITE_URL } from "@/lib/site";
import { SITE_FAQ } from "@/lib/faq";
import { AdsterraBanner } from "@/components/AdsterraBanner";

export const metadata: Metadata = {
  title: {
    absolute: "Gemini Video Watermark Remove | GenClear — Free & Pixel-Perfect",
  },
  description:
    "Gemini video watermark remove free — strip the diamond mark from every frame in minutes. No login, no credit card. Upload, compare before/after, download clean MP4.",
  keywords: [
    "gemini video watermark remove",
    "gemini video watermark remove free",
    "remove gemini video watermark free",
    "remove gemini video watermark",
    "gemini watermark remover",
    "gemini diamond watermark video",
    "remove gemini watermark from video",
    "google gemini video watermark",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Gemini Video Watermark Remove — GenClear",
    description: "Remove Gemini video watermarks from every frame. Auto-detect, reverse alpha blend, download clean MP4. Start free.",
    url: SITE_URL,
  },
};

const FAQ = SITE_FAQ.slice(0, 10).map(({ q, a }) => ({ q, a }));

export default function HomePage() {
  return (
    <div className="lp-shell">
      <StructuredData faq={FAQ} />
      <AnnouncementBar />
      <TopNav variant="landing" />
      <AdsterraBanner className="page-top-ad" />
      <ActivityTicker />
      <main className="lp" id="main-content">
        <LandingHero />
        <FeatureCards />
        <QualityPledge />
        <VideoShowcase />

        <section className="section container lp-problem-banner">
          <h2 className="center">Gemini puts a watermark on every video you generate.</h2>
          <p className="section-sub">
            GenClear removes the Gemini video watermark from every frame — pixel-perfect, no blur —
            so your clips are ready for TikTok, Reels, and client deliverables.
          </p>
        </section>

        <ComparisonSection />

        <section id="how" className="section container">
          <h2 className="center">How it works</h2>
          <p className="section-sub">Drop or paste your clip on this page. We handle the rest.</p>
          <div className="steps lp-steps">
            <div className="card step">
              <div className="num">1</div>
              <h3>Paste or drop</h3>
              <p>MP4, MOV, MKV, or WebM — drag onto the upload card or Ctrl+V from your clipboard.</p>
            </div>
            <div className="card step">
              <div className="num">2</div>
              <h3>We clean every frame</h3>
              <p>Auto-detect the mark, reverse the alpha blend, export a pixel-perfect MP4.</p>
            </div>
            <div className="card step">
              <div className="num">3</div>
              <h3>Download &amp; post</h3>
              <p>Compare before/after on your dashboard, then download or automate via API.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="section container lp-pricing">
          <h2 className="center">Simple pricing</h2>
          <p className="section-sub">Start free on the upload above. Upgrade when volume picks up.</p>
          <PricingToggle />
        </section>

        <section id="faq" className="section container faq-section">
          <h2 className="center">FAQ</h2>
          <FaqAccordion items={FAQ} />
          <p className="center muted" style={{ marginTop: 20 }}>
            <a href="/faq">See all questions →</a>
            {" · "}
            <a href="/guides">Browse guides →</a>
          </p>
        </section>

        <LandingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
