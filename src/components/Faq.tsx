"use client";
/* Questions in groups, as cards. The words live in answers.tsx. */
import { useState } from "react";
import { FAQ } from "./answers";

export function Faq({ start = "The basics", title = "Good questions, straight answers" }: { start?: string; title?: string }) {
  const [group, setGroup] = useState(start);
  return (
    <section id="faq" className="faqs" aria-labelledby="faq-h">
      <div className="wrap sec">
        <div className="head">
          <h2 id="faq-h" className="d2">{title}</h2>
          <p className="lede">Something else on your mind? Write to <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a> and a person will reply.</p>
        </div>
        <div role="group" aria-label="Choose a topic" className="picks-row">
          {FAQ.map(([name]) => <button key={name} type="button" aria-pressed={name === group} onClick={() => setGroup(name)}>{name}</button>)}
        </div>
        {FAQ.map(([name, items]) => (
          <div key={name} className="faq-cards" hidden={name !== group}>
            {[0, 1].map((side) => (
              <div key={side}>
                {items.filter((_, i) => i % 2 === side).map(([q, a], i) => (
                  <details key={q} open={i === 0}>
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
