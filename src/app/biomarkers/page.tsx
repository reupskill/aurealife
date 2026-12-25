import type { Metadata } from "next";
import { BiomarkersView } from "@/views/BiomarkersView";

export const metadata: Metadata = {
  title: "Biomarkers A–Z — Aurea",
  description: "The 150+ markers Aurea tracks, what each one tells you, and why it matters.",
};

export default function Page() {
  return <BiomarkersView />;
}
