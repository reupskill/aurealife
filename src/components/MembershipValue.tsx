"use client";
/* The price of a year, and everything a year of membership includes. */

import { useState, type ReactNode } from "react";
import { Chat, Plan, Reading } from "./AppPanels";
import { Photo } from "./Photo";
import { CurrencyPicker } from "./CurrencyPicker";
import { Questions } from "./Questions";
import { formatPrice, PRICE_NUM, usePricing } from "@/lib/canvas";

type Pricing = ReturnType<typeof usePricing>;

/** Home page: the price in one line, with the way to the full list. */
export function YearBand({ pricing }: { pricing: Pricing }) {
  const { price, perDay, currencies } = pricing;
  return (
    <section id="membership" className="kit kit-flip" aria-labelledby="value-h">
      <div className="kit-copy">
        <h2 id="value-h" className="d2">A whole year of Aurea, from about {perDay} a day</h2>
        <p className="lede">{price}, paid once a year. Your reading, the clinical review, your plan, time with a nutritionist and the app are all part of it.</p>
        <CurrencyPicker currencies={currencies} />
        <div className="acts">
          <a href="#join" className="btn">Join the waitlist</a>
          <a href="/membership" className="link">See everything in it</a>
        </div>
      </div>
      <div className="kit-img kit-low"><Photo name="kit-duo" alt="The Aurea app on a phone, beside two Aurea tubes on the kit box" sizes="(max-width: 860px) 100vw, 60vw" position="50% 48%" /></div>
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
        <p className="lede">Membership is {price}, paid once a year. No separate bills for the review, the plan or the follow-up.</p>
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
  { t: "Clinical review", d: "Every result is checked before it reaches you.", cls: "bn-wide bn-photo", photo: "consultation", alt: "A doctor talking with someone across a desk", position: "50% 30%" },
  { t: "A plan made for you", d: "Food, movement, sleep and stress.", cls: "bn-mist", ui: Plan },
  { t: "Time with a nutritionist", d: "One to one, to find meals you'll keep.", cls: "bn-photo", photo: "breakfast", alt: "A family having breakfast together", position: "50% 70%" },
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

export function PricingFAQ({ price, perDay }: { price: string; perDay: string }) {
  const qa: [string, ReactNode][] = [
    ["What does the price include?", <>{"Your reading, a clinical review of every result, a personal plan, a session with a nutritionist, a second look if something needs checking again, and the app for the whole year."}</>],
    ["Do I get every marker you track?", <>{"No, and you wouldn't want to. We track more than 150, and choose yours by your age, sex, history and membership. Some are only ever looked at when there's a reason to."}</>],
    ["Why is it yearly?", <>{"Because your health changes through the year, and the value is in seeing those changes. One reading is a snapshot. A year with someone following it up is a story you can act on."}</>],
    ["Is it worth it if I already have a yearly check-up?", <>{"Keep the check-up if you like it. It tells you whether something is wrong today. Aurea is there to show you where you're heading, tell you what to do about it, and stay with you while you do."}</>],
    ["How much is it, really?", <>{"Membership starts at about "}{perDay}{" a day. That's "}{price}{" for the whole year, paid once. Some members choose deeper options, and you'll always see the price before you choose."}</>],
    ["Do I pay to join the waitlist?", <>{"No. It's free, we don't ask for a card, and you can leave the list whenever you like."}</>],
    ["Are there founding-member benefits?", <>{"Yes. Founding members are invited first, and hear about benefits reserved for the people who join us at the start."}</>],
    ["Can I buy it for my parents or my family?", <>{"Yes. You can reserve a place for a parent or anyone you love, wherever they live. Their results stay theirs, and you only see what they choose to share."}</>],
    ["Can my company pay for it?", <>{"Yes. Employers would only ever know who has taken part, never anyone's results. Write to "}<a href="mailto:hello@aurealife.co">hello@aurealife.co</a>{"."}</>],
    ["What if I change my mind?", <>{"Talk to us. Membership is yearly, and we'll always be clear about your options before you commit."}</>],
  ];
  return <Questions id="pricing-faq" title="Straight answers about the price" items={qa} photo="mother-daughter" alt="A mother and daughter holding each other on a beach" />;
}
