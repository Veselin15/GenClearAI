/** Shared FAQ copy for homepage accordion, /faq page, and JSON-LD. */
export const SITE_FAQ = [
  {
    q: "Is gemini video watermark remove free?",
    a: "Yes — your first clean is completely free with full before/after compare and high-res download. No account, no credit card, no watermark on the export. Register free for 3 monthly credits after that.",
  },
  {
    q: "How do I remove a Gemini video watermark?",
    a: "Upload your Gemini-generated MP4 to GenClear — drag it onto the upload card or press Ctrl+V to paste from clipboard. We auto-detect the diamond watermark on every frame, reverse the alpha blend, and give you a clean download. No login required for your first clean.",
  },
  {
    q: "Can GenClear remove the Gemini diamond watermark from video?",
    a: "Yes — Gemini video watermark removal is what GenClear does best. The diamond mark is detected automatically on upload and removed frame by frame using reverse-alpha blending, not AI inpainting. Works on landscape and portrait clips at 720p and 1080p.",
  },
  {
    q: "Can I paste a video instead of browsing?",
    a: "Yes. Copy a video file to your clipboard (or screen-record a clip) and press Ctrl+V anywhere on the landing page while the Video tab is selected.",
  },
  {
    q: "How is this different from AI inpainting?",
    a: "Inpainting generates new pixels and often leaves blur or color shifts. GenClear reverses the watermark's alpha blend mathematically — you get back the original image data, not a guess.",
  },
  {
    q: "How long does processing take?",
    a: "Most 30–60 second clips finish in 1–3 minutes. Re-uploading the same file is instant thanks to content-addressed caching.",
  },
  {
    q: "What watermarks do you support?",
    a: "Gemini diamond marks (our specialty) and the Veo wordmark — landscape or portrait, 720p and 1080p. Detection is fully automatic on upload.",
  },
  {
    q: "Is my content private?",
    a: "Yes. Files are processed in an isolated sandbox with no outbound internet. Guest results auto-delete within 24 hours; registered retention depends on plan. You can delete a job anytime from the dashboard.",
  },
  {
    q: "Do I need to sign up?",
    a: "No — drop a clip on the homepage for one free anonymous clean with before/after compare. Register with Google or email for a personal workspace and 3 monthly credits.",
  },
  {
    q: "How does the free tier work?",
    a: "Anonymous users get one free high-res download. Registered free accounts receive 3 credits per month, resetting on the 1st. Pro unlocks unlimited processing, API access, and priority queue.",
  },
  {
    q: "Can GenClear remove Veo watermarks too?",
    a: "Yes. Veo wordmarks are detected automatically alongside Gemini diamonds. See the Veo watermark remove guide for editor-oriented tips.",
  },
  {
    q: "What file formats are supported?",
    a: "MP4, MOV, MKV, and WebM uploads are accepted for video cleanup, typically up to 1080p. Export a standard MP4 from GenClear for NLE and social use.",
  },
  {
    q: "Do you offer an API?",
    a: "Pro plans include REST API access and webhooks for agency pipelines. Start with the developers page for endpoints and a curl quick start.",
  },
  {
    q: "Will ads or tracking scripts see my uploaded videos?",
    a: "No. Advertising, when enabled, appears on public marketing and guide pages — not inside your private processing sandbox. Uploaded media is not used to personalize ads.",
  },
  {
    q: "Who built GenClear?",
    a: "GenClear is operated by Veselin Veselinov in Dobrich, Bulgaria. The watermark-removal engine builds on open research and tooling in the community; see the About page for more.",
  },
] as const;

export type FaqItem = { q: string; a: string };
