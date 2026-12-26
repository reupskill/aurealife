import type { Metadata } from "next";
import { LovedOnesView } from "@/views/LovedOnesView";

export const metadata: Metadata = {
  title: "Aurea for loved ones",
  description: "Give someone you love a year of Aurea: a full picture of their health, a team of doctors and specialists, and a plan to stay well.",
};

export default function Page() {
  return <LovedOnesView />;
}
