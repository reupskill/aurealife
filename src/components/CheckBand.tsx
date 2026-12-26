import Link from "next/link";
import { Scene } from "./Scene";

/** Invitation to the Healthy Years Check. */
export function CheckBand() {
  return (
    <Scene id="check-h" photo="teal-smile" alt="A woman in an orange blouse, smiling" position="58% 22%" title="How well set up are you for the years ahead?">
      <p className="lede">Get your score out of 100. Free, in about four minutes.</p>
      <Link href="/health-check" className="btn">Take the check</Link>
    </Scene>
  );
}
