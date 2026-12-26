import type { Metadata } from "next";
import { HealthCheckView } from "@/views/HealthCheckView";

export const metadata: Metadata = {
  title: "Healthy Years Check — Aurea",
  description: "A free, private health score built on published medical research. See every point behind it, and what would move it.",
};

export default function Page() {
  return <HealthCheckView />;
}
