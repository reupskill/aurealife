"use client";
 
/* Your biology page: annual check-up vs Aurea. */

import { useState } from "react";
import { BIOMARKERS } from "@/lib/biomarkers";
import { site } from "@/lib/site";

// What a typical routine check-up usually covers. Kept deliberately generic.
const CHECKUP = new Set([
  "Total cholesterol", "LDL cholesterol", "HDL cholesterol", "Triglycerides", "Fasting glucose",
  "Creatinine", "eGFR", "Urea", "Sodium", "Potassium", "ALT", "AST", "ALP", "Bilirubin (total and direct)",
  "Albumin", "Haemoglobin", "Haematocrit", "Red blood cell count", "White blood cell count", "Platelets", "TSH",
  "Blood pressure", "Body mass index",
]);
// Names that describe a method or specimen rather than a marker: left off this page.
const HIDE = new Set(["Urinalysis", "24-hour urine sodium and potassium", "Stool parasites", "Faecal immunochemical test", "Blood film", "Whole-genome sequencing"]);

const all = BIOMARKERS.filter((b) => !HIDE.has(b.name));
const checkupTotal = all.filter((b) => CHECKUP.has(b.name)).length;

export function CheckupGap() {
  return (
    <section aria-labelledby="gap-h" className="wrap sec">
      <div className="head">
        <h2 id="gap-h" className="d2">What a check-up sees, and what we see</h2>
      </div>
      <div className="fields">
        {[{ label: "A typical check-up", n: String(checkupTotal), on: checkupTotal, cls: "bn-mist" }, { label: "Aurea", n: site.markerCount, on: 150, cls: "bn-pine" }].map((f) => (
          <div key={f.label} className={f.cls}>
            <p className="ui-row"><span className="d3">{f.label}</span><span className="d3">{f.n} biomarkers</span></p>
            <div className="dots" aria-hidden="true">{Array.from({ length: 150 }, (_, i) => <i key={i} className={(i * 67) % 150 < f.on ? "on" : undefined} />)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Same result, two different stories: turn on the rest and the two people stop looking alike. */
export function TwoStories() {
  const [all, setAll] = useState(true);
  const people = [
    { cls: "bn-mint", verdict: "Keep doing what you're doing.", rows: [["ApoB", 22], ["Lp(a)", 14], ["hs-CRP", 18], ["Insulin", 28]] },
    { cls: "bn-gold", verdict: "Time to act, while it's easy.", rows: [["ApoB", 82], ["Lp(a)", 90], ["hs-CRP", 72], ["Insulin", 66]] },
  ] as const;
  return (
    <section aria-labelledby="two-h" className="mist">
      <div className="wrap sec">
        <div className="head">
          <h2 id="two-h" className="d2">Same cholesterol. Two very different futures.</h2>
          <div role="group" aria-label="Choose what to look at" className="picks-row head-side">
            <button type="button" aria-pressed={!all} onClick={() => setAll(false)}>A check-up</button>
            <button type="button" aria-pressed={all} onClick={() => setAll(true)}>With Aurea</button>
          </div>
        </div>
        <div className="people" aria-live="polite">
          {people.map((p, n) => (
            <div key={p.cls} className={all ? p.cls : "bn-plain"}>
              <p className="d3">{all ? p.verdict : "“You're fine.”"}</p>
              <dl aria-label={n ? "The second person" : "The first person"}>
                {([["Cholesterol", 30], ...p.rows] as [string, number][]).map(([k, at], i) => {
                  const show = all || i === 0;
                  return <div key={k} className={show ? (at > 50 ? "watch" : undefined) : "off"}><dt>{k}</dt><dd className="sr-only">{show ? (at > 50 ? "High" : "Normal") : "Not checked"}</dd><span aria-hidden="true">{show ? <i style={{ left: `${at}%` }} /> : null}</span></div>;
                })}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Biomarkers most check-ups leave out, each behind the question it helps answer. */
export function OftenMissed() {
  const items = [
    ["Is my cholesterol the whole story?", "ApoB", "bn-gold"],
    ["Did I inherit a heart risk?", "Lp(a)", "bn-pine"],
    ["Is my blood sugar drifting?", "Fasting insulin", "bn-mint"],
    ["Is there quiet inflammation?", "hs-CRP", "bn-mist"],
    ["Are my kidneys under strain?", "Cystatin C and uACR", "bn-mint"],
    ["Why am I so tired?", "Ferritin and vitamin D", "bn-mist"],
    ["Do I eat enough good fats?", "Omega-3 index", "bn-gold"],
    ["Is something bothering my thyroid?", "Anti-TPO", "bn-pine"],
  ];
  return (
    <section aria-labelledby="miss-h" className="wrap sec">
      <div className="head">
        <h2 id="miss-h" className="d2">Things worth asking your body</h2>
      </div>
      <div className="asks">
        <ul>
          {items.map(([q, n, cls]) => <li key={n} className={cls}><h3 className="d3">{q}</h3><p className="body">{n}</p></li>)}
        </ul>
      </div>
      <p className="mid-link"><a href="/biomarkers" className="link">See every biomarker, and why it matters</a></p>
    </section>
  );
}
