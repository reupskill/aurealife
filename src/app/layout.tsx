import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, Sora } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], display: "swap" });

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aurealife.co"),
  title: "Aurea — Live long. Live well.",
  description:
    "A private health membership for people who intend to live long, and live well. Opening soon, by invitation.",
  openGraph: {
    title: "Aurea — Live long. Live well.",
    description: "On a mission to help humanity live more healthy years of life.",
    url: "https://aurealife.co",
    siteName: "Aurea",
    images: ["/img/stretch.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hanken.variable} ${sora.variable}`}>
      <body className="min-h-full overflow-x-hidden bg-ivory text-ink antialiased">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
