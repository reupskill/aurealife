import Link from "next/link";
import { Photo } from "./Photo";

/** Invitation to the Healthy Years Check. */
export function CheckBand() {
  return (
    <section className="wrap sec split split-even" aria-labelledby="check-h">
      <div className="wide"><Photo name="floral" alt="A woman in a patterned blouse with her eyes closed, face in the sun" position="50% 18%" sizes="(max-width: 860px) 100vw, 50vw" /></div>
      <div className="stack">
        <h2 id="check-h" className="d2">See where you stand today</h2>
        <p className="lede">The Healthy Years Check scores you out of 100 using published medical research, and shows you every point behind it. It takes about four minutes, it&apos;s free, and your answers stay on your device.</p>
        <Link href="/health-check" className="btn btn-ink">Take the check</Link>
      </div>
    </section>
  );
}
