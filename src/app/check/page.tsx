import type { Metadata } from "next";
import { HealthCheckView } from "@/views/HealthCheckView";

const title = "Someone wants more healthy years for you";
const description = "They've just checked theirs. Now it's your turn. It takes three minutes.";

// Where the shared card and message lead. It never says who sent it, to keep their health private.
export const metadata: Metadata = {
  title: `${title} — Aurea`,
  description,
  alternates: { canonical: "/health-check" },
  openGraph: { title, description, url: "https://aurealife.co/check", siteName: "Aurea", type: "website", images: [{ url: "/share/check.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/share/check.jpg"] },
};

export default function Page() {
  return <HealthCheckView friend />;
}
