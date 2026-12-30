"use client";
/* Questions in groups, as cards. The words live in answers.tsx. The first answer in each group starts open. */
import { useState } from "react";
import { FAQ } from "./answers";

export function Faq({ start = "New here", title = "What to know before you join" }: { start?: string; title?: string }) {
  const [group, setGroup] = useState(start);
  return (
    <section id="faq" className="faqs" aria-labelledby="faq-h">
      <div className="wrap sec">
        <div className="head">
          <h2 id="faq-h" className="d2">{title}</h2>
          <p className="lede">Or ask a person: <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a></p>
        </div>
        <div role="group" aria-label="Choose what fits you" className="picks-row">
          {FAQ.map(([name]) => <button key={name} type="button" aria-pressed={name === group} onClick={() => setGroup(name)}>{name}</button>)}
        </div>
        {FAQ.map(([name, items]) => (
          <div key={name} className="faq-cards" hidden={name !== group}>
            {[0, 1].map((side) => (
              <div key={side}>
                {items.map(([q, a], i) => i % 2 !== side ? null : (
                  <details key={q} open={i === 0} style={{ order: i }}>
                    <summary>{q}</summary>
                    <div>{typeof a === "string" ? a.split("\n").map((p) => <p key={p}>{p}</p>) : a}</div>
                  </details>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
