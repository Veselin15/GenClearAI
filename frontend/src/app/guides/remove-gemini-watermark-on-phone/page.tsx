import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/GuideShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Remove the Gemini or Veo Watermark on iPhone & Android (No App)",
  description:
    "Step-by-step: save a Gemini or Veo video on your phone, remove the visible watermark in the mobile browser, and post the clean MP4 to TikTok, Reels or Shorts. No app install.",
  alternates: { canonical: "/guides/remove-gemini-watermark-on-phone" },
  keywords: [
    "remove gemini watermark iphone",
    "remove gemini watermark android",
    "gemini video watermark remover app",
    "remove veo watermark on phone",
    "remove watermark from ai video on iphone",
    "gemini watermark remover online",
  ],
  openGraph: {
    title: "Remove the Gemini Watermark on Your Phone — GenClear Guide",
    description: "iPhone and Android walkthrough, straight from the mobile browser.",
    url: `${SITE_URL}/guides/remove-gemini-watermark-on-phone`,
  },
};

export default function PhoneGuidePage() {
  return (
    <GuideShell
      label="Mobile how-to"
      title="Remove the Gemini Watermark on iPhone or Android"
      subtitle="Most Gemini and Veo clips are made and posted on a phone. You can clean the corner logo there too — in the browser, without installing anything."
      ctaTitle="Open GenClear on your phone"
      ctaBody="Works in Safari and Chrome. First clean is free, no account needed."
      ctaLabel="Clean a video now →"
      related={[
        { href: "/guides/export-ai-video-for-tiktok-reels", label: "Export for TikTok, Reels & Shorts" },
        { href: "/guides/gemini-video-watermark-remove", label: "Gemini video watermark remove" },
        { href: "/guides/download-veo-video-without-watermark", label: "Download Veo video without a watermark" },
        { href: "/guides/what-is-synthid", label: "What is SynthID?" },
      ]}
    >
      <h2>Before you start</h2>
      <ul>
        <li>A Gemini or Veo video saved to your phone (MP4 or MOV).</li>
        <li>A browser — Safari on iPhone, Chrome on Android.</li>
        <li>Wi-Fi helps: 1080p clips can be 20–80 MB.</li>
      </ul>

      <h2>iPhone (Safari)</h2>
      <ol>
        <li>
          <strong>Save the video.</strong> In the Gemini app, open the generated video, tap the download /
          share icon and choose <em>Save Video</em>. It lands in Photos.
        </li>
        <li>
          <strong>Open GenClear.</strong> Go to <Link href="/">genclear.net</Link> in Safari.
        </li>
        <li>
          <strong>Upload.</strong> Tap the upload area, choose <em>Photo Library</em> and pick the clip.
          If iOS offers to compress it, choose the original size for best results.
        </li>
        <li>
          <strong>Wait for processing.</strong> Keep the tab open; a short clip usually takes a couple of
          minutes.
        </li>
        <li>
          <strong>Compare and download.</strong> Drag the before/after slider, tap download, then
          <em> Save to Photos</em> from the share sheet (or save to Files).
        </li>
      </ol>

      <h2>Android (Chrome)</h2>
      <ol>
        <li>
          <strong>Save the video</strong> from the Gemini app with the download icon — it goes to your
          Downloads or Gallery.
        </li>
        <li>Open <Link href="/">genclear.net</Link> in Chrome and tap the upload area.</li>
        <li>Choose the clip from <em>Files</em> or <em>Gallery</em>.</li>
        <li>Wait for processing, check the before/after, and tap download.</li>
        <li>The clean MP4 appears in Downloads, ready for any editor or social app.</li>
      </ol>

      <h2>Posting the clean clip</h2>
      <p>
        Upload the downloaded MP4 directly to TikTok, Instagram Reels or YouTube Shorts. Avoid running it
        through another app that re-compresses first — every extra encode softens detail. Our{" "}
        <Link href="/guides/export-ai-video-for-tiktok-reels">social export guide</Link> covers aspect
        ratios and bitrates. Turn on the platform&apos;s AI-generated label where it asks.
      </p>

      <h2>Troubleshooting on mobile</h2>
      <h3>The upload stalls</h3>
      <p>
        Mobile browsers pause background tabs. Keep GenClear in front until the upload finishes, and
        switch to Wi-Fi for large files.
      </p>
      <h3>The watermark wasn&apos;t detected</h3>
      <p>
        Screen recordings, heavy crops or clips re-saved by messaging apps can change the logo. Use the
        original download from the Gemini app.
      </p>
      <h3>Why not a dedicated app?</h3>
      <p>
        Most &ldquo;watermark remover&rdquo; apps use generic inpainting, which smears moving
        backgrounds, and many add their own watermark unless you subscribe. GenClear reverses the exact
        Gemini/Veo overlay instead — see{" "}
        <Link href="/guides/understand-alpha-blended-watermarks">how that works</Link>.
      </p>
    </GuideShell>
  );
}
