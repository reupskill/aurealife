import type { Metadata } from "next";
import { ForEmployersView } from "@/views/ForEmployersView";

export const metadata: Metadata = {
  title: "For employers and HMOs — Aurea",
  description: "A private, premium health programme for your people. Read the free brief: the cost of the health you can't see.",
};

export default function Page() {
  return <ForEmployersView />;
}
