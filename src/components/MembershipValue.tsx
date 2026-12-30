"use client";
/* The price of a year, and everything a year of membership includes. */

import { useState, type ReactNode } from "react";
import { Chat, Plan, Reading } from "./AppPanels";
import { Photo } from "./Photo";
import { Scene } from "./Scene";
import { CurrencyPicker } from "./CurrencyPicker";
import { formatPrice, PRICE_NUM, usePricing, VISIT_NUM } from "@/lib/canvas";

type Pricing = ReturnType<typeof usePricing>;

const EXPERTS = ["Doctor", "Heart", "Kidneys", "Hormones"];
const VISITS = 3;

/** A year of separate visits as a wall of tickets, beside one yearly price. The visit price is one private
 *  consultation (see VISIT_NUM). Keep the source line with it. */
function Bills({ pricing: { price, perDay, visit, code } }: { pricing: Pricing }) {
  return (
    <div className="bills">
      <div className="bill">
        <ul aria-label={`Four specialists, three visits each, at about ${visit} a visit`}>
          {EXPERTS.flatMap((e) => Array.from({ length: VISITS }, (_, i) => <li key={e + i}><span>{e}</span><strong>{visit}</strong></li>))}
        </ul>
        <p className="bill-sum"><strong>{formatPrice(code, VISIT_NUM[code] * VISITS * EXPERTS.length)}</strong><span>12 visits. Tests are extra.</span></p>
      </div>
      <div className="bill bill-us">
        <Photo name="hug" alt="A daughter hugging her smiling mother" sizes="(max-width: 860px) 100vw, 50vw" position="50% 20%" />
        <p className="bill-sum"><strong>{price}</strong><span>Your doctors and specialists, your reading and your plan, all year. About {perDay} a day.</span></p>
      </div>
    </div>
  );
}

/** What a year costs, beside what the same care costs one visit at a time. */
export function YearBand({ pricing, more = false }: { pricing: Pricing; more?: boolean }) {
  return (
    <section id="value" className="mist" aria-labelledby="value-h">
      <div className="wrap sec">
        <div className="head">
          <h2 id="value-h" className="d2">A whole team of specialists, for about what you&apos;d pay just to visit them</h2>
          <div className="head-side">
            <CurrencyPicker currencies={pricing.currencies} />
            {more ? <a href="/membership" className="link">See everything in a year</a> : null}
          </div>
        </div>
        <Bills pricing={pricing} />
        <p className="fine bills-src">Visit price: a private consultation at leading Lagos hospitals, reported in late 2025.</p>
      </div>
    </section>
  );
}

const SPANS = [
  { label: "Day", parts: 365, per: "a day" },
  { label: "Week", parts: 52, per: "a week" },
  { label: "Month", parts: 12, per: "a month" },
  { label: "Year", parts: 1, per: "a year" },
];

/** Membership page: the price, by the day, week, month or year. */
export function PriceBand({ pricing }: { pricing: Pricing }) {
  const [s, setS] = useState(0);
  const { price, code, currencies } = pricing;
  const span = SPANS[s];
  return (
    <section className="kit" aria-labelledby="price-h">
      <div className="kit-img kit-low"><Photo name="headscarf" alt="A woman in a headscarf with her eyes closed" sizes="(max-width: 860px) 100vw, 60vw" position="50% 40%" /></div>
      <div className="kit-copy">
        <h2 id="price-h" className="d2">One price for a year of being looked after</h2>
        <div role="group" aria-label="Show the price by" className="seg">
          {SPANS.map((x, i) => <button key={x.label} type="button" aria-pressed={i === s} onClick={() => setS(i)}>{x.label}</button>)}
        </div>
        <p aria-live="polite" className="price">{span.parts > 1 ? formatPrice(code, PRICE_NUM[code] / span.parts) : price} <small>{span.per}</small></p>
        <p className="lede">Everything included. {price}, paid once a year.</p>
        <CurrencyPicker currencies={currencies} />
        <a href="#join" className="btn">Join the waitlist</a>
      </div>
    </section>
  );
}

const Papers = (
  <div className="bn-papers" aria-hidden="true"><span>2022</span><span>2024</span><span>Last month</span></div>
);
const Wave = (
  <svg className="bn-wave" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 84 C30 84 36 40 62 40 S96 92 124 92 160 30 190 30 226 80 252 80 288 48 316 48 356 74 400 62" fill="none" stroke="#ffc247" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    <path d="M0 100 C50 96 80 78 130 82 S210 64 260 60 340 40 400 34" fill="none" stroke="#7fd8c8" strokeWidth="3" vectorEffect="non-scaling-stroke" />
  </svg>
);
const Again = (
  <div className="bn-again" aria-hidden="true"><span>First look</span><i /><span className="on">Second look</span></div>
);

const TILES: { t: string; d: string; cls: string; photo?: string; alt?: string; position?: string; ui?: ReactNode }[] = [
  { t: "Doctors, nutrition experts and specialists", d: "Behind every result.", cls: "bn-big bn-photo", photo: "consultation", alt: "A doctor talking with someone across a desk", position: "42% 30%" },
  { t: "Your full reading", d: "", cls: "bn-tall bn-gold", ui: Reading },
  { t: "A plan made for you", d: "", cls: "bn-mist", ui: Plan },
  { t: "Time one to one", d: "With a nutritionist.", cls: "bn-photo", photo: "breakfast", alt: "A family having breakfast together", position: "50% 70%" },
  { t: "A second look", d: "", cls: "bn-mist", ui: Again },
  { t: "Someone to ask, all year", d: "", cls: "bn-wide bn-gold", ui: Chat },
  { t: "Your past results", d: "", cls: "bn-mint", ui: Papers },
  { t: "Your watch or ring", d: "", cls: "bn-wide bn-pine", ui: Wave },
  { t: "Your family, too", d: "", cls: "bn-wide bn-photo", photo: "older-couple", alt: "An older couple sitting together by a lake", position: "50% 30%" },
];

/** Everything a year includes, each part with its own picture. */
export function WhatsIncluded() {
  return (
    <section className="wrap sec" aria-labelledby="inc-h">
      <div className="head">
        <h2 id="inc-h" className="d2">What a year of being looked after feels like</h2>
      </div>
      <ul className="bento">
        {TILES.map((x) => (
          <li key={x.t} className={x.cls}>
            {x.photo ? <Photo name={x.photo} alt={x.alt ?? ""} position={x.position} sizes="(max-width: 860px) 100vw, 50vw" /> : null}
            <div className="bn-copy"><h3 className="h3">{x.t}</h3>{x.d ? <p className="body">{x.d}</p> : null}</div>
            {x.ui ?? null}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Why places are limited: said once, plainly. */
export function Rolling() {
  return (
    <Scene id="rolling-h" photo="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" position="24% 40%" side="right" title="We only take on as many people as we can look after properly">
      <p className="lede">Places open on a rolling basis, whenever our team has room.</p>
    </Scene>
  );
}
