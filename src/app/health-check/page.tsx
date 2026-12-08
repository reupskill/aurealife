import type { Metadata } from "next";
import { HealthCheckView } from "@/views/HealthCheckView";

export const metadata: Metadata = {
  title: "Healthy Years Check — Aurea",
  description: "A free, private 2-minute check across your heart, blood sugar, kidneys and recovery, with three simple next steps.",
};

export default function Page() {
  return <HealthCheckView />;
}
