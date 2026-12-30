"use client";
/* What more healthy years are for. People pick what they'd do with them, and see the biomarkers that help them
   get there. Years first, biomarkers second: energy or sleep on their own are not what we're selling.
   These are common starting points, not advice for any one person. */
import { useState } from "react";
import { Photo } from "./Photo";

const FIELD = ["ApoB", "Sodium", "Vitamin D", "Lp(a)", "Urea", "Ferritin", "Zinc", "HbA1c", "ALT", "TSH", "Platelets", "Insulin", "Omega-3", "hs-CRP", "Calcium", "Cystatin C", "B12", "Magnesium", "eGFR", "Cortisol", "Uric acid", "Folate", "GGT", "Grip strength", "Albumin"];
const YEARS: { pick: string; say: string; photo: string; alt: string; at: string; on: string[] }[] = [
  { pick: "Watch my children grow", say: "The school runs, the graduations, the weddings. You want to be there, and to feel well enough to enjoy it.", photo: "group-hug", alt: "A family hugging and laughing", at: "50% 60%", on: ["ApoB", "Lp(a)", "HbA1c", "eGFR", "ALT", "hs-CRP", "Insulin"] },
  { pick: "Build what I dream about", say: "The business, the house, the big idea. It takes years, and it needs you well for all of them.", photo: "video-call", alt: "Someone smiling during a video call", at: "50% 30%", on: ["Ferritin", "B12", "TSH", "Cortisol", "HbA1c", "Vitamin D", "Folate"] },
  { pick: "See more of the world", say: "New places at 30, and still new places at 70, on your own two feet.", photo: "swimmers", alt: "People swimming together in the sea", at: "50% 40%", on: ["Grip strength", "Vitamin D", "Calcium", "Albumin", "Cystatin C", "Omega-3", "ApoB"] },
  { pick: "Grow old with my person", say: "The jokes, the quiet mornings, the dancing at every party. Many more of them, with both of you well.", photo: "sofa", alt: "A couple laughing together on a sofa", at: "50% 40%", on: ["ApoB", "hs-CRP", "Uric acid", "Magnesium", "GGT", "Insulin", "Omega-3"] },
];

export function ChosenForYou() {
  const [g, setG] = useState(0);
  const y = YEARS[g];
  const on = new Set(y.on);
  return (
    <section aria-labelledby="measure-h" className="pine chosen">
      <div className="wrap sec">
        <div className="chosen-photo"><Photo key={y.photo} name={y.photo} alt={y.alt} position={y.at} sizes="(max-width: 860px) 100vw, 45vw" /></div>
        <div className="chosen-side">
          <h2 id="measure-h" className="d2">What would you do with more healthy years?</h2>
          <div role="group" aria-label="Choose one" className="picks-row">
            {YEARS.map((x, i) => <button key={x.pick} type="button" aria-pressed={i === g} onClick={() => setG(i)}>{x.pick}</button>)}
          </div>
          <p className="lede" aria-live="polite">{y.say}</p>
          <div className="chosen-marks">
            <p>Some of what we&apos;d keep an eye on, so you can</p>
            <ul>{FIELD.map((m) => <li key={m} className={on.has(m) ? "on" : undefined} aria-hidden={!on.has(m)}>{m}</li>)}</ul>
            <a href="/biomarkers" className="link">See everything we track</a>
          </div>
        </div>
      </div>
    </section>
  );
}
