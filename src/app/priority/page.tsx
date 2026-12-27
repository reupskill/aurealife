import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { PriorityView } from "@/views/PriorityView";

export const metadata: Metadata = { title: "Start sooner — Aurea", robots: { index: false, follow: false } };

// A design for review. It takes no payment and must not open on the live site until the refund terms,
// the payment account and the first start month are settled.
export default function Page() {
  if (!site.earlyPlace) notFound();
  return <PriorityView />;
}
