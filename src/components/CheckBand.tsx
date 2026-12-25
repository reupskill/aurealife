import Link from "next/link";
import { Photo } from "./Photo";

/** Invitation to the Healthy Years Check. */
export function CheckBand() {
  return (
    <section className="wrap sec split split-even" aria-labelledby="check-h">
      <div className="wide"><Photo name="floral" alt="A woman in a patterned blouse with her eyes closed, face in the sun" position="50% 18%" sizes="(max-width: 860px) 100vw, 50vw" /></div>
      <div className="stack">
        <h2 id="check-h" className="d2">Two minutes, twelve questions</h2>
        <p className="lede">The Healthy Years Check gives you a simple read on how you&apos;re living now and what to do next. It&apos;s free, and your answers stay on your device.</p>
        <Link href="/health-check" className="btn btn-ink">Take the check</Link>
      </div>
    </section>
  );
}
