import Link from "next/link";
import { Scene } from "./Scene";

/** Invitation to the Healthy Years Check. */
export function CheckBand() {
  return (
    <Scene id="check-h" photo="away-call" alt="A woman on a bench outside, smiling at her phone" position="50% 40%" title="How are you, really?">
      <p className="lede">Let&apos;s talk, the way friends do. It takes six minutes.</p>
      <Link href="/health-check" className="btn">Let&apos;s talk</Link>
    </Scene>
  );
}
