/* A year with Aurea, and how we choose what to measure. */

import type { ReactNode } from "react";
import { Chat, HalfYear, Plan, Reading, Review } from "./AppPanels";
import { Photo } from "./Photo";

const YEAR: { when: string; photo?: string; alt?: string; position?: string; ui?: ReactNode; title: string; text: string }[] = [
  { when: "Day 1", photo: "kit-box", alt: "The dark green Aurea kit box beside one labelled tube", position: "42% 50%", title: "Welcome", text: "Ten minutes about you, and your kit." },
  { when: "Week 2", ui: Reading, title: "Your full picture", text: "Where you are, in plain words." },
  { when: "Week 3", photo: "floral", alt: "A woman with her eyes closed, her face in the sun", position: "50% 12%", ui: Plan, title: "Your plan", text: "The few changes that matter most." },
  { when: "Month 1 to 11", photo: "young-man", alt: "A young man resting in soft light", position: "50% 20%", ui: Chat, title: "Living it", text: "Someone to ask, whenever." },
  { when: "Month 6", photo: "consultation", alt: "A doctor talking with someone across a desk", position: "38% 30%", ui: HalfYear, title: "Check in", text: "Is it working? We look." },
  { when: "Month 12", photo: "mother-daughter", alt: "A mother and daughter holding each other on a beach", position: "50% 45%", ui: Review, title: "Your year in review", text: "See how far you've come." },
];

export function YearWithAurea() {
  return (
    <section aria-labelledby="year-h" className="mist">
      <div className="wrap sec">
        <div className="mid">
          <h2 id="year-h" className="d2">A year with Aurea</h2>
        </div>
        <ol className="tiles tiles-3 year">
          {YEAR.map((y) => (
            <li key={y.when} className="tile">
              <div className="tile-img tile-ui">
                {y.photo ? <Photo name={y.photo} alt={y.alt ?? ""} position={y.position} sizes="(max-width: 960px) 76vw, 33vw" /> : null}
                <span className="when">{y.when}</span>
                {y.ui ?? null}
              </div>
              <h3 className="h3">{y.title}</h3>
              <p className="body">{y.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

