import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/GuideShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How Alpha-Blended Watermarks Work in AI Video",
  description:
    "A plain-language explanation of alpha blending, why generative video watermarks can be reversed, and how that differs from burning a logo into pixels or using AI inpainting.",
  alternates: { canonical: "/guides/understand-alpha-blended-watermarks" },
  keywords: [
    "alpha blended watermark",
    "reverse alpha blending video",
    "how video watermarks work",
    "AI video watermark technical",
  ],
  openGraph: {
    title: "How Alpha-Blended Watermarks Work — GenClear",
    description: "Why some AI video watermarks can be removed mathematically instead of painted over.",
    url: `${SITE_URL}/guides/understand-alpha-blended-watermarks`,
  },
};

export default function AlphaBlendGuidePage() {
  return (
    <GuideShell
      label="Technical explainer"
      title="How Alpha-Blended Watermarks Work"
      subtitle="Understanding the composite is the difference between a clean removal and a blurry patch. This explainer is for editors and developers who want the why — not just the upload button."
      ctaTitle="Try reverse-blend cleanup"
      ctaBody="Upload a Gemini or Veo clip and inspect the before/after at pixel level."
      related={[
        { href: "/guides/gemini-video-watermark-remove", label: "Gemini watermark remove" },
        { href: "/guides/veo-watermark-remove", label: "Veo watermark remove" },
        { href: "/guides/remove-ai-video-artifacts", label: "Remove AI video artifacts" },
        { href: "/guides/ai-video-watermark-comparison", label: "Gemini vs Veo comparison" },
      ]}
    >
      <h2>Pixels, overlays, and what “burned in” really means</h2>
      <p>
        When people say a watermark is “burned into” a video, they usually mean it is part of the
        exported image — you cannot toggle it like a subtitle. That is true for Gemini and Veo exports.
        It does <em>not</em> always mean the original scene under the logo is gone forever.
      </p>
      <p>
        Digital compositors have used alpha blending for decades. A logo layer with transparency is mixed
        with a background layer. If you know (or can estimate) the logo color, the alpha (opacity), and
        the blend mode, you can often solve for the background again. That recovery step is what we mean
        by <strong>reverse alpha blending</strong>.
      </p>

      <h2>A simple mental model</h2>
      <p>In the common “over” composite used for UI chrome:</p>
      <p>
        <code>result = logo × alpha + background × (1 − alpha)</code>
      </p>
      <p>
        If <code>result</code>, <code>logo</code>, and <code>alpha</code> are known in the watermark
        region, you can rearrange to solve for <code>background</code>. Real implementations deal with
        encoding noise, anti-aliased edges, and compression — but the principle holds: you are undoing a
        mix, not dreaming up new grass texture.
      </p>

      <h2>Why this beats inpainting for platform logos</h2>
      <ul>
        <li>
          <strong>Temporal stability</strong> — the same undo math on every frame tracks better than
          independent generative guesses.
        </li>
        <li>
          <strong>Detail preservation</strong> — fine texture behind the mark can survive if it was still
          present in the mix.
        </li>
        <li>
          <strong>Fewer “AI looks”</strong> — inpainting often introduces a soft, plastic patch that
          reads as fake even when the logo is gone.
        </li>
      </ul>
      <p>
        Inpainting remains useful when the underlying pixels truly were replaced (opaque paint-over,
        solid blocks, or content that never existed in the file). Choose the tool for the composite you
        actually have.
      </p>

      <h2>What makes AI-video watermarks a special case</h2>
      <p>
        Generative platforms tend to apply a <em>consistent</em> product mark: same asset, similar
        corner placement, predictable sizing for a given resolution and aspect. Consistency is exactly
        what automated detectors need. Live-action logo removal is harder because every shoot has
        different stickers, lenses, and lighting.
      </p>
      <p>
        GenClear leans into that consistency for Gemini diamond and Veo wordmark styles — detect, then
        reverse — rather than training a general “erase anything” video model.
      </p>

      <h2>Limits you should know</h2>
      <ul>
        <li>Heavy re-encoding before cleanup adds noise that makes perfect inversion harder.</li>
        <li>Screen recordings may resample the logo and the scene together.</li>
        <li>Additional stickers you added yourself are a different problem than the platform mark.</li>
        <li>Model defects (warped anatomy, etc.) are not watermark composites.</li>
      </ul>

      <h2>How to evaluate a remover like an engineer</h2>
      <ol>
        <li>Zoom 200% on the logo corner in a still frame.</li>
        <li>Play a pan that moves detail through that corner.</li>
        <li>Compare file resolution before and after.</li>
        <li>Ask whether the tool describes inpainting or reverse blending.</li>
      </ol>
      <p>
        If a vendor only shows heavily compressed social demos, request a short master-quality sample on
        your own footage. GenClear exposes an interactive before/after on every job for that reason.
      </p>

      <h2>Further reading on this site</h2>
      <p>
        Apply the theory in{" "}
        <Link href="/guides/gemini-video-watermark-remove">the Gemini remove guide</Link> or{" "}
        <Link href="/guides/veo-watermark-remove">the Veo remove guide</Link>, and see artifact triage in{" "}
        <Link href="/guides/remove-ai-video-artifacts">Remove AI video artifacts</Link>.
      </p>
    </GuideShell>
  );
}
