import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/GuideShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Export AI Video for TikTok, Reels & Shorts (After Watermark Removal)",
  description:
    "How to prepare cleaned Gemini and Veo clips for TikTok, Instagram Reels, and YouTube Shorts: aspect ratios, bitrate tips, captions, and a publish checklist.",
  alternates: { canonical: "/guides/export-ai-video-for-tiktok-reels" },
  keywords: [
    "AI video for TikTok",
    "Gemini video Reels",
    "export Veo for Shorts",
    "AI video social media",
  ],
  openGraph: {
    title: "Export AI Video for TikTok & Reels — GenClear",
    description: "Publish cleaned AI video without double watermarks or muddy re-encodes.",
    url: `${SITE_URL}/guides/export-ai-video-for-tiktok-reels`,
  },
};

export default function SocialExportGuidePage() {
  return (
    <GuideShell
      label="Social workflow"
      title="Export AI Video for TikTok, Reels & Shorts"
      subtitle="You removed the generative-platform mark. Now ship a social master that survives another round of compression without looking soft or oddly framed."
      ctaTitle="Clean a clip before you post"
      ctaBody="First GenClear clean is free — then export from your NLE or upload the MP4 directly."
      related={[
        { href: "/guides/gemini-video-watermark-remove", label: "Gemini watermark remove" },
        { href: "/guides/clean-plates-from-ai-video", label: "Clean plates workflow" },
        { href: "/guides/ai-video-watermark-comparison", label: "Gemini vs Veo marks" },
        { href: "/faq", label: "GenClear FAQ" },
      ]}
    >
      <h2>Why social exports need a dedicated pass</h2>
      <p>
        TikTok, Instagram, and YouTube each re-encode uploads. If your file already carries a Gemini
        diamond or Veo wordmark, viewers see <em>two</em> brand layers: the AI platform and the social
        app. If your file was cleaned but then squeezed through three messengers before upload, the
        clean corner turns to mush.
      </p>
      <p>
        Treat GenClear output as a <strong>clean mezzanine</strong>, then make one deliberate social
        encode (or let the platform encode from a high-quality mezzanine — not from a prior social
        download).
      </p>

      <h2>Recommended order of operations</h2>
      <ol>
        <li>Generate and download from Gemini / Veo.</li>
        <li>
          Remove the watermark with <Link href="/#upload">GenClear</Link>.
        </li>
        <li>Optional: edit, caption, grade in Premiere / Resolve / CapCut desktop.</li>
        <li>Export a vertical master (or platform-specific masters).</li>
        <li>Upload once to each platform from that master.</li>
      </ol>

      <h2>Aspect ratios that work</h2>
      <table className="guide-table">
        <thead>
          <tr>
            <th>Platform</th>
            <th>Preferred</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>TikTok</td>
            <td>1080×1920 (9:16)</td>
            <td>Keep safe margins away from UI chrome</td>
          </tr>
          <tr>
            <td>Instagram Reels</td>
            <td>1080×1920</td>
            <td>Username/UI cover bottom and sides</td>
          </tr>
          <tr>
            <td>YouTube Shorts</td>
            <td>1080×1920</td>
            <td>Titles near top can clash with UI</td>
          </tr>
          <tr>
            <td>Cross-post landscape</td>
            <td>1920×1080</td>
            <td>Only if the generative framing supports it</td>
          </tr>
        </tbody>
      </table>
      <p>
        If the generative clip is landscape, decide early: letterbox creatively, or regenerate a vertical
        take. Cropping after the fact to hide a watermark is how faces get clipped — clean first with
        GenClear, then crop for story, not for logo escape.
      </p>

      <h2>Bitrate and sharpness tips</h2>
      <ul>
        <li>Prefer a high-bitrate H.264 or H.265 mezzanine from your NLE when you add graphics.</li>
        <li>If you upload GenClear&apos;s MP4 directly, skip extra “compress for Discord” steps.</li>
        <li>Sharp AI detail dies first under stacked encoders — minimize generations of lossy encode.</li>
        <li>Preview on a phone; desktop monitors hide social UI collisions.</li>
      </ul>

      <h2>Captions and covers</h2>
      <p>
        Burned-in captions should sit in the middle-safe area, not the lower fifth where TikTok and
        Reels place buttons. Covers/posters should be grabbed from the cleaned file so a diamond never
        appears in the thumbnail grid.
      </p>

      <h2>Compliance reminder</h2>
      <p>
        Removing a watermark for publishing does not override the generator&apos;s terms or local
        advertising rules. Disclose AI-generated media when required by platform policy or law. GenClear
        is a technical cleanup tool for footage you are allowed to process.
      </p>

      <h2>Publish checklist</h2>
      <ul>
        <li>☐ Watermark removed and QC&apos;d on motion</li>
        <li>☐ 9:16 framing with UI-safe margins</li>
        <li>☐ Captions readable on a phone</li>
        <li>☐ Thumbnail from cleaned frames</li>
        <li>☐ Single upload from a high-quality master</li>
        <li>☐ Required AI disclosures added</li>
      </ul>
    </GuideShell>
  );
}
