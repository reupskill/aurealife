"use client";
/* Custom, not from the canvas: keep when regenerating. Membership page: value calculator and pricing questions. */

import { useState } from "react";
import { PRICE_NUM, type Currency } from "@/lib/canvas";

const serif = "var(--font-fraunces), Georgia, serif";

// One year of living with diabetes, per person. Sources shown on the page.
const BENCH: Record<Currency, { amount: number; source: string }> = {
  USD: { amount: 12022, source: "Average yearly medical cost caused by diabetes, per person, in the US (American Diabetes Association, 2023)." },
  GBP: { amount: 2500, source: "Yearly cost of diabetes to the UK per person living with it: about £14 billion across 5.6 million people (University of York, 2024)." },
  NGN: { amount: 960000, source: "People living with diabetes in Nigeria report spending ₦80,000 or more a month on medicines alone (2025)." },
};

const fmt = (cur: Currency, n: number) =>
  new Intl.NumberFormat(cur === "NGN" ? "en-NG" : cur === "GBP" ? "en-GB" : "en-US", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(n);

export function ValueCalculator({ cur }: { cur: Currency }) {
  const [age, setAge] = useState(40);
  const [wait, setWait] = useState(5);
  const price = PRICE_NUM[cur];
  const bench = BENCH[cur];
  const years = bench.amount / price;
  const horizon = 10;
  const now = horizon;
  const later = Math.max(0, horizon - wait);
  const benchPct = 100;
  const pricePct = Math.max(2, (price / bench.amount) * 100);

  return (
    <section aria-labelledby="calc-h" style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 32 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 64px" }}>
        <div style={{ maxWidth: 640, display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>WHAT IT&apos;S WORTH</span>
          <h2 id="calc-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(30px, 3.4vw, 50px)", lineHeight: 1.05 }}>
            The cost of knowing early <em style={{ color: "#0B5D55" }}>vs. the cost of finding out late.</em>
          </h2>
        </div>
        <p style={{ margin: 0, maxWidth: 400, fontSize: 17, lineHeight: 1.6, color: "#4A5856" }}>
          Move the sliders to see what starting now means for you, in time and in money.
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {/* Inputs */}
        <div style={{ flex: "1 1 300px", maxWidth: 400, padding: 28, borderRadius: 24, background: "#FFFFFF", border: "1px solid #E3DDD2", display: "flex", flexDirection: "column", gap: 28 }}>
          <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 600 }}>
              Your age <span style={{ fontFamily: serif, fontSize: 28, lineHeight: 1 }}>{age}</span>
            </span>
            <input className="au-range" type="range" min={25} max={75} value={age} onChange={(e) => setAge(Number(e.target.value))} />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 600 }}>
              If you waited <span style={{ fontFamily: serif, fontSize: 28, lineHeight: 1 }}>{wait} {wait === 1 ? "year" : "years"}</span>
            </span>
            <input className="au-range" type="range" min={1} max={10} value={wait} onChange={(e) => setWait(Number(e.target.value))} />
          </label>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "#6B7674" }}>
            Conditions like type 2 diabetes and heart disease often build for years before anyone is diagnosed. Every year you wait is a year of warning you don&apos;t get back.
          </p>
        </div>

        {/* Outputs */}
        <div style={{ flex: "2 1 520px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          <div style={{ padding: 28, borderRadius: 24, background: "#0E1E22", color: "#F6F2EA", display: "flex", flexDirection: "column", gap: 14 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", color: "#7FD8C8" }}>YEARS OF EARLY WARNING BY {age + horizon}</span>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
              <div>
                <div style={{ fontFamily: serif, fontSize: 64, lineHeight: 0.95 }}>{now}</div>
                <div style={{ fontSize: 14, color: "#C9D6D3", marginTop: 6 }}>Start now</div>
              </div>
              <div>
                <div style={{ fontFamily: serif, fontSize: 64, lineHeight: 0.95, color: "#5E7471" }}>{later}</div>
                <div style={{ fontSize: 14, color: "#8FA3A0", marginTop: 6 }}>Wait {wait}</div>
              </div>
            </div>
            <div aria-hidden="true" style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: horizon }, (_, i) => (
                <span key={i} style={{ flex: 1, height: 10, borderRadius: 999, background: i < wait ? "rgba(246,242,234,0.15)" : "#7FD8C8", transition: "background .4s" }} />
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#C9D6D3" }}>
              Waiting {wait} {wait === 1 ? "year" : "years"} means {wait} fewer {wait === 1 ? "year" : "years"} to spot changes and act on them{age + wait >= 50 ? ", right when risk starts to climb" : ""}.
            </p>
          </div>

          <div style={{ padding: 28, borderRadius: 24, background: "#FFFFFF", border: "1px solid #E3DDD2", display: "flex", flexDirection: "column", gap: 14 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", color: "#0B5D55" }}>ONE YEAR WITH DIABETES PAYS FOR</span>
            <div style={{ fontFamily: serif, fontSize: 64, lineHeight: 0.95 }}>
              {years >= 10 ? Math.round(years) : years.toFixed(1)}
              <span style={{ fontSize: 20, marginLeft: 8, color: "#4A5856" }}>years of Aurea</span>
            </div>
            <div style={{ display: "grid", gap: 8, marginTop: 4 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A5856", marginBottom: 4 }}>
                  <span>Aurea, one year</span>
                  <strong style={{ color: "#0E1E22" }}>{fmt(cur, price)}</strong>
                </div>
                <div style={{ height: 12, borderRadius: 999, background: "#F3EFE7" }}>
                  <div style={{ width: `${pricePct}%`, height: "100%", borderRadius: 999, background: "#0B5D55", transition: "width .5s" }} />
                </div>
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A5856", marginBottom: 4 }}>
                  <span>Diabetes, one year</span>
                  <strong style={{ color: "#0E1E22" }}>{fmt(cur, bench.amount)}</strong>
                </div>
                <div style={{ height: 12, borderRadius: 999, background: "#F3EFE7" }}>
                  <div style={{ width: `${benchPct}%`, height: "100%", borderRadius: 999, background: "#C98A2E" }} />
                </div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: "#6B7674" }}>{bench.source}</p>
          </div>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: 13, color: "#6B7674" }}>For illustration only. Aurea doesn&apos;t promise to prevent any condition; it helps you see changes early and act on them.</p>
    </section>
  );
}

export function PricingFAQ({ price, perDay }: { price: string; perDay: string }) {
  const qa: [string, React.ReactNode][] = [
    ["What does the price include?", <>{"A full picture of your health, read as a whole, a clear personal plan, your results in a private app, and a team of scientists and doctors behind it all, for the whole year."}</>],
    ["Why is it yearly?", <>{"Because your health changes through the year, and the value is in seeing those changes. One reading is a snapshot. A year of them is a story you can act on."}</>],
    ["Is it worth it if I already have a yearly check-up?", <>{"Yes. A check-up covers a small set of numbers, one at a time. Aurea looks at more than 120 markers together, and many of the most useful ones aren't in a check-up at all."}</>],
    ["How much is it, really?", <>{"Membership starts at "}{price}{" a year. "}{perDay}{" Some members choose deeper options, and you'll always see the price before you choose."}</>],
    ["Are there founding-member benefits?", <>{"Yes. Founding members are invited first, and hear about benefits reserved for the people who join us at the start."}</>],
    ["Can I buy it for my parents or my family?", <>{"Yes. You can reserve a place for a parent or anyone you love, wherever they live, and we'll take care of the rest."}</>],
    ["Can my company pay for it?", <>{"Yes. We work with employers who want to look after their people. Write to "}<a href="mailto:hello@aurealife.co">hello@aurealife.co</a>{"."}</>],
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
