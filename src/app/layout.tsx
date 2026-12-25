import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";
import { Reveal } from "@/components/Reveal";
import { CookieConsent } from "@/components/CookieConsent";

// One family for headings and text (close to the Youverify look, and the font already used in Aurea's email banner).
// The variable names are kept so every page switches at once.
// --font-fraunces (headings) points at the same family in globals.css.
const hanken = Plus_Jakarta_Sans({ variable: "--font-hanken", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aurealife.co"),
  title: "Aurea — Catch it early. Live well.",
  description:
    "Aurea helps you catch health problems early, before they get serious, and gives you a clear plan to stay well. Opening soon, by invitation.",
  openGraph: {
    title: "Aurea — Catch it early. Live well.",
    description: "On a mission to help humanity live more healthy years of life.",
    url: "https://aurealife.co",
    siteName: "Aurea",
    images: ["/img/stretch.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} ${sora.variable}`}>
      <body className="min-h-full overflow-x-hidden bg-ivory text-ink antialiased">
        {children}
        <Reveal />
        <CookieConsent />
      </body>
    </html>
  );
}
