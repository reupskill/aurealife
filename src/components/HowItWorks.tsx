import type { ReactNode } from "react";
import { About, Plan, Progress, Reading } from "./AppPanels";
import { Photo } from "./Photo";

/* Four steps, each with a small picture of the app at work. */

const STEPS: { photo?: string; alt?: string; position?: string; title: string; text: string; ui: ReactNode }[] = [
  { photo: "floral-side", alt: "A woman in a floral shirt looking into the light", position: "50% 10%", title: "Tell us about you", text: "Your life, your family history and what you want from the years ahead.", ui: About },
  { title: "See inside", text: "The biomarkers that matter for you, read together and put into plain words.", ui: Reading },
  { photo: "cooking", alt: "A couple cooking together at home", position: "50% 30%", title: "Act early", text: "A few small changes that count, long before something becomes a problem.", ui: Plan },
  { photo: "mother-daughter", alt: "A mother and daughter together on a beach", position: "50% 100%", title: "Stay with it", text: "We follow your progress all year, and your plan moves with you.", ui: Progress },
];

export function HowItWorks() {
  return (
    <section id="how" className="wrap sec" aria-labelledby="how-h">
      <div className="mid">
        <h2 id="how-h" className="d2">From guessing to knowing</h2>
        <p className="lede">It starts with a conversation, and it carries on all year.</p>
      </div>
      <ol className="tiles">
        {STEPS.map((s) => (
          <li key={s.title} className="tile">
            <div className="tile-img tile-ui">
              {s.photo ? <Photo name={s.photo} alt={s.alt ?? ""} position={s.position} sizes="(max-width: 960px) 76vw, 25vw" /> : null}
              {s.ui}
            </div>
            <h3 className="h3">{s.title}</h3>
            <p className="body">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mid-link"><a className="link" href="/approach">See a year with Aurea</a></p>
    </section>
  );
}
