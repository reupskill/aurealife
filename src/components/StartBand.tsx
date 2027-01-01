import Link from "next/link";
import { Photo } from "./Photo";

/** Two ways in, side by side: the one blood draw members start with, and the Healthy Years Check anyone can do now.
 *  Members are not sent a box or a kit, so never show or promise one. The tube is a render of our own design. */
export function StartBand() {
  return (
    <div className="pair">
      <section aria-labelledby="draw-h">
        <Photo name="one-tube" alt="One Aurea sample tube with a yellow cap" position="50% 40%" sizes="(max-width: 860px) 100vw, 50vw" />
        <div>
          <h2 id="draw-h" className="d2">One draw. More healthy years.</h2>
          <p className="lede">One blood draw to start. Before your draw, take the free Healthy Years Check, so we already know how you feel.</p>
          <Link href="/health-check" className="btn btn-ink">Take the check before your draw</Link>
        </div>
      </section>
      <section className="pair-check" aria-labelledby="check-h">
        <Photo name="away-call" alt="A woman on a bench outside, smiling at her phone" position="42% 30%" sizes="(max-width: 860px) 100vw, 50vw" />
        <div>
          <p className="ck-tag">Free · 3 minutes</p>
          <h2 id="check-h" className="d2">Take the Healthy Years Check.</h2>
          <p className="lede">How are you, really? Answer a few questions and get your score and body age.</p>
          <Link href="/health-check" className="btn">Start my free check</Link>
        </div>
      </section>
    </div>
  );
}
