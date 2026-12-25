import type { ReactNode } from "react";

export function Questions({ id, title, items }: { id: string; title: string; items: [string, ReactNode][] }) {
  return (
    <section id={id} className="wrap sec split" aria-labelledby={`${id}-h`}>
      <div className="stack">
        <h2 id={`${id}-h`} className="d2">{title}</h2>
        <p className="lede">Something else? Write to <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a> and a person will reply.</p>
      </div>
      <div className="faq">
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
