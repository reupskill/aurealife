"use client";
/* A year with Aurea, and how we choose what to measure. */

import { useState } from "react";
import { Photo } from "./Photo";

const YEAR = [
  { when: "Day 1", photo: "floral-side", title: "Welcome", text: "You tell us about your life, your family history and what you want from the years ahead. It takes about ten minutes, and it shapes everything after.", you: "A short conversation, at your pace." },
  { when: "Week 2", photo: "young-man", title: "Your full picture", text: "Your markers, chosen for your age, sex and history from the 150+ we track, and read together. A clear story of where you are.", you: "Your results in the app, explained in plain words." },
  { when: "Week 3", photo: "breakfast", title: "Your plan", text: "The few changes that matter most for you, in food, movement, sleep and stress. Small, specific and realistic.", you: "A personal plan, and someone to ask." },
  { when: "Month 1 to 11", photo: "cooking", title: "Living it", text: "Gentle nudges, answers whenever you have a question, and your watch data brought in so your plan keeps up with your life.", you: "Progress you can see, week by week." },
  { when: "Month 6", photo: "consultation", title: "Check in", text: "A mid-year review of your progress and your plan, with a fresh look at the fastest-changing markers where your membership includes it.", you: "Proof that your effort is paying off." },
  { when: "Month 12", photo: "older-couple", title: "Your year in review", text: "Everything again, side by side with last year. What improved, what to focus on next, and a fresh plan for the year ahead.", you: "A clear before and after, and a new plan." },
];

export function YearWithAurea() {
  const [i, setI] = useState(0);
  const step = YEAR[i];
  return (
    <section aria-labelledby="year-h" className="pine">
      <div className="wrap sec">
        <div className="head"><h2 id="year-h" className="d2">A year with Aurea</h2></div>
        <div role="tablist" aria-label="Stages of the year" className="tabs">
          {YEAR.map((y, k) => (
            <button key={y.when} id={`yr-t${k}`} type="button" role="tab" aria-selected={k === i} aria-controls="yr-panel" onClick={() => setI(k)}>{y.when}</button>
          ))}
        </div>
        <div id="yr-panel" role="tabpanel" aria-labelledby={`yr-t${i}`} className="split split-even" style={{ marginTop: 40 }}>
          <div className="wide"><Photo key={step.photo} name={step.photo} alt="" sizes="(max-width: 860px) 100vw, 50vw" /></div>
          <div className="stack">
            <h3 className="d2">{step.title}</h3>
            <p className="lede">{step.text}</p>
            <p className="h3" style={{ paddingTop: 20, borderTop: "1px solid rgba(255,255,255,.25)", width: "100%" }}>You get: {step.you.charAt(0).toLowerCase() + step.you.slice(1)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatWeMeasure() {
  return (
    <section aria-labelledby="measure-h" className="mist">
      <div className="wrap sec">
        <div className="head"><h2 id="measure-h" className="d2">Every marker has to earn its place</h2></div>
        <ul className="cols">
          <li><h3 className="h3">The evidence is strong</h3><p className="body">A marker earns its place only if solid research links it to how long, and how well, people live.</p></li>
          <li><h3 className="h3">You can do something about it</h3><p className="body">If knowing a number wouldn&apos;t change what you do, we don&apos;t add it just to look thorough.</p></li>
          <li><h3 className="h3">It means something for you</h3><p className="body">We choose what to look at based on your age, sex, family history and goals.</p></li>
        </ul>
        <p className="lede" style={{ marginTop: 48, maxWidth: 760 }}>You won&apos;t get scores designed to scare you, checks with weak evidence, numbers without a next step, or extras you don&apos;t need.</p>
      </div>
    </section>
  );
}
