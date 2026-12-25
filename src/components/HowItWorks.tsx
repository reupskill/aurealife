import type { ReactNode } from "react";
import { Photo } from "./Photo";

/* Four steps, each with a small picture of the app at work. The people and readings shown are made up. */

const About = (
  <div className="ui ui-card">
    <p className="ui-t">What matters most to you?</p>
    <ul className="ui-picks">
      <li className="on">More energy</li><li>Better sleep</li><li className="on">Family history</li><li className="on">Staying strong</li>
    </ul>
  </div>
);

const Reading = (
  <div className="ui ui-phone">
    <p className="ui-t">Your reading</p>
    <p className="ui-s">Reviewed by our clinical team</p>
    <ul>
      {[["Heart", "On track", 88], ["Blood sugar", "On track", 80], ["Vitamins", "Needs a hand", 38], ["Thyroid", "On track", 74], ["Liver", "On track", 91], ["Kidneys", "On track", 84]].map(([n, s, v]) => (
        <li key={n}>
          <span>{n}</span><i className={s === "On track" ? undefined : "watch"}>{s}</i>
          <b><u style={{ width: `${v}%` }} className={s === "On track" ? undefined : "watch"} /></b>
        </li>
      ))}
    </ul>
  </div>
);

const Plan = (
  <div className="ui ui-card">
    <p className="ui-t">This week, start here</p>
    <ul className="ui-do">
      <li><span>Walk after dinner</span><i>For steadier blood sugar</i></li>
      <li><span>Oily fish, twice</span><i>For your omega-3</i></li>
    </ul>
  </div>
);

const Progress = (
  <div className="ui ui-card">
    <div className="ui-row"><p className="ui-t">Vitamin D</p><i>Back on track</i></div>
    <svg viewBox="0 0 260 74" role="img" aria-label="A line rising from low on day 1 into the healthy range by month 12">
      <rect x="0" y="6" width="260" height="28" rx="6" fill="#dcefe9" />
      <path d="M10 64 C70 62 96 46 130 38 S210 22 248 18" fill="none" stroke="#0b5d55" strokeWidth="3" strokeLinecap="round" />
      <circle cx="10" cy="64" r="6" fill="#ffc247" stroke="#fff" strokeWidth="2" />
      <circle cx="248" cy="18" r="6" fill="#0b5d55" stroke="#fff" strokeWidth="2" />
    </svg>
    <div className="ui-row ui-s"><span>Day 1</span><span>Month 12</span></div>
  </div>
);

const STEPS: { photo?: string; alt?: string; position?: string; title: string; text: string; ui: ReactNode }[] = [
  { photo: "floral-side", alt: "A woman in a floral shirt looking into the light", position: "50% 10%", title: "Tell us about you", text: "Your life, your family history and what you want from the years ahead.", ui: About },
  { title: "See inside", text: "The markers that matter for you, read together and put into plain words.", ui: Reading },
  { photo: "cooking", alt: "A couple cooking together at home", position: "50% 30%", title: "Act early", text: "A few small changes that count, long before something becomes a problem.", ui: Plan },
  { photo: "mother-daughter", alt: "A mother and daughter together on a beach", position: "50% 100%", title: "Stay with it", text: "We follow your progress all year, and your plan moves with you.", ui: Progress },
];

export function HowItWorks() {
  return (
    <section id="how" className="wrap sec" aria-labelledby="how-h">
      <div className="mid">
        <h2 id="how-h" className="d2">From guessing to knowing</h2>
        <p className="lede">It starts with a conversation, and it carries on all year.</p>
      </div>
      <ol className="tiles">
        {STEPS.map((s) => (
          <li key={s.title} className="tile">
            <div className="tile-img tile-ui">
              {s.photo ? <Photo name={s.photo} alt={s.alt ?? ""} position={s.position} sizes="(max-width: 960px) 76vw, 25vw" /> : null}
              {s.ui}
            </div>
            <h3 className="h3">{s.title}</h3>
            <p className="body">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mid-link"><a className="link" href="/approach">See a year with Aurea</a></p>
    </section>
  );
}
