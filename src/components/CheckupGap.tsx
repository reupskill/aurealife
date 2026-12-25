"use client";
 
/* Your biology page: annual check-up vs Aurea. */

import { useState } from "react";
import { BIOMARKERS } from "@/lib/biomarkers";
import { site } from "@/lib/site";
import { Photo } from "./Photo";

// What a typical routine check-up usually covers. Kept deliberately generic.
const CHECKUP = new Set([
  "Total cholesterol", "LDL cholesterol", "HDL cholesterol", "Triglycerides", "Fasting glucose",
  "Creatinine", "eGFR", "Urea", "Sodium", "Potassium", "ALT", "AST", "ALP", "Bilirubin (total and direct)",
  "Albumin", "Haemoglobin", "Haematocrit", "Red blood cell count", "White blood cell count", "Platelets", "TSH",
  "Blood pressure", "Body mass index",
]);
// Names that describe a method or specimen rather than a marker: left off this page.
const HIDE = new Set(["Urinalysis", "24-hour urine sodium and potassium", "Stool parasites", "Faecal immunochemical test", "Blood film", "Whole-genome sequencing"]);

const GROUPS: { label: string; areas: string[]; note: string }[] = [
  { label: "Heart", areas: ["Heart & circulation"], note: "A check-up stops at cholesterol. The particles that actually build up in arteries, and the inherited risk most people never hear about, go unchecked." },
  { label: "Blood sugar", areas: ["Metabolism & blood sugar"], note: "Glucose is the last number to change. Insulin starts rising years earlier, and that's where the story really begins." },
  { label: "Kidneys", areas: ["Kidneys"], note: "Kidneys can lose a lot of function before the usual numbers move. Earlier signals show strain while it can still be reversed." },
  { label: "Liver", areas: ["Liver & digestion"], note: "Fatty liver is common and silent. Reading every liver signal together shows it early." },
  { label: "Nutrients", areas: ["Nutrients & minerals"], note: "Usually not checked at all, yet low iron stores, vitamin D or B12 quietly drain energy, mood and bone strength." },
  { label: "Thyroid", areas: ["Thyroid"], note: "A single thyroid number can look fine while antibodies are slowly building. We look at the full picture." },
  { label: "Hormones", areas: ["Stress & hormones", "Men's health", "Women's health"], note: "Stress and sex hormones shape sleep, mood, muscle and drive. A routine check-up rarely looks at any of them." },
  { label: "Genes & more", areas: ["Genes & DNA", "Environmental exposure", "Muscle, joints & autoimmunity", "Early cancer signals", "Infection screening"], note: "What you were born with, and what you've been exposed to, explains a lot. It's almost never part of a check-up." },
  { label: "Body", areas: ["Body & strength"], note: "Weight alone says very little. Strength, fitness and where your body stores fat tell you much more about how well you'll age." },
];

const all = BIOMARKERS.filter((b) => !HIDE.has(b.name));
const checkupTotal = all.filter((b) => CHECKUP.has(b.name)).length;

export function CheckupGap() {
  const [g, setG] = useState(0);
  const group = GROUPS[g];
  const markers = all.filter((b) => group.areas.includes(b.area));
  const seen = markers.filter((b) => CHECKUP.has(b.name)).length;

  return (
    <section aria-labelledby="gap-h" className="wrap sec">
      <div className="mid">
        <h2 id="gap-h" className="d2">Your yearly check-up sees a little. We see the rest.</h2>
        <p className="lede">A check-up looks at a handful of numbers, each one on its own. We look at all of you, together, and over time.</p>
      </div>
      <div className="fields">
        {[{ label: "A typical check-up", n: String(checkupTotal), on: checkupTotal, cls: "bn-mist" }, { label: "Aurea", n: site.markerCount, on: 150, cls: "bn-pine" }].map((f) => (
          <div key={f.label} className={f.cls}>
            <p className="ui-row"><span className="d3">{f.label}</span><span className="d3">{f.n} markers</span></p>
            <div className="dots" aria-hidden="true">{Array.from({ length: 150 }, (_, i) => <i key={i} className={(i * 67) % 150 < f.on ? "on" : undefined} />)}</div>
          </div>
        ))}
      </div>
      <p className="fine" style={{ margin: "14px auto 0", textAlign: "center", maxWidth: 720 }}>Markers each one can draw on. Yours are chosen for your age, sex, history and membership. A typical check-up varies by clinic and country; this is a common routine panel.</p>

      <div className="explore">
        <div role="tablist" aria-label="Areas of the body" aria-orientation="vertical">
          {GROUPS.map((x, i) => (
            <button key={x.label} id={`gap-t${i}`} type="button" role="tab" aria-selected={i === g} aria-controls="gap-panel" onClick={() => setG(i)}>{x.label}</button>
          ))}
        </div>
        <div id="gap-panel" role="tabpanel" aria-labelledby={`gap-t${g}`}>
          <p className="d3">{markers.length} markers with Aurea. {seen === 0 ? "None" : seen} in a check-up.</p>
          <p className="body">{group.note}</p>
          <ul className="chips">
            {markers.map((b) => <li key={b.name} className={CHECKUP.has(b.name) ? undefined : "on"}>{b.name}</li>)}
          </ul>
          <p className="fine explore-key"><i /> In a typical check-up <i className="on" /> Added by Aurea</p>
          <a href="/biomarkers" className="link">See what each one means</a>
        </div>
      </div>
    </section>
  );
}

/** Same result, two different stories: why markers must be read together. */
export function TwoStories() {
  const people = [
    { name: "Person A", cls: "bn-mint", verdict: "Low risk. Keep doing what you're doing.", rows: [["Cholesterol", "Normal", 30], ["ApoB", "Low", 22], ["Lp(a)", "Low", 14], ["hs-CRP", "Low", 18], ["Fasting insulin", "Healthy", 28]] },
    { name: "Person B", cls: "bn-gold", verdict: "Risk quietly building. Time to act, while it's easy.", rows: [["Cholesterol", "Normal", 30], ["ApoB", "High", 82], ["Lp(a)", "High", 90], ["hs-CRP", "Raised", 72], ["Fasting insulin", "Rising", 66]] },
  ] as const;
  return (
    <section aria-labelledby="two-h" className="mist">
      <div className="wrap sec">
        <div className="mid">
          <h2 id="two-h" className="d2">Same cholesterol. Two very different futures.</h2>
          <p className="lede">Both of these people would walk out of a check-up told they&apos;re fine. Read their markers together, and one of them has years of warning to act on.</p>
        </div>
        <div className="people">
          {people.map((p) => (
            <div key={p.name} className={p.cls}>
              <div className="sheet">
                <h3 className="h3">{p.name}</h3>
                <dl>
                  {p.rows.map(([k, v, at]) => (
                    <div key={k} className={at > 50 ? "watch" : undefined}><dt>{k}</dt><dd>{v}</dd><span aria-hidden="true"><i style={{ left: `${at}%` }} /></span></div>
                  ))}
                </dl>
              </div>
              <p className="d3">{p.verdict}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Markers most check-ups leave out, and why they matter. */
export function OftenMissed() {
  const items = [
    ["ApoB", "Counts every particle that can clog an artery. A better guide to heart risk than cholesterol alone."],
    ["Lp(a)", "An inherited heart risk carried by about 1 in 5 people. You only need to know it once, but you do need to know it."],
    ["Fasting insulin", "Starts rising up to a decade before blood sugar does. The earliest warning for diabetes."],
    ["hs-CRP", "Picks up quiet inflammation that drives heart disease and ageing, long before you feel unwell."],
    ["Cystatin C & uACR", "Show kidney strain early, while it can still be turned around."],
    ["Vitamin D & ferritin", "Low levels drain energy, mood, immunity and bone strength, and they're easy to fix."],
    ["Omega-3 index", "How much of the fats your heart and brain rely on you actually have."],
    ["Anti-TPO", "Spots the immune system turning on the thyroid, years before it slows down."],
  ];
  return (
    <section aria-labelledby="miss-h" className="over-photo">
      <Photo name="skin" alt="" />
      <div className="wrap sec">
        <div className="head">
          <h2 id="miss-h" className="d2">The markers most people have never had looked at</h2>
          <p className="lede">Some of the most useful signals in your body aren&apos;t part of a routine check-up. We track them, and look at the ones that matter for you.</p>
        </div>
        <ul className="cols cols-4">
          {items.map(([n, t]) => <li key={n}><h3 className="d3">{n}</h3><p className="body">{t}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
