import type { Metadata } from "next";
import { ForYouView } from "@/views/ForYouView";

export const metadata: Metadata = {
  title: "For you — Aurea",
  description: "Take the free 2-minute Healthy Years Check and see where your health stands today.",
};

export default function Page() {
  return <ForYouView />;
}
