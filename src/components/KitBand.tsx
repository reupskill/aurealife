import { Photo } from "./Photo";

/** The Aurea kit. The picture is a render of our own design; keep the wording in step with what is really in the box. */
export function KitBand() {
  return (
    <section className="kit" aria-labelledby="kit-h">
      <div className="kit-img"><Photo name="kit-open" alt="An open Aurea kit: a dark green box with a yellow guide and four labelled tubes" sizes="(max-width: 860px) 100vw, 60vw" position="45% 22%" /></div>
      <div className="kit-copy">
        <h2 id="kit-h" className="d2">It starts with one box</h2>
        <p className="lede">Your Aurea kit has your name on it from the first day. Open it, and you&apos;ll know exactly what happens next.</p>
        <ul className="rows">
          <li><h3 className="h3">A short guide</h3><p className="body">What to do, in plain words, in a few minutes.</p></li>
          <li><h3 className="h3">Labelled for you</h3><p className="body">Everything for your reading, chosen to match your plan.</p></li>
          <li><h3 className="h3">Read by people</h3><p className="body">Doctors and specialists go through your results, then explain them to you.</p></li>
        </ul>
        <a href="#join" className="btn btn-ink">Request your place</a>
      </div>
    </section>
  );
}
