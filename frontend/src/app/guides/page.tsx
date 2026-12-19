import type { Metadata } from "next";
import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";
import { AdsterraBanner } from "@/components/AdsterraBanner";

export const metadata: Metadata = {
  title: "Guides — AI Video Watermark Removal & Post Workflows",
  description:
    "In-depth GenClear guides: Gemini and Veo watermark removal, clean plates, alpha blending, Content-Aware Fill automation, and social export checklists.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "GenClear Guides",
    description: "Educational library for cleaning and publishing AI-generated video.",
    url: `${SITE_URL}/guides`,
  },
};

const GUIDES = [
  {
    href: "/guides/gemini-video-watermark-remove",
    title: "Gemini video watermark remove",
    blurb: "Diamond mark anatomy, failed remover types, and a full GenClear walkthrough.",
  },
  {
    href: "/guides/veo-watermark-remove",
    title: "Veo watermark remove",
    blurb: "Wordmark vs diamond, method comparison, and editor troubleshooting.",
  },
  {
    href: "/guides/download-veo-video-without-watermark",
    title: "Download Veo 3 video without a watermark",
    blurb: "Plan, API and cleanup options — what actually works for clips you already have.",
  },
  {
    href: "/guides/google-flow-watermark-remove",
    title: "Google Flow watermark remove",
    blurb: "Export the best source from Flow and clean the Veo mark without regenerating.",
  },
  {
    href: "/guides/remove-gemini-watermark-on-phone",
    title: "Remove the watermark on iPhone & Android",
    blurb: "Save, clean and post from the mobile browser — no app install.",
  },
  {
    href: "/guides/what-is-synthid",
    title: "What is SynthID?",
    blurb: "Google's invisible AI watermark vs the visible logo, and what removers can do.",
  },
  {
    href: "/guides/ai-video-watermark-comparison",
    title: "Gemini vs Veo watermarks",
    blurb: "Side-by-side differences and a single cleanup workflow for mixed bins.",
  },
  {
    href: "/guides/understand-alpha-blended-watermarks",
    title: "How alpha-blended watermarks work",
    blurb: "Why reverse blending preserves detail better than generative fill.",
  },
  {
    href: "/guides/clean-plates-from-ai-video",
    title: "Clean plates from AI video",
    blurb: "NLE bin structure, Premiere/Resolve notes, and when to still open AE.",
  },
  {
    href: "/guides/remove-ai-video-artifacts",
    title: "Remove AI video artifacts",
    blurb: "Triage overlays vs model glitches vs encode damage before you spend hours.",
  },
  {
    href: "/guides/automate-content-aware-fill-ai-video",
    title: "Automate Content-Aware Fill",
    blurb: "Time math for studios and a hybrid AE + GenClear pipeline.",
  },
  {
    href: "/guides/export-ai-video-for-tiktok-reels",
    title: "Export for TikTok, Reels & Shorts",
    blurb: "Aspect ratios, bitrate hygiene, captions, and a publish checklist.",
  },
];

export default function GuidesIndexPage() {
  return (
    <div className="lp-shell">
      <TopNav variant="landing" />
      <AdsterraBanner className="page-top-ad" />
      <main className="lp container" id="main-content">
        <header className="guide-hero">
          <p className="lp-section-label">Learn</p>
          <h1>Guides</h1>
          <p className="section-sub">
            Long-form articles for creators and post teams working with Gemini, Veo, and other generative
            video — from watermark theory to social delivery.
          </p>
        </header>

        <div className="guides-index">
          {GUIDES.map((g) => (
            <Link key={g.href} href={g.href} className="guides-index-card">
              <h2>{g.title}</h2>
              <p>{g.blurb}</p>
            </Link>
          ))}
        </div>

        <p className="muted center" style={{ padding: "24px 0 64px" }}>
          New here? Start with <Link href="/about">About GenClear</Link> or the{" "}
          <Link href="/faq">FAQ</Link>, then try a{" "}
          <Link href="/#upload">free clean on the homepage</Link>.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
