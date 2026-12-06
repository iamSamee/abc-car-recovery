import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/GoogleTagManager";
import ClickTracking from "@/components/ClickTracking";
import CookieBanner from "@/components/CookieBanner";
import { Analytics } from "@vercel/analytics/next";
import { ADDRESS, COMPANY_NAME, EMAIL } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// Business details Google can read directly (helps confirm the business is real and local).
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: COMPANY_NAME,
  alternateName: "ABC Car Recovery Birmingham",
  url: "https://www.abccarrecoverybirmingham.com/",
  telephone: "+447356202939",
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${ADDRESS.line1}, ${ADDRESS.line2}`,
    addressLocality: ADDRESS.city,
    postalCode: ADDRESS.postcode,
    addressCountry: "GB",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: ["Birmingham", "West Midlands"],
  logo: "https://www.abccarrecoverybirmingham.com/android-chrome-512x512.png",
  image: "https://www.abccarrecoverybirmingham.com/logo.png",
};

// Fonts are stored in the repo so the build never depends on reaching Google.
// Only weight 800 of the display font is used: each extra file competes with
// the hero headline (the page's Largest Contentful Paint) on first load.
const display = localFont({
  src: "./fonts/barlow-condensed-800.woff2",
  weight: "800",
  variable: "--font-display",
});
const body = localFont({
  src: "./fonts/figtree-variable.woff2",
  weight: "400 700",
  variable: "--font-body",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono-500.woff2",
  weight: "500",
  variable: "--font-mono",
  // Small labels only — let it load after the important fonts.
  preload: false,
});

export const metadata: Metadata = {
  // Makes canonical URLs absolute (https://www.…) instead of relative paths.
  metadataBase: new URL(SITE_URL),
  title: "ABC Car Recovery Birmingham | 24/7 Breakdown & Vehicle Recovery",
  description:
    "24/7 car & van breakdown recovery across Birmingham and the West Midlands. Roadside, motorway, accident or non-runner — call 07356 202939.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      // 192 is a multiple of 48, which Google Search prefers for its favicon.
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141414",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <GoogleTagManager />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        <ClickTracking />
        {children}
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
