import type { Metadata } from "next";
import { Host_Grotesk, Sora } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { ReviewNotes } from "@/components/ReviewNotes";

// One family for headings and text, set at regular weight. The variable name is kept so older components follow.
const hanken = Host_Grotesk({ variable: "--font-hanken", subsets: ["latin", "latin-ext"], display: "swap" });

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aurealife.co"),
  title: "Aurea — Catch it early. Live well.",
  description:
    "Aurea helps you catch health problems early, before they get serious, and gives you a clear plan to stay well. New members join on a rolling basis.",
  openGraph: {
    title: "Aurea — Catch it early. Live well.",
    description: "On a mission to help humanity live more healthy years of life.",
    url: "https://aurealife.co",
    siteName: "Aurea",
    images: ["/photos/share.jpg"],
    type: "website",
  },
};

// The comment tool shows on Vercel previews and local builds, never on the live site.
const REVIEW = process.env.VERCEL_ENV !== "production";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} ${sora.variable}`}>
      <body className="min-h-full overflow-x-hidden bg-ivory text-ink antialiased">
        {children}
        <CookieConsent />
        {REVIEW ? <ReviewNotes /> : null}
      </body>
    </html>
  );
}
