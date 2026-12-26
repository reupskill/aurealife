"use client";
/* The price of a year, and everything a year of membership includes. */

import { useState, type ReactNode } from "react";
import { Chat, Plan, Reading } from "./AppPanels";
import { Photo } from "./Photo";
import { CurrencyPicker } from "./CurrencyPicker";
import { Questions } from "./Questions";
import { CheckupAnswer, GiftAnswer, MemberGets, WorkAnswer, WorthIt } from "./answers";
import { formatPrice, PRICE_NUM, usePricing } from "@/lib/canvas";

type Pricing = ReturnType<typeof usePricing>;

/** What a visit at a time costs, beside a year of Aurea. Keep the visit price and its source line together. */
function Versus({ pricing: { price, perDay, visit } }: { pricing: Pricing }) {
  const rows: [string, ReactNode, ReactNode][] = [
    ["Cost", <><strong>About {visit}</strong> for each visit</>, <><strong>{perDay} a day</strong>, {price} for the year</>],
    ["Who you get", "One specialist, looking at one part of you", "A full team, looking at all of you together"],
    ["Your markers", "Usually billed on top", "Included"],
    ["Your plan", "Separate advice, for you to piece together", "One plan that joins it all up"],
    ["Afterwards", "Another visit, another bill", "Support in the app all year"],
  ];
  return (
    <div className="versus-side">
      <table className="versus">
        <thead><tr><td /><th scope="col">One specialist at a time</th><th scope="col">Aurea</th></tr></thead>
        <tbody>{rows.map(([h, a, b]) => <tr key={h}><th scope="row">{h}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
const VisitSource = <p className="fine">Visit price: consultations at leading private hospitals in Lagos, late 2025.</p>;

/** Home page: what the price brings together, with the way to the full list. */
export function YearBand({ pricing }: { pricing: Pricing }) {
  const { price, perDay, visit, currencies } = pricing;
  return (
    <section id="membership" className="kit kit-flip" aria-labelledby="value-h">
      <div className="kit-copy">
        <h2 id="value-h" className="d2">A whole team of specialists, for about {perDay} a day</h2>
        <p className="lede">Seeing one specialist privately costs about {visit} a visit, before any tests. That&apos;s about what a month of Aurea works out at, with doctors, scientists, nutrition and other experts all working from the same results.</p>
        <p className="body">{price}, paid once a year.</p>
        <CurrencyPicker currencies={currencies} />
        <div className="acts">
          <a href="#join" className="btn">Join the waitlist</a>
          <a href="/membership" className="link">See everything in it</a>
        </div>
        {VisitSource}
      </div>
      <Versus pricing={pricing} />
    </section>
  );
}

/** Membership page: the same comparison, on its own. */
export function VisitCompare({ pricing }: { pricing: Pricing }) {
  const { visit } = pricing;
  return (
    <section className="kit kit-flip" aria-labelledby="visit-h">
      <div className="kit-copy">
        <h2 id="visit-h" className="d2">One visit to one specialist, or a month with all of ours</h2>
        <p className="lede">A private consultation costs about {visit}, before any tests. That&apos;s about what a month of Aurea works out at.</p>
        <p className="lede">And your heart, hormones, kidneys and habits don&apos;t work separately, so our experts don&apos;t either. They read the same results and agree on one plan for you.</p>
        {VisitSource}
      </div>
      <Versus pricing={pricing} />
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
      <div className="kit-img kit-low"><Photo name="kit-duo" alt="The Aurea app on a phone, beside two Aurea tubes on the kit box" sizes="(max-width: 860px) 100vw, 60vw" position="50% 48%" /></div>
      <div className="kit-copy">
        <h2 id="price-h" className="d2">One price. Everything&apos;s in it.</h2>
        <div role="group" aria-label="Show the price by" className="seg">
          {SPANS.map((x, i) => <button key={x.label} type="button" aria-pressed={i === s} onClick={() => setS(i)}>{x.label}</button>)}
        </div>
        <p aria-live="polite" className="price">{span.parts > 1 ? formatPrice(code, PRICE_NUM[code] / span.parts) : price} <small>{span.per}</small></p>
        <p className="lede">Membership is {price}, paid once a year. It covers your reading, our whole team of experts, your plan and the follow-up, with no separate bills.</p>
        <CurrencyPicker currencies={currencies} />
        <a href="#join" className="btn">Join the waitlist</a>
        <p className="fine">Joining the waitlist is free. No payment now, and no commitment.</p>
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
  { t: "Your full reading", d: "Chosen from 150+ markers, for your age, sex and history.", cls: "bn-big bn-gold", ui: Reading },
  { t: "A full team of experts", d: "Doctors, scientists and specialists behind every result.", cls: "bn-wide bn-photo", photo: "consultation", alt: "A doctor talking with someone across a desk", position: "50% 30%" },
  { t: "A plan made for you", d: "Food, movement, sleep and stress.", cls: "bn-mist", ui: Plan },
  { t: "Time one to one", d: "Sit down with a nutritionist and find meals you'll keep.", cls: "bn-photo", photo: "breakfast", alt: "A family having breakfast together", position: "50% 70%" },
  { t: "Your watch or ring", d: "Daily signals, read next to your markers.", cls: "bn-wide bn-pine", ui: Wave },
  { t: "Your past results", d: "Old reports, brought into one place.", cls: "bn-mint", ui: Papers },
  { t: "A second look", d: "If something needs checking again, it's covered.", cls: "bn-mist", ui: Again },
  { t: "Answers in the app", d: "Ask about your results whenever you like.", cls: "bn-wide bn-gold", ui: Chat },
  { t: "Family sharing", d: "Bring the people you love along. You choose who sees what.", cls: "bn-wide bn-photo", photo: "older-couple", alt: "An older couple sitting together by a lake", position: "50% 30%" },
];

/** Everything a year includes, each part with its own picture. */
export function WhatsIncluded() {
  return (
    <section className="wrap sec" aria-labelledby="inc-h">
      <div className="mid">
        <h2 id="inc-h" className="d2">What a year with us looks like from the inside</h2>
        <p className="lede">Nine things, one membership.</p>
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

export function PricingFAQ() {
  const qa: [string, ReactNode][] = [
    ["What does the price include?", MemberGets],
    ["How much is it, and why is it worth it?", WorthIt],
    ["Do I get every marker you track?", "No, and more isn't always better. Checking everything on everyone turns up odd numbers that mean nothing, and worry that helps nobody.\nWe track more than 150, and choose yours by your age, sex, family history, goals and membership. Some are only looked at when there's a good reason to, and we'll tell you why each of yours was chosen."],
    ["Why is it yearly?", "Because one reading is a photograph, and your health is a film. A number can sit inside the normal range and still have been climbing for three years.\nA year gives us time to find your starting point, help you change something, and see whether it worked. The next year, we can compare you with yourself, which tells us far more than comparing you with everyone else."],
    ["Is it worth it if I already have a yearly check-up?", CheckupAnswer],
    ["Do I pay to join the waitlist?", "No. It's free, we don't ask for a card, and you can leave whenever you like. When a place opens you'll see the price and everything it covers before you decide."],
    ["What do founding members get?", "The first invitations, benefits kept for the people who join at the start, and a direct line to the founding team. What you tell us in the first year will shape what Aurea becomes."],
    ["Can I give Aurea as a gift?", GiftAnswer],
    ["Can my company offer Aurea as part of pay and perks?", WorkAnswer],
    ["What if I change my mind?", "Talk to us. We'd rather you were sure, so we'll go through your options clearly before you pay for anything."],
  ];
  return <Questions id="pricing-faq" title="Straight answers about the price" items={qa} photo="mother-daughter" alt="A mother and daughter holding each other on a beach" />;
}
