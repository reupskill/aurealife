import Link from "next/link";
import { Scene } from "./Scene";

/** Invitation to the Healthy Years Check. */
export function CheckBand() {
  return (
    <Scene id="check-h" photo="teal-smile" alt="A woman in an orange blouse, smiling" position="58% 22%" title="How old is your body, really?">
      <p className="lede">Stairs, traffic, late nights. Five minutes of ordinary questions can tell you a lot.</p>
      <Link href="/health-check" className="btn">Take the check</Link>
    </Scene>
  );
}
