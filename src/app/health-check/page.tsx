import type { Metadata } from "next";
import { HealthCheckView } from "@/views/HealthCheckView";

export const metadata: Metadata = {
  title: "Healthy Years Check — Aurea",
  description: "Five minutes of ordinary questions. Find out your body age and your Healthy Years Score, and where to start.",
};

export default function Page() {
  return <HealthCheckView />;
}
