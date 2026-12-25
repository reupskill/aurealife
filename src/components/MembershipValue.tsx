"use client";
/* Custom, not from the canvas: keep when regenerating. What a year of membership includes, and what it costs next to a single check-up. */

import { useState } from "react";
import { CHECKUP_RANGE, formatPrice, PRICE_NUM, type Currency } from "@/lib/canvas";

const serif = "var(--font-fraunces), Georgia, serif";
const eyebrow = { fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" } as const;

const INCLUDED: [string, string][] = [
  ["Your full reading", "Chosen for your age, your sex and your history, not a standard list."],
  ["Every result reviewed", "Our clinical team goes through each one before it reaches you."],
  ["A plan made for you", "The few changes that will matter most, in food, movement, sleep and stress."],
  ["Time with a nutritionist", "A one-to-one session to turn your plan into meals and habits you'll keep."],
  ["A second look, if you need one", "If something needs checking again, that follow-up is already covered."],
  ["The Aurea app, all year", "Your results in plain words, your progress, and answers when you have a question."],
];

/** The six things a year includes. Used on the home and membership pages. */
export function WhatsIncluded() {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(230px, 30%)), 1fr))", gap: "28px 32px" }}>
      {INCLUDED.map(([title, text]) => (
        <li key={title} style={{ display: "grid", gridTemplateColumns: "26px 1fr", columnGap: 14, rowGap: 4, alignContent: "start" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12.5l2.7 2.7L16 9.5" />
          </svg>
          <strong style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>{title}</strong>
          <span style={{ gridColumn: 2, fontSize: 15.5, lineHeight: 1.55, color: "#4A5856" }}>{text}</span>
        </li>
      ))}
    </ul>
  );
}

const SPANS = [
  { label: "A day", days: 365, per: "a day" },
  { label: "A week", days: 52, per: "a week" },
  { label: "A month", days: 12, per: "a month" },
  { label: "The year", days: 1, per: "a year" },
];

/** Membership page: the price, what it covers and how it compares with a single check-up. */
export function MembershipValue({ cur }: { cur: Currency }) {
  const [s, setS] = useState(0);
  const price = PRICE_NUM[cur];
  const span = SPANS[s];
  const [low, high] = CHECKUP_RANGE[cur];

  return (
    <section aria-labelledby="value-h" style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 48 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 64px" }}>
        <div style={{ maxWidth: 680, display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={eyebrow}>WHAT YOUR YEAR INCLUDES</span>
          <h2 id="value-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(30px, 3.4vw, 50px)", lineHeight: 1.05 }}>
            One price. <em style={{ color: "#0B5D55" }}>Everything already in it.</em>
          </h2>
        </div>
        <p style={{ margin: 0, maxWidth: 400, fontSize: 17, lineHeight: 1.6, color: "#4A5856" }}>
          You pay once, and your year is taken care of. No separate bills for the review, the plan or the follow-up.
        </p>
      </div>

      <WhatsIncluded />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 16 }}>
        <div style={{ padding: "clamp(24px, 3vw, 36px)", borderRadius: 24, background: "#0E1E22", color: "#F6F2EA", display: "flex", flexDirection: "column", gap: 22 }}>
          <span style={{ ...eyebrow, color: "#7FD8C8" }}>WHAT IT COMES TO</span>
          <div role="group" aria-label="Show the price by" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {SPANS.map((x, i) => (
              <button
                key={x.label}
                type="button"
                aria-pressed={i === s}
                onClick={() => setS(i)}
                style={{ minHeight: 44, padding: "0 16px", borderRadius: 999, border: "1px solid rgba(246,242,234,0.25)", background: i === s ? "#F6F2EA" : "transparent", color: i === s ? "#0E1E22" : "#F6F2EA", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
              >
                {x.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}>
            {formatPrice(cur, price / span.days)} <span style={{ fontSize: 18, letterSpacing: 0, fontWeight: 500, color: "#C9D6D3", whiteSpace: "nowrap" }}>{span.per}</span>
          </p>
          <p style={{ margin: "auto 0 0", fontSize: 15, lineHeight: 1.55, color: "#C9D6D3" }}>
            Membership is paid once a year. The daily, weekly and monthly figures simply show what that works out to.
          </p>
        </div>

        <div style={{ padding: "clamp(24px, 3vw, 36px)", borderRadius: 24, background: "#FFFFFF", border: "1px solid #E3DDD2", display: "flex", flexDirection: "column", gap: 22 }}>
          <span style={eyebrow}>NEXT TO A SINGLE CHECK-UP</span>
          {[
            { name: "One full check-up", cost: `${formatPrice(cur, low)} to ${formatPrice(cur, high)}`, from: low / high, to: 1, bar: "#C98A2E", text: "One visit and a printout. The follow-up, the plan and the questions are yours to sort out." },
            { name: "Aurea, all year", cost: formatPrice(cur, price), from: 0, to: price / high, bar: "#0B5D55", text: "Your reading, the clinical review, your plan, a nutritionist, a second look if needed, and the app." },
          ].map((r) => (
            <div key={r.name} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "2px 16px", fontSize: 17 }}>
                <strong style={{ fontWeight: 700 }}>{r.name}</strong>
                <span style={{ fontWeight: 600 }}>{r.cost}</span>
              </div>
              <div aria-hidden="true" style={{ position: "relative", height: 12, borderRadius: 999, background: "#F3EFE7" }}>
                <div style={{ position: "absolute", left: `${r.from * 100}%`, width: `${(r.to - r.from) * 100}%`, height: "100%", borderRadius: 999, background: r.bar }} />
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#4A5856" }}>{r.text}</p>
            </div>
          ))}
          <p style={{ margin: "auto 0 0", fontSize: 12.5, lineHeight: 1.5, color: "#5A6866" }}>
            Check-up prices are the 2026 list prices for one-off health check packages at a large private provider in Lagos{cur === "NGN" ? "" : ", converted from naira"}. Those packages can include scans, which Aurea does not.
          </p>
        </div>
      </div>
    </section>
  );
}

export function PricingFAQ({ price, perDay }: { price: string; perDay: string }) {
  const qa: [string, React.ReactNode][] = [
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
  return (
    <section aria-labelledby="pfaq-h" style={{ maxWidth: 1240, margin: "0 auto", padding: "72px 40px", display: "flex", flexWrap: "wrap", gap: "40px 80px", alignItems: "flex-start" }}>
      <div style={{ flex: "1 1 280px", maxWidth: 360, display: "flex", flexDirection: "column", gap: 16 }}>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>PRICING QUESTIONS</span>
        <h2 id="pfaq-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(30px, 3vw, 44px)", lineHeight: 1.05 }}>
          Straight answers <em style={{ color: "#0B5D55" }}>about the price.</em>
        </h2>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#4A5856" }}>Still unsure? Write to us and a real person will reply.</p>
        <a href="mailto:hello@aurealife.co" style={{ fontSize: 15, fontWeight: 600 }}>hello@aurealife.co</a>
      </div>
      <div style={{ flex: "1 1 520px", minWidth: 0, borderBottom: "1px solid #DDD6CA" }}>
        {qa.map(([q, a]) => (
          <details key={q} className="faq-item" style={{ borderTop: "1px solid #DDD6CA" }}>
            <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, padding: "20px 0", fontSize: 18, fontWeight: 500, lineHeight: 1.35 }}>
              {q}
              <span className="au-plus" aria-hidden="true" style={{ flex: "0 0 auto", width: 32, height: 32, borderRadius: 999, border: "1px solid #DDD6CA", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#0B5D55", transition: "transform .35s cubic-bezier(.2,.7,.2,1), background-color .25s" }}>+</span>
            </summary>
            <p style={{ margin: 0, padding: "0 56px 22px 0", fontSize: 16, lineHeight: 1.6, color: "#4A5856" }}>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
