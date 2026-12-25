/* A year with Aurea, and how we choose what to measure. */

import type { ReactNode } from "react";
import { Chat, HalfYear, Plan, Reading, Review } from "./AppPanels";
import { Photo } from "./Photo";

const YEAR: { when: string; photo?: string; alt?: string; position?: string; ui?: ReactNode; title: string; text: string }[] = [
  { when: "Day 1", photo: "kit-box", alt: "The dark green Aurea kit box beside one labelled tube", position: "42% 50%", title: "Welcome", text: "You tell us about your life, your family history and what you want from the years ahead. It takes about ten minutes, and it shapes everything after." },
  { when: "Week 2", ui: Reading, title: "Your full picture", text: "Your markers, chosen from the 150+ we track and read together. A clear story of where you are, in plain words." },
  { when: "Week 3", photo: "floral", alt: "A woman with her eyes closed, her face in the sun", position: "50% 12%", ui: Plan, title: "Your plan", text: "The few changes that matter most for you, in food, movement, sleep and stress. Small, specific and realistic." },
  { when: "Month 1 to 11", photo: "young-man", alt: "A young man resting in soft light", position: "50% 20%", ui: Chat, title: "Living it", text: "Gentle nudges, answers whenever you have a question, and your watch data brought in so the plan keeps up with your life." },
  { when: "Month 6", photo: "consultation", alt: "A doctor talking with someone across a desk", position: "38% 30%", ui: HalfYear, title: "Check in", text: "A mid-year review of your progress, with a fresh look at the fastest-changing markers where your membership includes it." },
  { when: "Month 12", photo: "mother-daughter", alt: "A mother and daughter holding each other on a beach", position: "50% 45%", ui: Review, title: "Your year in review", text: "Everything again, side by side with last year. What improved, what to focus on next, and a new plan for the year ahead." },
];

export function YearWithAurea() {
  return (
    <section aria-labelledby="year-h" className="mist">
      <div className="wrap sec">
        <div className="mid">
          <h2 id="year-h" className="d2">A year with Aurea</h2>
          <p className="lede">Most check-ups end when you leave the room. This is what happens after you join us.</p>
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

const FIELD = ["ApoB", "Sodium", "Vitamin D", "Lp(a)", "Urea", "Ferritin", "Zinc", "HbA1c", "ALT", "TSH", "Platelets", "Insulin", "Omega-3", "AMH", "hs-CRP", "Calcium", "PSA", "Cystatin C", "B12", "Prolactin", "Magnesium", "eGFR", "Lead", "Cortisol", "Uric acid", "Folate", "GGT", "Grip strength", "SHBG", "Albumin"];
const CHOSEN = new Set(["ApoB", "Vitamin D", "Lp(a)", "Ferritin", "HbA1c", "TSH", "Insulin", "hs-CRP", "B12", "Magnesium", "eGFR", "Cortisol"]);

export function WhatWeMeasure() {
  return (
    <section aria-labelledby="measure-h" className="wrap sec split split-even">
      <div className="stack" style={{ gap: 32 }}>
        <h2 id="measure-h" className="d2">Every marker has to earn its place</h2>
        <ul className="rows">
          <li><h3 className="h3">The evidence is strong</h3><p className="body">Solid research links it to how long, and how well, people live.</p></li>
          <li><h3 className="h3">You can act on it</h3><p className="body">If knowing a number wouldn&apos;t change what you do, we leave it out.</p></li>
          <li><h3 className="h3">It matters for you</h3><p className="body">We choose by your age, sex, family history and goals.</p></li>
        </ul>
        <a href="/biomarkers" className="link">See everything we track</a>
      </div>
      <div className="picks">
        <p className="ui-row"><strong>Chosen for you</strong><span>and why the rest can wait</span></p>
        <ul aria-label="A field of markers, with some chosen">
          {FIELD.map((m) => <li key={m} className={CHOSEN.has(m) ? "on" : undefined}>{m}</li>)}
        </ul>
      </div>
    </section>
  );
}
