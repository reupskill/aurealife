"use client";
/* Custom, not from the canvas: keep when regenerating. Our approach page: a year with Aurea, and how we choose what to measure. */

import { useState } from "react";

const serif = "var(--font-fraunces), Georgia, serif";

const YEAR = [
  { when: "Day 1", title: "Welcome", text: "You tell us about your life, your family history and what you want from the years ahead. It takes about ten minutes, and it shapes everything after.", you: "A short conversation, at your pace." },
  { when: "Week 2", title: "Your full picture", text: "Your markers, chosen for your age, sex and history from the 150+ we track, and read together. No pile of numbers: a clear story of where you are.", you: "Your results in the app, explained in plain words." },
  { when: "Week 3", title: "Your plan", text: "The few changes that matter most for you, in food, movement, sleep and stress. Small, specific and realistic.", you: "A personal plan, and someone to ask." },
  { when: "Month 1 to 11", title: "Living it", text: "Gentle nudges, answers whenever you have a question, and your watch data brought in so your plan keeps up with your life.", you: "Progress you can see, week by week." },
  { when: "Month 6", title: "Check in", text: "A mid-year review of your progress and your plan, with a fresh look at the fastest-changing markers where your membership includes it.", you: "Proof that your effort is paying off." },
  { when: "Month 12", title: "Your year in review", text: "Everything again, side by side with last year. What improved, what to focus on next, and a fresh plan for the year ahead.", you: "A clear before and after, and a new plan." },
];

export function YearWithAurea() {
  const [i, setI] = useState(0);
  const step = YEAR[i];
  return (
    <section aria-labelledby="year-h" style={{ background: "#0E1E22", color: "#F6F2EA" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 36 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 64px" }}>
          <div style={{ maxWidth: 620, display: "flex", flexDirection: "column", gap: 14 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#7FD8C8" }}>A YEAR WITH AUREA</span>
            <h2 id="year-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(30px, 3.4vw, 50px)", lineHeight: 1.05 }}>
              Not one appointment. <em style={{ color: "#7FD8C8" }}>A whole year of looking after you.</em>
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: 400, fontSize: 17, lineHeight: 1.6, color: "#C9D6D3" }}>Tap through the year to see what happens, and what you get, at each stage.</p>
        </div>

        <div role="tablist" aria-label="Stages of the year" style={{ position: "relative", display: "grid", gridTemplateColumns: `repeat(${YEAR.length}, minmax(0, 1fr))`, gap: 8 }}>
          <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 9, height: 2, background: "rgba(246,242,234,0.12)" }} />
          <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 9, height: 2, width: `${((i + 0.5) / YEAR.length) * 100}%`, background: "#7FD8C8", transition: "width .6s cubic-bezier(.2,.7,.2,1)" }} />
          {YEAR.map((y, k) => (
            <button
              key={y.when}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12, padding: 0, background: "none", border: 0, color: "inherit", fontFamily: "inherit", textAlign: "left", cursor: "pointer" }}
            >
              <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 999, background: k <= i ? "#7FD8C8" : "#0E1E22", border: "2px solid " + (k <= i ? "#7FD8C8" : "rgba(246,242,234,0.3)"), boxShadow: k === i ? "0 0 0 6px rgba(127,216,200,0.2)" : "none", transition: "all .3s" }} />
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: k === i ? "#7FD8C8" : "#8FA3A0" }}>{y.when.toUpperCase()}</span>
              <span className="yr-title" style={{ fontSize: 17, fontWeight: 600, color: k === i ? "#F6F2EA" : "#C9D6D3" }}>{y.title}</span>
            </button>
          ))}
        </div>

        <div key={step.title} className="mk-card" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <div style={{ flex: "2 1 420px", padding: 28, borderRadius: 22, background: "rgba(246,242,234,0.05)", border: "1px solid rgba(246,242,234,0.1)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", color: "#7FD8C8" }}>{step.when.toUpperCase()}</div>
            <h3 style={{ margin: "8px 0 10px", fontFamily: serif, fontSize: 28, lineHeight: 1.1 }}>{step.title}</h3>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#D6E2E0" }}>{step.text}</p>
          </div>
          <div style={{ flex: "1 1 260px", padding: 28, borderRadius: 22, background: "#7FD8C8", color: "#0E1E22", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em" }}>WHAT YOU GET</div>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 600, lineHeight: 1.35 }}>{step.you}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatWeMeasure() {
  const rules = [
    { n: "01", title: "The evidence is strong", text: "A marker earns its place only if solid research links it to how long, and how well, people live." },
    { n: "02", title: "You can do something about it", text: "If knowing a number wouldn't change what you do, we don't add it just to look thorough." },
    { n: "03", title: "It means something for you", text: "We choose what to look at based on your age, sex, family history and goals. Not a one-size-fits-all list." },
  ];
  const nots = ["Scores designed to scare you", "Tests with weak evidence", "Numbers without a next step", "Upsells you don't need"];
  return (
    <section aria-labelledby="measure-h" style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 32 }}>
      <div style={{ maxWidth: 680, display: "flex", flexDirection: "column", gap: 14 }}>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>HOW WE CHOOSE</span>
        <h2 id="measure-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(30px, 3.4vw, 50px)", lineHeight: 1.05 }}>
          Every marker has to <em style={{ color: "#0B5D55" }}>earn its place.</em>
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
        {rules.map((r) => (
          <div key={r.n} className="lift-card" style={{ padding: 26, borderRadius: 22, background: "#FFFFFF", border: "1px solid #E3DDD2", display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontFamily: serif, fontSize: 22, color: "#0B5D55" }}>{r.n}</span>
            <strong style={{ fontSize: 20, letterSpacing: "-0.01em" }}>{r.title}</strong>
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.55, color: "#4A5856" }}>{r.text}</p>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 20px", padding: "20px 24px", borderRadius: 20, background: "#FBF9F5", border: "1px solid #E3DDD2" }}>
        <strong style={{ fontSize: 15 }}>What you won&apos;t get from us:</strong>
        {nots.map((x) => (
          <span key={x} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, color: "#3E4C4A" }}>
            <span aria-hidden="true" style={{ color: "#B3261E", fontWeight: 700 }}>×</span>
            {x}
          </span>
        ))}
      </div>
    </section>
  );
}
