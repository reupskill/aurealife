"use client";
/* What a year of membership includes, and what it costs next to a single check-up. */

import { useState, type ReactNode } from "react";
import { Photo } from "./Photo";
import { CurrencyPicker } from "./PriceBlock";
import { Questions } from "./Questions";
import { CHECKUP_RANGE, formatPrice, PRICE_NUM, usePricing, type Currency } from "@/lib/canvas";

const INCLUDED: [string, string][] = [
  ["Your full reading", "Chosen from 150+ markers, for your age, sex and history"],
  ["Clinical review", "Every result checked before it reaches you"],
  ["A plan made for you", "Food, movement, sleep and stress"],
  ["Time with a nutritionist", "One to one, to turn the plan into meals you'll keep"],
  ["A second look", "If something needs checking again, it's covered"],
  ["Your past results", "Old reports brought into one place"],
  ["Your watch or ring", "Daily signals read next to your markers"],
  ["Answers in the app", "Ask about your results whenever you like"],
  ["Family sharing", "You choose who sees what"],
];

/** Everything a year includes, as one quick list. Used on the home and membership pages. */
export function WhatsIncluded() {
  return (
    <dl className="inc">
      {INCLUDED.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
    </dl>
  );
}

/** Home page: the year next to one check-up, then what is in it. */
export function IncludedBand({ pricing }: { pricing: ReturnType<typeof usePricing> }) {
  const { price, perDay, code, currencies } = pricing;
  return (
    <section id="membership" className="wrap sec" aria-labelledby="value-h">
      <div className="mid">
        <h2 id="value-h" className="d1">One check-up can cost {formatPrice(code, CHECKUP_RANGE[code][1])}. A whole year of Aurea is {price}.</h2>
        <p className="lede">That&apos;s about {perDay} a day, paid once a year, with all of this in it.</p>
        <CurrencyPicker currencies={currencies} />
      </div>
      <div className="inc-in">
        <div className="inc-photo"><Photo name="kit-duo" alt="The Aurea app on a phone, beside two Aurea tubes on the kit box" position="50% 62%" sizes="(max-width: 860px) 100vw, 40vw" /></div>
        <WhatsIncluded />
      </div>
      <div className="mid mid-end">
        <a href="#join" className="btn">Join the waitlist</a>
        <p className="fine">Joining is free. No card needed. The check-up price is the top 2026 list price for a one-off package at a large private provider in Lagos{code === "NGN" ? "" : ", converted from naira"}, and it includes scans, which Aurea does not. <a className="link" href="/membership#compare">See the comparison</a></p>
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

/** Membership page: the yearly price next to the price of one check-up. */
export function MembershipValue({ cur }: { cur: Currency }) {
  const [s, setS] = useState(0);
  const price = PRICE_NUM[cur];
  const span = SPANS[s];
  const [low, high] = CHECKUP_RANGE[cur];
  const rows = [
    { name: "One full check-up", cost: `${formatPrice(cur, low)} to ${formatPrice(cur, high)}`, from: low / high, to: 1, bar: "#9fb0ac", text: "One visit and a printout. The follow-up, the plan and the questions are yours to sort out." },
    { name: "Aurea, all year", cost: formatPrice(cur, price), from: 0, to: price / high, bar: "var(--gold)", text: "Your reading, the clinical review, your plan, a nutritionist, a second look if needed, and the app." },
  ];
  return (
    <section id="compare" aria-labelledby="compare-h" className="mist">
      <div className="wrap sec split">
        <div className="stack">
          <h2 id="compare-h" className="d2">Next to a single check-up</h2>
          <p className="lede">A year of Aurea sits inside what people already pay for a single visit, and it stays with you for the other 364 days.</p>
          <div role="group" aria-label="Show the price by" className="seg">
            {SPANS.map((x, i) => <button key={x.label} type="button" aria-pressed={i === s} onClick={() => setS(i)}>{x.label}</button>)}
          </div>
          <p aria-live="polite" className="d2">{formatPrice(cur, price / span.parts)} <span className="lede">{span.per}</span></p>
          <p className="fine">Membership is paid once a year. The daily, weekly and monthly figures show what that works out to.</p>
        </div>
        <div style={{ display: "grid", gap: 44 }}>
          {rows.map((r) => (
            <div key={r.name} style={{ display: "grid", gap: 14 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 20px" }}>
                <h3 className="d3">{r.name}</h3>
                <span className="d3">{r.cost}</span>
              </div>
              <div aria-hidden="true" className="bar"><span style={{ left: `${r.from * 100}%`, width: `${(r.to - r.from) * 100}%`, background: r.bar }} /></div>
              <p className="body">{r.text}</p>
            </div>
          ))}
          <p className="fine">
            Check-up prices are the 2026 list prices for one-off health check packages at a large private provider in Lagos{cur === "NGN" ? "" : ", converted from naira"}. Those packages can include scans, which Aurea does not.
          </p>
        </div>
      </div>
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
