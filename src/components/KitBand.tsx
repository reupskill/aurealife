import { Photo } from "./Photo";

/** The Aurea kit. The picture is a render of our own design; keep the wording in step with what is really in the box. */
export function KitBand() {
  return (
    <section className="kit-wide" aria-labelledby="kit-h">
      <Photo name="kit-open" alt="An open Aurea kit: a dark green box with a yellow guide and four labelled tubes" position="50% 60%" />
      <div className="wrap">
        <h2 id="kit-h" className="d2">It starts with one box</h2>
        <p className="lede">Open it, follow the short guide, and leave the rest to us.</p>
      </div>
    </section>
  );
}
