import type { Metadata } from "next";
import { MembershipView } from "@/views/MembershipView";

export const metadata: Metadata = { title: "Membership — Aurea" };

export default function Page() {
  return <MembershipView />;
}
