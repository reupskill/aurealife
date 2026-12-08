import type { Metadata } from "next";
import { BiomarkersView } from "@/views/BiomarkersView";

export const metadata: Metadata = {
  title: "Biomarkers A–Z — Aurea",
  description: "What each of the 120+ biomarkers Aurea reads measures, and why it matters for a long, healthy life.",
};

export default function Page() {
  return <BiomarkersView />;
}
