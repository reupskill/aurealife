"use client";
/* The price of a year, and everything a year of membership includes. */

import { useState, type ReactNode } from "react";
import { Chat, Plan, Reading } from "./AppPanels";
import { Photo } from "./Photo";
import { CurrencyPicker } from "./CurrencyPicker";
import { formatPrice, PRICE_NUM, usePricing, VISIT_NUM } from "@/lib/canvas";
import { site } from "@/lib/site";

type Pricing = ReturnType<typeof usePricing>;

const EXPERTS = ["Doctor", "Heart specialist", "Kidney specialist", "Hormone specialist"];
const VISITS = 3;
const COVERS = [`Your reading, from ${site.markerCount} biomarkers`, "Doctors and specialists reading it together", "One plan, and one-to-one time to make it work", "A second look if something needs checking", "Support all year"];

/** Two bills for a year: seeing specialists one by one, and Aurea. The visit price is one private consultation
 *  (see VISIT_NUM). Keep the source line with it. */
function Bills({ pricing: { price, perDay, visit, code } }: { pricing: Pricing }) {
  const line = VISIT_NUM[code] * VISITS;
  return (
    <div className="bills">
      <div className="bill">
        <h3 className="h3">Seeing them one by one</h3>
        <p className="fine">Four specialists, three visits each, at about {visit} a visit</p>
        <ul>{EXPERTS.map((e) => <li key={e}><span>{e}</span><span>{formatPrice(code, line)}</span></li>)}</ul>
        <p className="bill-sum"><span>Visits alone</span><strong>{formatPrice(code, line * EXPERTS.length)}</strong></p>
        <p className="body">Tests are extra. So is the time spent carrying one doctor&apos;s advice to the next.</p>
      </div>
      <div className="bill bill-us">
        <h3 className="h3">A year of Aurea</h3>
        <p className="fine">Everything below, in one yearly price</p>
        <ul>{COVERS.map((c) => <li key={c}><span>{c}</span><span>Included</span></li>)}</ul>
        <p className="bill-sum"><span>The whole year</span><strong>{price}</strong></p>
        <p className="body">That&apos;s about {perDay} a day, paid once a year.</p>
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
        <p className="fine bills-src">Visit price: what a private consultation costs at leading hospitals in Lagos, reported in late 2025.</p>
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
      <div className="kit-img kit-low"><Photo name="teal-smile" alt="A woman in an orange blouse, smiling" sizes="(max-width: 860px) 100vw, 60vw" position="50% 30%" /></div>
      <div className="kit-copy">
        <h2 id="price-h" className="d2">One price for a year of being looked after</h2>
        <div role="group" aria-label="Show the price by" className="seg">
          {SPANS.map((x, i) => <button key={x.label} type="button" aria-pressed={i === s} onClick={() => setS(i)}>{x.label}</button>)}
        </div>
        <p aria-live="polite" className="price">{span.parts > 1 ? formatPrice(code, PRICE_NUM[code] / span.parts) : price} <small>{span.per}</small></p>
        <p className="lede">Membership is {price}, paid once a year. It covers your reading, our whole team of experts, your plan and the follow-up, with no separate bills.</p>
        <CurrencyPicker currencies={currencies} />
        <a href="#join" className="btn">Request your place</a>
        <p className="fine">Asking for a place is free, and you don&apos;t pay anything until one opens for you.</p>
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
  { t: "A full team of experts", d: "Doctors, scientists and specialists behind every result, talking to each other about you.", cls: "bn-big bn-photo", photo: "consultation", alt: "A doctor talking with someone across a desk", position: "42% 30%" },
  { t: "Your full reading", d: "Biomarkers chosen from 150+, for your age, sex and history.", cls: "bn-tall bn-gold", ui: Reading },
  { t: "A plan made for you", d: "Food, movement, sleep and stress.", cls: "bn-mist", ui: Plan },
  { t: "Time one to one", d: "Sit down with a nutritionist and find meals you'll keep.", cls: "bn-photo", photo: "breakfast", alt: "A family having breakfast together", position: "50% 70%" },
  { t: "A second look", d: "If something needs checking again, it's covered.", cls: "bn-mist", ui: Again },
  { t: "Someone to ask, all year", d: "Send a question whenever one comes to mind.", cls: "bn-wide bn-gold", ui: Chat },
  { t: "Your past results", d: "Old reports, brought into one place.", cls: "bn-mint", ui: Papers },
  { t: "Your watch or ring", d: "Daily signals, read next to your biomarkers.", cls: "bn-wide bn-pine", ui: Wave },
  { t: "Your family, too", d: "Bring the people you love along. You each choose who sees what.", cls: "bn-wide bn-photo", photo: "older-couple", alt: "An older couple sitting together by a lake", position: "50% 30%" },
];

/** Everything a year includes, each part with its own picture. */
export function WhatsIncluded() {
  return (
    <section className="wrap sec" aria-labelledby="inc-h">
      <div className="head">
        <h2 id="inc-h" className="d2">What it feels like to be looked after for a year</h2>
        <p className="lede">People first, with everything they need to do it well.</p>
      </div>
      <ul className="bento">
        {TILES.map((x) => (
          <li key={x.t} className={x.cls}>
            {x.photo ? <Photo name={x.photo} alt={x.alt ?? ""} position={x.position} sizes="(max-width: 860px) 100vw, 50vw" /> : null}
            <div className="bn-copy"><h3 className="h3">{x.t}</h3><p className="body">{x.d}</p></div>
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
    <section className="over-photo over-tall" aria-labelledby="rolling-h">
      <Photo name="friends-beach" alt="" position="50% 55%" />
      <div className="wrap sec">
        <div className="head">
          <h2 id="rolling-h" className="d2">We only take on as many people as we can look after properly</h2>
          <p className="lede">Good care needs time. So we welcome members on a rolling basis, in small groups, and open the next places when our team has room to give each person real attention.</p>
        </div>
        <ul className="cols">
          <li><h3 className="d3">Ask for a place</h3><p className="body">It takes a minute, it&apos;s free, and there&apos;s no commitment.</p></li>
          <li><h3 className="d3">We write to you</h3><p className="body">As soon as our team has room, with the price and everything it covers.</p></li>
          <li><h3 className="d3">Your year begins</h3><p className="body">With a conversation about you, and a team that has the time to listen.</p></li>
        </ul>
      </div>
    </section>
  );
}
