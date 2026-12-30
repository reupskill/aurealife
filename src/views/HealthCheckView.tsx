import { HealthCheck } from "@/components/HealthCheck";

/** The check fills the screen: no menu, banner or footer to pull someone out of the conversation. */
export function HealthCheckView({ friend = false }: { friend?: boolean }) {
  return <HealthCheck friend={friend} />;
}
