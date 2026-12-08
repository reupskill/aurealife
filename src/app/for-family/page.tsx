import type { Metadata } from "next";
import { ForFamilyView } from "@/views/ForFamilyView";

export const metadata: Metadata = {
  title: "For your family — Aurea",
  description: "A free guide to the quiet numbers worth checking for your parents after 50, and priority access to Aurea for family.",
};

export default function Page() {
  return <ForFamilyView />;
}
