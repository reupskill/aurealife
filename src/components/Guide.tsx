"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { EmailGate, card, isPreviewHost, muted, serif, teal } from "./lead";

const noop = () => () => {};

export type GuideSection = { title: string; body: ReactNode };

function Section({ s, n }: { s: GuideSection; n: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: 16, paddingTop: 28, borderTop: "1px solid #ECE7DE" }}>
      <span style={{ fontFamily: serif, fontSize: 28, color: teal, lineHeight: 1 }}>{String(n).padStart(2, "0")}</span>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 26, lineHeight: 1.2, letterSpacing: "-0.02em" }}>{s.title}</h3>
        <div style={{ fontSize: 16, lineHeight: 1.65, color: muted, display: "flex", flexDirection: "column", gap: 10 }}>{s.body}</div>
      </div>
    </div>
  );
}

/**
 * A readable guide with the first sections open and the rest unlocked by email.
 * On preview hosts a small link opens it without signing up, for review.
 */
export function Guide({
  id,
  source,
  kicker,
  title,
  intro,
  open,
  locked,
  cta,
  gateTitle,
  extra,
}: {
  id: string;
  source: string;
  kicker: string;
  title: ReactNode;
  intro: ReactNode;
  open: GuideSection[];
  locked: GuideSection[];
  cta: string;
  gateTitle: string;
  extra?: ReactNode;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const preview = useSyncExternalStore(noop, isPreviewHost, () => false);


  return (
    <article id={id} className="au-prose" style={{ ...card, padding: "clamp(24px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: 28, scrollMarginTop: 24 }}>
      <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: teal }}>{kicker}</span>
      <h2 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>{title}</h2>
      <div style={{ fontSize: 18, lineHeight: 1.6, color: muted, maxWidth: 720 }}>{intro}</div>
      {open.map((s, i) => (
        <Section key={s.title} s={s} n={i + 1} />
      ))}
      {unlocked ? (
        locked.map((s, i) => <Section key={s.title} s={s} n={open.length + i + 1} />)
      ) : (
        <div style={{ position: "relative" }}>
          <div aria-hidden="true" style={{ filter: "blur(6px)", opacity: 0.5, pointerEvents: "none", userSelect: "none", maxHeight: 220, overflow: "hidden" }}>
            {locked.slice(0, 2).map((s, i) => (
              <Section key={s.title} s={{ title: s.title, body: "This part of the guide opens once you add your email below." }} n={open.length + i + 1} />
            ))}
          </div>
          <div style={{ marginTop: 8, padding: "clamp(20px, 3vw, 32px)", borderRadius: 20, background: "#0E1E22", color: "#F6F2EA", display: "flex", flexDirection: "column", gap: 16 }}>
            <p style={{ margin: 0, fontFamily: serif, fontSize: 26, lineHeight: 1.2 }}>{gateTitle}</p>
            <p style={{ margin: 0, fontSize: 15, color: "#C9D3D1" }}>
              {locked.length} more sections. We&apos;ll also email you a copy to keep.
            </p>
            <EmailGate source={source} cta={cta} dark onDone={() => setUnlocked(true)} extra={extra} note="No spam. You can unsubscribe at any time." />
            {preview ? (
              <button type="button" onClick={() => setUnlocked(true)} style={{ alignSelf: "flex-start", background: "none", border: 0, padding: 0, color: "#8FD3C6", fontSize: 13, textDecoration: "underline", cursor: "pointer" }}>
                Preview only: open the full guide without signing up
              </button>
            ) : null}
          </div>
        </div>
      )}
    </article>
  );
}
