import type { Metadata } from "next";
import { Instrument_Serif, Inter, Sora } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aurealife.co"),
  title: "Aurea — Live long. Live well.",
  description:
    "A private health membership for people who intend to live long, and live well. Opening soon, by invitation.",
  openGraph: {
    title: "Aurea — Live long. Live well.",
    description: "We exist to give humanity more healthy years of life.",
    url: "https://aurealife.co",
    siteName: "Aurea",
    images: ["/images/hero.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} ${inter.variable} ${sora.variable}`}>
      <body className="min-h-full overflow-x-hidden bg-ivory text-ink antialiased">{children}</body>
    </html>
  );
}
