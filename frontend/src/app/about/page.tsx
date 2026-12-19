import type { Metadata } from "next";
import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";
import { AdsterraBanner } from "@/components/AdsterraBanner";

export const metadata: Metadata = {
  title: "About GenClear — AI Video Watermark Removal",
  description:
    "Learn who builds GenClear, why reverse-alpha blending beats inpainting for Gemini and Veo watermarks, and how we handle privacy for creators and agencies.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About GenClear",
    description: "The story and principles behind pixel-exact AI video watermark removal.",
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="lp-shell">
      <TopNav variant="landing" />
      <AdsterraBanner className="page-top-ad" />
      <main className="lp container" id="main-content">
        <article>
          <header className="guide-hero">
            <p className="lp-section-label">About</p>
            <h1>About GenClear</h1>
            <p className="section-sub">
              GenClear is a focused tool for one painful job: removing generative-platform watermarks from
              AI video without turning the corner of every frame into a blurry guess.
            </p>
          </header>

          <div className="guide-content" style={{ paddingBottom: 64 }}>
            <h2>Why this exists</h2>
            <p>
              Creators adopted Gemini, Veo, and similar models because the footage is useful. Then they
              hit the same wall: a diamond or wordmark on every frame, clients who will not accept it, and
              social apps that already add their own chrome. The common fixes — crop, blur, or generative
              inpainting — either destroy framing or introduce flicker.
            </p>
            <p>
              GenClear was built around a different idea: when the mark is an alpha-blended overlay,
              undo the blend. Recover the scene that was already there. That approach is what lets a
              free first clean still ship full resolution with a real before/after compare.
            </p>

            <h2>Who operates the service</h2>
            <p>
              GenClear is operated by <strong>Veselin Veselinov</strong>, based in{" "}
              <strong>Dobrich, Bulgaria</strong>. The public site is{" "}
              <a href="https://genclear.net">genclear.net</a>. For privacy requests use{" "}
              <a href="mailto:privacy@genclear.net">privacy@genclear.net</a>; for product help use{" "}
              <a href="mailto:support@genclear.net">support@genclear.net</a>.
            </p>

            <h2>What we optimize for</h2>
            <ul>
              <li>
                <strong>Pixel-exact cleanup</strong> on supported Gemini and Veo-style marks — not a
                generic “erase anything” toy.
              </li>
              <li>
                <strong>Editor-friendly exports</strong> that drop into Premiere, Resolve, CapCut, and
                social schedulers.
              </li>
              <li>
                <strong>Short retention by default</strong> so drafts do not linger on disk longer than
                needed.
              </li>
              <li>
                <strong>An API for volume</strong> when agencies outgrow drag-and-drop.
              </li>
            </ul>

            <h2>Open-source roots</h2>
            <p>
              The removal approach builds on ideas and tooling shared in the wider community, including
              work visible in the{" "}
              <a
                href="https://github.com/allenk/VeoWatermarkRemover"
                target="_blank"
                rel="noopener noreferrer"
              >
                VeoWatermarkRemover
              </a>{" "}
              project. GenClear packages that craft into a hosted product with accounts, billing, queueing,
              and a web UI — so you do not have to run GPU workers yourself to clean a single clip.
            </p>

            <h2>Educational content</h2>
            <p>
              Beyond the upload tool we publish practical guides: how Gemini and Veo marks differ, how
              alpha blending works, how to build clean plates for NLEs, and how to export for TikTok and
              Reels without stacking compressors. Start at the{" "}
              <Link href="/guides">guides library</Link> or the <Link href="/faq">FAQ</Link>.
            </p>

            <h2>Trust and policies</h2>
            <p>
              Legal terms, privacy, cookies, and refunds are documented here:
            </p>
            <ul>
              <li>
                <Link href="/terms">Terms of Service</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/cookies">Cookie Policy</Link>
              </li>
              <li>
                <Link href="/refund-policy">Refund Policy</Link>
              </li>
            </ul>

            <div className="guide-cta card">
              <h3 style={{ marginTop: 0 }}>Try the product</h3>
              <p className="muted">First clean is free — no account required.</p>
              <Link href="/#upload" className="btn btn-primary btn-lg">
                Upload a clip →
              </Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
