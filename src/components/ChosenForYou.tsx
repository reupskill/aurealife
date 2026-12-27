"use client";
/* How we choose what to measure: say what you want more of, and see which biomarkers light up.
   These are common starting points, not advice for any one person. */
import { useState } from "react";

const FIELD = ["ApoB", "Sodium", "Vitamin D", "Lp(a)", "Urea", "Ferritin", "Zinc", "HbA1c", "ALT", "TSH", "Platelets", "Insulin", "Omega-3", "AMH", "hs-CRP", "Calcium", "PSA", "Cystatin C", "B12", "Prolactin", "Magnesium", "eGFR", "Lead", "Cortisol", "Uric acid", "Folate", "GGT", "Grip strength", "SHBG", "Albumin"];
const GOALS: [string, string[]][] = [
  ["More energy", ["Ferritin", "B12", "Vitamin D", "TSH", "Folate", "HbA1c"]],
  ["A strong heart", ["ApoB", "Lp(a)", "hs-CRP", "HbA1c", "Insulin", "eGFR", "Omega-3"]],
  ["Better sleep", ["Cortisol", "Ferritin", "TSH", "Magnesium"]],
  ["Staying strong", ["Grip strength", "Vitamin D", "Albumin", "Cystatin C", "HbA1c", "Calcium"]],
];

export function ChosenForYou() {
  const [g, setG] = useState(0);
  const on = new Set(GOALS[g][1]);
  return (
    <section aria-labelledby="measure-h" className="pine chosen">
      <div className="wrap sec">
        <h2 id="measure-h" className="d2">What do you want more of?</h2>
        <div role="group" aria-label="Choose a goal" className="picks-row">
          {GOALS.map(([t], i) => <button key={t} type="button" aria-pressed={i === g} onClick={() => setG(i)}>{t}</button>)}
        </div>
        <ul aria-label={`Biomarkers we might start with for ${GOALS[g][0].toLowerCase()}`}>
          {FIELD.map((m) => <li key={m} className={on.has(m) ? "on" : undefined} aria-hidden={!on.has(m)}>{m}</li>)}
        </ul>
        <a href="/biomarkers" className="link">See everything we track</a>
      </div>
    </section>
  );
}
