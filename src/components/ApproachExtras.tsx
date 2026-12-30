"use client";
/* A year with Aurea: one person's year, told in what they'd be thinking at each step.
   It follows the same story as the plan on the home page (tired, low iron). The readings are made up,
   and the line under the heading says how it could go, so it never promises a result. */

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { About, Trend } from "./AppPanels";
import { Photo } from "./Photo";

const Found = (
  <div className="ui">
    <p className="ui-t">Your results</p>
    <ul className="ui-do ui-find">
      {[["Heart", ""], ["Blood sugar", ""], ["Iron", "low"], ["Thyroid", ""]].map(([n, s]) => <li key={n}><span>{n}</span><i className={s ? "watch" : "ok"}>{s ? "Needs a hand" : "Looks good"}</i></li>)}
    </ul>
  </div>
);
const Start = (
  <div className="ui">
    <p className="ui-t">Your plan</p>
    <ul className="ui-do"><li><span>How you eat</span><i>More iron, from food you already cook</i></li><li><span>How you move</span><i>Twenty minutes, most days</i></li><li><span>How you rest</span><i>A way to switch off that fits your work</i></li></ul>
  </div>
);
const Ask = (
  <div className="ui ui-chat">
    <p className="me">Can I still have tea with my food?</p>
    <p>Have it an hour after. Tea makes it harder for your body to take in iron.</p>
  </div>
);
const Then = (
  <div className="ui">
    <p className="ui-t">Day 1, and today</p>
    <ul className="ui-do ui-then">
      <li><span>Iron</span><i>Low</i><i className="ok">On track</i></li>
      <li><span>Sleep</span><i>5 hours</i><i className="ok">7 hours</i></li>
      <li><span>Blood sugar</span><i>Good</i><i className="ok">Still good</i></li>
    </ul>
  </div>
);

const YEAR: { when: string; think: string; text: string; photo: string; alt: string; position: string; ui: ReactNode }[] = [
  { when: "Day 1", think: "I'm fine. Just tired.", text: "You tell us about your life, and we take one blood draw. That's your part done.", photo: "one-tube", alt: "One Aurea sample tube with a yellow cap", position: "50% 50%", ui: About },
  { when: "Week 2", think: "So that's why.", text: "Everything we found, in plain words. What's going well comes first.", photo: "man-window", alt: "A man by a window in soft light", position: "50% 34%", ui: Found },
  { when: "Week 3", think: "I can do this.", text: "Habits and a lifestyle that fit you. Not a list of things to give up.", photo: "home-cooking", alt: "A couple preparing food together", position: "50% 40%", ui: Start },
  { when: "Month 1", think: "Can I ask something?", text: "Any day, any question. The team looking after you knows your results, and answers.", photo: "away-call", alt: "Someone smiling at their phone", position: "42% 40%", ui: Ask },
  { when: "Month 6", think: "Is it working?", text: "We check your biomarkers again, next to your habits and lifestyle. If something isn't working, we change it.", photo: "consultation", alt: "A doctor talking with someone across a desk", position: "38% 30%", ui: <Trend name="Iron" end="Month 6" /> },
  { when: "Month 12", think: "Look how far I've come.", text: "Your whole year, side by side. Next year builds on it, and so does every year after.", photo: "friends-beach", alt: "Friends together on a beach", position: "50% 45%", ui: Then },
];

export function YearWithAurea() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = at === YEAR.length - 1;
  function keys(e: KeyboardEvent) {
    const to = e.key === "ArrowRight" ? at + 1 : e.key === "ArrowLeft" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? YEAR.length - 1 : -1;
    if (!YEAR[to]) return;
    e.preventDefault();
    setAt(to);
    tabs.current[to]?.focus();
  }
  return (
    <section aria-labelledby="year-h" className="mist">
      <div className="wrap sec">
        <div className="yr-head">
          <h2 id="year-h" className="d2">A year with Aurea</h2>
          <p className="lede">You start out tired. Here&apos;s how your year could go.</p>
        </div>
        <div className="yr-track" role="tablist" aria-label="Your year" onKeyDown={keys}>
          <span className="yr-line" aria-hidden="true"><b style={{ width: `${(at / (YEAR.length - 1)) * 100}%` }} /></span>
          {YEAR.map((y, i) => (
            <button key={y.when} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`yr-t${i}`} aria-controls={`yr-p${i}`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} className={i <= at ? "past" : undefined} onClick={() => setAt(i)}>{y.when}</button>
          ))}
        </div>
        <div className="yr-stage">
          {YEAR.map((y, i) => (
            <div key={y.when} role="tabpanel" id={`yr-p${i}`} aria-labelledby={`yr-t${i}`} className={i === at ? "yr-step on" : "yr-step"}>
              <div className="yr-photo"><Photo name={y.photo} alt={y.alt} position={y.position} sizes="(max-width: 860px) 100vw, 50vw" /></div>
              <div className="yr-say">
                <h3 className="d2">&ldquo;{y.think}&rdquo;</h3>
                <p className="lede">{y.text}</p>
                <div className="yr-ui">{y.ui}</div>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-line yr-next" onClick={() => setAt(last ? 0 : at + 1)}>{last ? "Back to day 1" : `Next: ${YEAR[at + 1].when.toLowerCase()}`}</button>
      </div>
    </section>
  );
}
