import type { Metadata } from "next";
import { ApproachView } from "@/views/ApproachView";

export const metadata: Metadata = { title: "Our approach — Aurea" };

export default function Page() {
  return <ApproachView />;
}
