import type { Metadata } from "next";
import { BiologyView } from "@/views/BiologyView";

export const metadata: Metadata = { title: "Your biology — Aurea" };

export default function Page() {
  return <BiologyView />;
}
