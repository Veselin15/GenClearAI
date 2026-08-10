import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/GuideShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gemini vs Veo Watermarks — Visual & Workflow Comparison",
  description:
    "Compare Gemini diamond marks and Google Veo wordmarks: how they look, when each appears, and how to clean either style for social and client delivery.",
  alternates: { canonical: "/guides/ai-video-watermark-comparison" },
  keywords: [
    "gemini vs veo watermark",
    "google ai video watermark",
    "gemini diamond vs veo wordmark",
  ],
  openGraph: {
    title: "Gemini vs Veo Watermarks — GenClear",
    description: "Side-by-side comparison of Google generative video watermarks and cleanup paths.",
    url: `${SITE_URL}/guides/ai-video-watermark-comparison`,
  },
};

export default function WatermarkComparisonGuidePage() {
  return (
    <GuideShell
      label="Comparison guide"
      title="Gemini vs Veo Watermarks Compared"
      subtitle="Same company ecosystem, different on-frame branding. Know which mark you have so QC notes, client emails, and cleanup steps stay accurate."
      ctaTitle="Clean either style in one upload"
      ctaBody="GenClear auto-detects Gemini diamonds and Veo wordmarks — no manual mode switch."
      related={[
        { href: "/guides/gemini-video-watermark-remove", label: "Gemini remove guide" },
        { href: "/guides/veo-watermark-remove", label: "Veo remove guide" },
        { href: "/guides/understand-alpha-blended-watermarks", label: "Alpha blending explained" },
        { href: "/guides/export-ai-video-for-tiktok-reels", label: "Export for TikTok & Reels" },
      ]}
    >
      <h2>Quick visual differences</h2>
      <table className="guide-table">
        <thead>
          <tr>
            <th></th>
            <th>Gemini-style mark</th>
            <th>Veo-style mark</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Typical look</td>
            <td>Small diamond / gem logo</td>
            <td>Text wordmark</td>
          </tr>
          <tr>
            <td>Common source UI</td>
            <td>Gemini video generation surfaces</td>
            <td>Veo-branded generation / exports</td>
          </tr>
          <tr>
            <td>Placement</td>
            <td>Corner overlay on every frame</td>
            <td>Corner overlay on every frame</td>
          </tr>
          <tr>
            <td>Cleanup approach</td>
            <td>Detect + reverse blend</td>
            <td>Detect + reverse blend</td>
          </tr>
          <tr>
            <td>GenClear guide</td>
            <td>
              <Link href="/guides/gemini-video-watermark-remove">Gemini guide</Link>
            </td>
            <td>
              <Link href="/guides/veo-watermark-remove">Veo guide</Link>
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Product UIs change. If Google ships a new badge, treat the table as a pattern guide: identify
        the asset on your frames, then run detection on the original export — not on a phone screen
        recording.
      </p>

      <h2>Why creators mix the names up</h2>
      <p>
        Gemini is the assistant/product surface many people click daily. Veo is the video model family
        often powering those generations. Marketing pages, export dialogs, and community screenshots use
        the names interchangeably, so editors inherit files labeled “Gemini” that show a Veo wordmark —
        or the reverse.
      </p>
      <p>
        For cleanup, the pixels matter more than the filename. Open a frame, look at the corner, and
        name the mark correctly in your shot notes so the rest of the team is not debugging the wrong
        tutorial.
      </p>

      <h2>Shared problems (both marks)</h2>
      <ul>
        <li>They survive into social uploads and fight platform UI chrome.</li>
        <li>Cropping them out hurts vertical framing.</li>
        <li>Naive AI fill can flicker on motion.</li>
        <li>Clients reject third-party logos on paid creative.</li>
      </ul>

      <h2>Workflow that works for either</h2>
      <ol>
        <li>Download the official export (MP4/MOV).</li>
        <li>
          Upload to <Link href="/#upload">GenClear</Link> without pre-blurring or pre-cropping.
        </li>
        <li>Confirm detection visually on the before/after slider.</li>
        <li>Deliver the clean master to editorial or social scheduling tools.</li>
      </ol>
      <p>
        Auto-detection means producers do not need a “Gemini mode” vs “Veo mode” training session —
        useful when juniors triage a mixed bin of AI takes.
      </p>

      <h2>When comparison still matters</h2>
      <ul>
        <li>
          <strong>Client education</strong> — explain which brand mark appeared on the raw file.
        </li>
        <li>
          <strong>Legal / policy discussions</strong> — reference the correct product surface in
          internal reviews.
        </li>
        <li>
          <strong>QC scripts</strong> — automated checks may look for different template shapes.
        </li>
      </ul>

      <h2>Related deep dives</h2>
      <p>
        For the math behind removal, read{" "}
        <Link href="/guides/understand-alpha-blended-watermarks">alpha-blended watermarks</Link>. For
        posting after cleanup, see{" "}
        <Link href="/guides/export-ai-video-for-tiktok-reels">exporting for TikTok and Reels</Link>.
      </p>
    </GuideShell>
  );
}
