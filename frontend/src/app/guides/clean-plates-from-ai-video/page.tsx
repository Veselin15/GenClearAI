import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/GuideShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Get Clean Plates from AI Video — Editor Workflow",
  description:
    "A practical post-production workflow for turning Veo, Gemini, Sora, and Runway clips into timeline-ready clean plates for Premiere Pro, DaVinci Resolve, and Final Cut.",
  alternates: { canonical: "/guides/clean-plates-from-ai-video" },
  keywords: [
    "clean plates AI video",
    "remove AI video watermark",
    "Veo clean plate",
    "AI video post production",
    "Premiere Pro AI footage",
  ],
  openGraph: {
    title: "How to Get Clean Plates from AI Video — GenClear",
    description: "Automate watermark removal for AI-generated video. Timeline-ready MP4s in minutes.",
    url: `${SITE_URL}/guides/clean-plates-from-ai-video`,
  },
};

export default function CleanPlatesGuidePage() {
  return (
    <GuideShell
      label="Workflow guide"
      title="How to Get Clean Plates from AI Video"
      subtitle="Generative models produce beautiful frames — then platform overlays make the raw export painful in an NLE. This is the editor-friendly path from download to a usable clean plate."
      ctaTitle="Create a clean plate free"
      ctaBody="One anonymous clean with before/after compare. Register for monthly credits when you are ready."
      ctaLabel="Clean a clip now →"
      related={[
        { href: "/guides/automate-content-aware-fill-ai-video", label: "Automate Content-Aware Fill" },
        { href: "/guides/remove-ai-video-artifacts", label: "Remove AI video artifacts" },
        { href: "/guides/veo-watermark-remove", label: "Veo watermark remove" },
        { href: "/guides/export-ai-video-for-tiktok-reels", label: "Export for TikTok & Reels" },
      ]}
    >
      <h2>What &ldquo;clean plate&rdquo; means for AI footage</h2>
      <p>
        In traditional VFX, a clean plate is a version of the shot without props, logos, or elements you
        need to replace. For AI-generated video the equivalent is usually:{" "}
        <strong>the same generative take, without the platform watermark and without cleanup artifacts
        that break the edit</strong>.
      </p>
      <p>
        Editors do not need a philosophical debate about generative video — they need a file that drops
        onto a Premiere Pro or DaVinci Resolve timeline, matches the intended framing, and survives
        color and compression. That is the bar this guide targets.
      </p>

      <h2>The problem with raw AI video in an NLE</h2>
      <p>
        Drop a fresh Gemini or Veo export into your project and you typically inherit more than pixels:
      </p>
      <ul>
        <li>Corner diamonds or wordmarks on every frame</li>
        <li>Compression from the generator&apos;s export path</li>
        <li>Framing chosen for the model UI, not your delivery aspect</li>
        <li>Occasional temporal quirks that become obvious after grading</li>
      </ul>
      <p>
        Historically, assistants burned hours in After Effects: mask → Content-Aware Fill → check for
        flicker → repeat. That workflow made sense for occasional live-action logo removal. It scales
        poorly when you generate ten AI b-roll options per scene.
      </p>

      <h2>Manual vs automated cleanup</h2>
      <table className="guide-table">
        <thead>
          <tr>
            <th>Approach</th>
            <th>Best for</th>
            <th>Risk</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Crop in NLE</td>
            <td>Loose landscape framing</td>
            <td>Loses pixels; fails on 9:16</td>
          </tr>
          <tr>
            <td>Content-Aware Fill / roto</td>
            <td>One hero shot, static logo</td>
            <td>Hours of work; temporal flicker</td>
          </tr>
          <tr>
            <td>Generative inpainting removers</td>
            <td>Stills or very short clips</td>
            <td>Texture swimming on motion</td>
          </tr>
          <tr>
            <td>Reverse-alpha blend (GenClear)</td>
            <td>Gemini / Veo style overlays</td>
            <td>Needs original-style export</td>
          </tr>
        </tbody>
      </table>
      <p>
        GenClear recovers the underlying frame by undoing the watermark composite instead of inventing
        pixels. For editors, that usually means fewer surprises after you hit Render.
      </p>

      <h2>Recommended editor workflow</h2>
      <h3>1. Keep the generator export pristine</h3>
      <p>
        Download the highest-quality file the platform offers. Avoid screen recordings and avoid
        re-encoding through WhatsApp or social DMs before cleanup — those paths soften the overlay and
        the background together.
      </p>
      <h3>2. Clean before conforming and grading</h3>
      <p>
        Run GenClear on the untouched export first. Then interpret the clean file in your NLE (frame
        rate, pixel aspect, color space). Grading a watermarked master makes QC harder and can bake
        overlay edges into the look.
      </p>
      <h3>3. Verify with a purpose, not a glance</h3>
      <p>On the GenClear before/after slider (and again on the timeline), check:</p>
      <ul>
        <li>Pans and subject motion near the former logo corner</li>
        <li>High-contrast edges (text, window frames, hair)</li>
        <li>Dark scenes where residual marks hide until you lift shadows</li>
      </ul>
      <h3>4. Build a reusable bin structure</h3>
      <p>
        A simple project layout saves teams from mixing versions:
      </p>
      <ul>
        <li><code>01_ai_raw</code> — original watermarked downloads (archive only)</li>
        <li><code>02_ai_clean</code> — GenClear outputs used on the timeline</li>
        <li><code>03_ai_graded</code> — optional, if you pre-grade selects</li>
      </ul>
      <h3>5. Scale with API when volume grows</h3>
      <p>
        When a campaign produces dozens of AI takes, wire GenClear into a watch folder via the{" "}
        <Link href="/developers">API</Link> so assistants never hand-upload every clip.
      </p>

      <h2>Premiere Pro notes</h2>
      <p>
        Import the cleaned MP4 as you would any camera file. If Premiere reports a frame-rate mismatch,
        interpret footage to match your sequence rather than nesting rescale effects. Prefer editing the
        clean master and exporting a delivery encode once — not scrubbing through multiple social
        re-encodes.
      </p>

      <h2>DaVinci Resolve notes</h2>
      <p>
        Media Pool → timeline as usual. If you use Fusion for additional paint work, start from the
        GenClear plate so you are not fighting the platform logo and your own paint simultaneously. For
        deliverables, use a single render preset per platform instead of chained low-bitrate exports.
      </p>

      <h2>When you still need After Effects</h2>
      <p>
        Reverse blending removes known overlays. It does not fix every generative defect (warped hands,
        morphing backgrounds, model glitches). Keep AE/Fusion for those creative fixes — just do not
        spend the CAF budget on a logo GenClear can lift first. More on that split in{" "}
        <Link href="/guides/automate-content-aware-fill-ai-video">Automate Content-Aware Fill</Link>.
      </p>

      <h2>Quick start checklist</h2>
      <ol>
        <li>Export AI clip as MP4/MOV up to 1080p.</li>
        <li>
          Drop it on <Link href="/#upload">GenClear</Link> — no account for the first clean.
        </li>
        <li>Compare before/after on motion-heavy frames.</li>
        <li>Download and place into <code>02_ai_clean</code>.</li>
        <li>Conform, edit, grade, then export delivery.</li>
      </ol>
    </GuideShell>
  );
}
