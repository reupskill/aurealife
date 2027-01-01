import type { Metadata } from "next";
import { HealthCheckView } from "@/views/HealthCheckView";

export const metadata: Metadata = {
  title: "Healthy Years Check — Aurea",
  description: "Hi. How are you, really? Let's talk, the way friends do. It takes three minutes.",
};

export default function Page() {
  return <HealthCheckView />;
}
