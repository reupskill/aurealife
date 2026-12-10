import type { Metadata } from "next";
import { FoundingView } from "@/views/FoundingView";

/* Flyer QR target: aurealife.co/founding (print and Instagram flyers add utm tags). */
export const metadata: Metadata = {
  title: "Founding membership — Aurea",
  description: "Join the Aurea waitlist as a founding member. A private health membership that shows where your health is heading, and what to do about it.",
  openGraph: {
    title: "Founding membership — Aurea",
    description: "On a mission to help humanity live more healthy years of life.",
    url: "https://aurealife.co/founding",
    images: ["/img/portrait.jpg"],
  },
};

export default function Page() {
  return <FoundingView />;
}
