import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site";
import { businessSchema, jsonLd } from "@/lib/seo";
import DevCredit from "@/components/DevCredit";

// Self-hosted (no build-time call to Google Fonts, no third-party request at runtime).
const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: "B Care Service", locale: "en_IN", type: "website" },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  twitter: { card: "summary_large_image" },
  title: { default: "B Care Service", template: "%s" },
  description: "Phone repair and spare parts in Kolkata. Walk in or book a doorstep visit on WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(businessSchema)} />
        {children}
        <DevCredit />
      </body>
    </html>
  );
}
