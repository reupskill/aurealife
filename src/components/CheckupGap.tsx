"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
/* Custom, not from the canvas: keep when regenerating. Your biology page: annual check-up vs Aurea. */

import { useState } from "react";
import { BIOMARKERS } from "@/lib/biomarkers";
import { site } from "@/lib/site";

const serif = "var(--font-fraunces), Georgia, serif";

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
    <section aria-labelledby="gap-h" style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 36 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 64px" }}>
        <div style={{ maxWidth: 640, display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>YOUR CHECK-UP VS AUREA</span>
          <h2 id="gap-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05 }}>
            Your yearly check-up sees a little. <em style={{ color: "#0B5D55" }}>We see the rest.</em>
          </h2>
        </div>
        <p style={{ margin: 0, maxWidth: 420, fontSize: 17, lineHeight: 1.6, color: "#4A5856" }}>
          A check-up looks at a handful of numbers, each one on its own, against an average. We look at all of you, together, and over time.
        </p>
      </div>

      {/* The headline gap */}
      <div style={{ display: "grid", gap: 14, background: "#FFFFFF", border: "1px solid #E3DDD2", borderRadius: 24, padding: "28px clamp(20px, 3vw, 36px)" }}>
        {[
          { label: "A typical check-up", n: checkupTotal, pct: (checkupTotal / all.length) * 100, color: "#C9C1B4", text: "#3E4C4A" },
          { label: "Aurea", n: all.length, pct: 100, color: "#0B5D55", text: "#0E1E22" },
        ].map((r) => (
          <div key={r.label} style={{ display: "grid", gridTemplateColumns: "minmax(120px, 180px) 1fr", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: r.text }}>{r.label}</span>
            <div style={{ position: "relative", height: 36, borderRadius: 999, background: "#F3EFE7", overflow: "hidden" }}>
              <div className="gap-bar" style={{ width: `${r.pct}%`, height: "100%", borderRadius: 999, background: r.color, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 14, minWidth: 64 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: r.color === "#0B5D55" ? "#F6F2EA" : "#0E1E22" }}>{r.label === "Aurea" ? site.markerCount : r.n}</span>
              </div>
            </div>
          </div>
        ))}
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6B7674" }}>Markers each one can draw on. Yours are chosen for your age, sex, history and membership. A typical check-up varies by clinic and country; this is a common routine panel.</p>
      </div>

      {/* Area explorer */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="tablist" aria-label="Areas of the body">
        {GROUPS.map((x, i) => (
          <button
            key={x.label}
            type="button"
            role="tab"
            aria-selected={i === g}
            onClick={() => setG(i)}
            style={{ minHeight: 40, padding: "0 16px", borderRadius: 999, border: i === g ? "1px solid #0E1E22" : "1px solid #DDD6CA", background: i === g ? "#0E1E22" : "transparent", color: i === g ? "#F6F2EA" : "#3E4C4A", fontSize: 14, fontWeight: 600, fontFamily: "inherit", cursor: "pointer" }}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div key={group.label} className="mk-card" style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <div style={{ flex: "1 1 280px", maxWidth: 380, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1, padding: "18px 20px", borderRadius: 18, background: "#FFFFFF", border: "1px solid #E3DDD2" }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", color: "#6B7674" }}>CHECK-UP</div>
              <div style={{ fontFamily: serif, fontSize: 40, lineHeight: 1.1, color: "#6B7674" }}>{seen}</div>
            </div>
            <div style={{ flex: 1, padding: "18px 20px", borderRadius: 18, background: "#0E1E22", color: "#F6F2EA" }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", color: "#7FD8C8" }}>AUREA</div>
              <div style={{ fontFamily: serif, fontSize: 40, lineHeight: 1.1 }}>{markers.length}</div>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#3E4C4A" }}>{group.note}</p>
          <a href="/biomarkers" style={{ fontSize: 15, fontWeight: 600, textDecoration: "none" }}>See what each one means →</a>
        </div>
        <ul style={{ flex: "2 1 420px", listStyle: "none", margin: 0, padding: 20, borderRadius: 20, background: "#FFFFFF", border: "1px solid #E3DDD2", display: "flex", flexWrap: "wrap", gap: 8, alignContent: "flex-start" }}>
          {markers.map((b) => {
            const inCheckup = CHECKUP.has(b.name);
            return (
              <li key={b.name} style={{ padding: "7px 12px", borderRadius: 999, fontSize: 14, fontWeight: 500, background: inCheckup ? "#F3EFE7" : "#E3F1EC", color: inCheckup ? "#6B7674" : "#0B5D55", border: inCheckup ? "1px solid #E3DDD2" : "1px solid #BFE3D8" }}>
                {b.name}
              </li>
            );
          })}
          <li style={{ width: "100%", display: "flex", flexWrap: "wrap", gap: 16, marginTop: 8, fontSize: 13, color: "#6B7674" }}>
            <span><span aria-hidden="true" style={{ display: "inline-block", width: 10, height: 10, borderRadius: 999, background: "#C9C1B4", marginRight: 6 }} />Usually in a check-up</span>
            <span><span aria-hidden="true" style={{ display: "inline-block", width: 10, height: 10, borderRadius: 999, background: "#0B5D55", marginRight: 6 }} />Only with Aurea</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

/** Same result, two different stories: why markers must be read together. */
export function TwoStories() {
  const people = [
    { name: "Person A", tone: "light", verdict: "Low risk. Keep doing what you're doing.", rows: [["Cholesterol", "Normal", "ok"], ["ApoB", "Low", "ok"], ["Lp(a)", "Low", "ok"], ["hs-CRP", "Low", "ok"], ["Fasting insulin", "Healthy", "ok"]] },
    { name: "Person B", tone: "dark", verdict: "Risk quietly building. Time to act, while it's easy.", rows: [["Cholesterol", "Normal", "ok"], ["ApoB", "High", "watch"], ["Lp(a)", "High", "watch"], ["hs-CRP", "Raised", "watch"], ["Fasting insulin", "Rising", "watch"]] },
  ] as const;
  return (
    <section aria-labelledby="two-h" style={{ background: "#FBF9F5", borderTop: "1px solid #E3DDD2", borderBottom: "1px solid #E3DDD2" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 40px", display: "flex", flexWrap: "wrap", gap: "36px 64px", alignItems: "center" }}>
        <div style={{ flex: "1 1 320px", maxWidth: 440, display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>WHY TOGETHER MATTERS</span>
          <h2 id="two-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(30px, 3.2vw, 46px)", lineHeight: 1.05 }}>
            Same cholesterol. <em style={{ color: "#0B5D55" }}>Two very different futures.</em>
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#4A5856" }}>
            Both of these people would walk out of a check-up told they&apos;re fine. Read their markers together and one of them has years of warning to act on.
          </p>
        </div>
        <div style={{ flex: "1 1 520px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {people.map((p) => {
            const dark = p.tone === "dark";
            return (
              <div key={p.name} style={{ padding: 24, borderRadius: 22, background: dark ? "#0E1E22" : "#FFFFFF", color: dark ? "#F6F2EA" : "#0E1E22", border: dark ? "none" : "1px solid #E3DDD2", display: "flex", flexDirection: "column", gap: 14 }}>
                <strong style={{ fontSize: 18 }}>{p.name}</strong>
                <dl style={{ margin: 0, display: "grid", gap: 8 }}>
                  {p.rows.map(([k, v, s], i) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 12, paddingBottom: 8, borderBottom: dark ? "1px solid rgba(246,242,234,0.12)" : "1px solid #ECE7DE", fontSize: 15 }}>
                      <dt style={{ color: dark ? "#C9D6D3" : "#4A5856" }}>{k}{i === 0 ? " (check-up)" : ""}</dt>
                      <dd style={{ margin: 0, fontWeight: 600, color: s === "ok" ? (dark ? "#7FD8C8" : "#18704A") : "#F0B45C" }}>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: dark ? "#E4EEEC" : "#3E4C4A" }}>{p.verdict}</p>
              </div>
            );
          })}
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
    <section aria-labelledby="miss-h" style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 32 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 64px" }}>
        <div style={{ maxWidth: 620, display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>RARELY CHECKED, QUIETLY IMPORTANT</span>
          <h2 id="miss-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(30px, 3.2vw, 46px)", lineHeight: 1.05 }}>
            The markers most people <em style={{ color: "#0B5D55" }}>have never had looked at.</em>
          </h2>
        </div>
        <p style={{ margin: 0, maxWidth: 400, fontSize: 17, lineHeight: 1.6, color: "#4A5856" }}>Some of the most useful signals in your body aren&apos;t part of a routine check-up. We track them, and look at the ones that matter for you.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {items.map(([n, t]) => (
          <div key={n} className="lift-card" style={{ padding: 22, borderRadius: 20, background: "#FFFFFF", border: "1px solid #E3DDD2", display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ alignSelf: "flex-start", padding: "4px 10px", borderRadius: 999, background: "#F7EBD3", color: "#8A5200", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em" }}>OFTEN MISSED</span>
            <strong style={{ fontSize: 19, letterSpacing: "-0.01em" }}>{n}</strong>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#4A5856" }}>{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
