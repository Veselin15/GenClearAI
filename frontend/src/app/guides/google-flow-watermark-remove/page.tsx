import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/GuideShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Google Flow Watermark Remove — Clean Veo Clips from Flow (2026)",
  description:
    "Made a scene in Google Flow and the export has a Veo watermark? How to check which clips are marked, export the best source file, and remove the visible watermark without regenerating.",
  alternates: { canonical: "/guides/google-flow-watermark-remove" },
  keywords: [
    "google flow watermark",
    "flow veo watermark remove",
    "remove watermark google flow",
    "google flow export without watermark",
    "flow tv veo watermark",
  ],
  openGraph: {
    title: "Google Flow Watermark Remove — GenClear Guide",
    description: "Export from Flow, clean the Veo mark, and keep editing.",
    url: `${SITE_URL}/guides/google-flow-watermark-remove`,
  },
};

export default function FlowGuidePage() {
  return (
    <GuideShell
      label="Google Flow guide"
      title="Google Flow Watermark Remove"
      subtitle="Flow is Google's filmmaking workspace built on Veo. Depending on your plan, exported clips can carry the Veo wordmark. Here is how to get clean shots into your edit."
      ctaTitle="Clean your Flow exports"
      ctaBody="Drop a Flow clip on GenClear — the Veo mark is detected automatically and removed frame by frame."
      ctaLabel="Remove Flow watermark →"
      related={[
        { href: "/guides/veo-watermark-remove", label: "Veo watermark remove" },
        { href: "/guides/clean-plates-from-ai-video", label: "Clean plates from AI video" },
        { href: "/guides/download-veo-video-without-watermark", label: "Download Veo video without a watermark" },
        { href: "/guides/automate-content-aware-fill-ai-video", label: "Automate Content-Aware Fill" },
      ]}
    >
      <h2>Which Flow clips have a watermark?</h2>
      <p>
        Flow uses Veo models, and whether a visible Veo wordmark is burned into the export depends on
        your Google AI plan and the model you pick. Google has adjusted this over time, so the quickest
        check is practical: export one clip and look at the bottom-right corner on a dark and a bright
        frame. If you see the wordmark, it is in every frame of that file.
      </p>
      <p>
        Every Flow clip also carries Google&apos;s invisible SynthID signal regardless of plan — that is
        separate from the visible logo (<Link href="/guides/what-is-synthid">what SynthID is</Link>).
      </p>

      <h2>Export the best source</h2>
      <ol>
        <li>In your Flow project, open the clip or the assembled scene.</li>
        <li>Choose the highest resolution offered (1080p where available, or upscale first if your plan includes it).</li>
        <li>Download the MP4. Don&apos;t screen-record the Flow player — it lowers quality and changes the logo.</li>
        <li>Keep each shot as its own file if you plan to edit; cleaning individual shots is faster than a long scene.</li>
      </ol>

      <h2>Remove the Veo mark from a Flow export</h2>
      <ol>
        <li>Open the <Link href="/">GenClear homepage</Link> and drop the MP4 (or several, one at a time).</li>
        <li>GenClear detects the Veo wordmark automatically — no masking or tracking.</li>
        <li>Check the before/after slider on the busiest motion in the shot.</li>
        <li>Download the clean MP4 at the same resolution and frame rate, and drop it into Premiere, Resolve or CapCut.</li>
      </ol>
      <p>
        Because the logo is reversed mathematically instead of repainted, the corner stays stable across
        camera moves — the usual weak spot of inpainting tools on Veo footage.
      </p>

      <h2>Working on a multi-shot Flow film</h2>
      <ul>
        <li><strong>Clean before you grade.</strong> Colour work on top of a logo makes edges harder to judge later.</li>
        <li><strong>Name files by scene and take</strong> so cleaned and original versions never get mixed up.</li>
        <li>
          <strong>Batch it.</strong> Studios processing dozens of shots can automate uploads with the{" "}
          <Link href="/developers">GenClear API</Link>.
        </li>
        <li>
          <strong>Keep the originals</strong> as proof of provenance if a client or platform asks where a
          shot came from.
        </li>
      </ul>

      <h2>FAQ</h2>
      <h3>Can I avoid the watermark inside Flow instead?</h3>
      <p>
        Possibly, depending on plan — see{" "}
        <Link href="/guides/download-veo-video-without-watermark">all the ways to get Veo video without a watermark</Link>.
        For clips you have already generated, cleaning is faster than regenerating.
      </p>
      <h3>Does it work on vertical Flow clips?</h3>
      <p>Yes — landscape and portrait, 720p and 1080p.</p>
      <h3>Is my footage private?</h3>
      <p>
        Uploads are processed in an isolated sandbox with no internet access; guest results are deleted
        within 24 hours.
      </p>
    </GuideShell>
  );
}
