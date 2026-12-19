import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { ToastProvider } from "@/components/Toast";
import { ShortcutHelp } from "@/components/ShortcutHelp";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import { AdsterraGlobalScripts } from "@/components/AdsterraExtras";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0e13",
};

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gemini Video Watermark Remove | GenClear — Free & Pixel-Perfect",
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "gemini video watermark remove",
    "gemini video watermark remove free",
    "remove gemini video watermark",
    "gemini watermark remover",
    "gemini diamond watermark",
    "Veo watermark remover",
    "remove AI video watermark",
    "watermark removal",
    "clean AI video",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/brand/logo.png", type: "image/png" }],
    apple: "/brand/logo.png",
  },
  openGraph: {
    title: "Gemini Video Watermark Remove — GenClear",
    description: "Remove Gemini video watermarks from every frame. Auto-detect, reverse alpha blend, download clean MP4. Start free.",
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Gemini Video Watermark Remove — GenClear",
    description: "Remove Gemini video watermarks from every frame. Auto-detect, reverse alpha blend, download clean MP4. Start free.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  ...(ADSENSE_CLIENT_ID && {
    other: { "google-adsense-account": ADSENSE_CLIENT_ID },
  }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {ADSENSE_CLIENT_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
        <AdsterraGlobalScripts />
        <ToastProvider>
          {children}
          <ShortcutHelp />
        </ToastProvider>
      </body>
    </html>
  );
}
