import type { ReactNode } from "react";
import { Photo } from "./Photo";

export function Questions({ id, title, items, photo, alt }: { id: string; title: string; items: [string, ReactNode][]; photo: string; alt: string }) {
  return (
    <section id={id} className="wrap sec split" aria-labelledby={`${id}-h`}>
      <div className="stack sticky">
        <h2 id={`${id}-h`} className="d2">{title}</h2>
        <p className="lede">Something else? Write to <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a> and a person will reply.</p>
        <div className="fill faq-photo"><Photo name={photo} alt={alt} sizes="40vw" /></div>
      </div>
      <div className="faq">
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <div>{typeof a === "string" ? a.split("\n").map((p) => <p key={p}>{p}</p>) : a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
