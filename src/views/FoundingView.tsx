"use client";
/* Custom, not from the canvas: keep when regenerating. Landing page for the founding-member flyer (QR target). */

import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { WaitlistForm } from "@/components/WaitlistForm";
import { useWaitlist } from "@/lib/canvas";

const ink = "#0E1E22";
const teal = "#0B5D55";
const muted = "#4A5856";
const eyebrow = { fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" } as const;

const GETS = [
  ["Early access", "You're invited before doors open to everyone else."],
  ["Founding-member benefits", "Founding members hear about their benefits first, and keep their place in line."],
  ["A place for someone you love", "Join for yourself, or reserve a place for a parent or partner."],
];

const CONTRAST = [
  ["A yearly check-up", ["Tells you how you are today", "Waits for something to look wrong", "A page of results, then nothing until next year"]],
  ["Aurea", ["Shows where your health is heading", "Spots what's building quietly, years ahead", "A clear plan, and support all year round"]],
] as const;

export function FoundingView() {
  const { joined, join, error } = useWaitlist("founding");

  const form = (id: string, dark = false) =>
    joined ? (
      <p role="status" style={{ margin: 0, fontSize: 18, color: dark ? "#FFFFFF" : ink }}>
        Almost there. Check your inbox to confirm your place.
      </p>
    ) : (
      <>
        <WaitlistForm id={id} onSubmit={join} dark={dark} />
        {error ? <p role="alert" style={{ margin: 0, fontSize: 14, color: "#B3261E" }}>{error}</p> : null}
      </>
    );

  return (
    <>
      <SiteNav joinHref="#join" />

      <section style={{ padding: "8px 40px 72px" }} className="au-founding-hero">
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 48, alignItems: "stretch" }}>
          <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 24, padding: "24px 0" }}>
            <span style={{ ...eyebrow, color: teal }}>Founding membership · By invitation</span>
            <h1 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(44px, 6.4vw, 88px)", lineHeight: 0.98, letterSpacing: "-0.035em", color: ink }}>
              Ninety should feel <span style={{ color: teal }}>like this.</span>
            </h1>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: muted, maxWidth: 560 }}>
              Your yearly check-up tells you how you are today. Aurea shows where your health is heading, and what to do about it, so living well to 90 and 100 becomes the plan, not luck.
            </p>
            <div id="join" style={{ display: "flex", flexDirection: "column", gap: 14, scrollMarginTop: 24 }}>
              {form("wl-founding-1")}
            </div>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: 0, minHeight: 520, borderRadius: 32, overflow: "hidden", position: "relative" }}>
            <img src="/img/portrait.jpg" alt="A smiling older woman in a patterned headwrap" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,93,85,0) 55%, rgba(11,93,85,.55))" }} />
          </div>
        </div>
      </section>

      <section style={{ padding: "0 40px 88px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
          <span style={{ ...eyebrow, color: teal }}>What founding members get</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {GETS.map(([t, d]) => (
              <div key={t} style={{ background: "#FFFFFF", border: "1px solid #ECE7DE", borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 10 }}>
                <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: 999, background: "#12A28F" }} />
                <h3 style={{ margin: 0, fontSize: 21, fontWeight: 700, color: ink }}>{t}</h3>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: muted }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 40px 88px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: ink, maxWidth: 760 }}>
            A check-up looks back. Aurea looks ahead.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            {CONTRAST.map(([title, rows], i) => (
              <div key={title} style={{ borderRadius: 24, padding: 32, background: i ? teal : "#FBF9F5", color: i ? "#F6F2EA" : ink, border: i ? 0 : "1px solid #DDD6CA", display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={{ ...eyebrow, color: i ? "#BFEBE2" : "#6B7674" }}>{title}</span>
                {rows.map((r) => (
                  <p key={r} style={{ margin: 0, fontSize: 18, lineHeight: 1.45, fontWeight: i ? 600 : 400, color: i ? "#FFFFFF" : muted }}>{r}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "0 40px 80px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", borderRadius: 32, background: teal, color: "#F6F2EA", padding: "clamp(40px, 6vw, 80px)", display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ ...eyebrow, color: "#BFEBE2" }}>Our mission</span>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(32px, 4.4vw, 56px)", lineHeight: 1.04, letterSpacing: "-0.03em", maxWidth: 900 }}>
            On a mission to help humanity live more healthy years of life.
          </h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "#D6ECE7", maxWidth: 620 }}>
            Aurea is a private health membership that shows where your health is heading and what to do about it. Founding members are invited first.
          </p>
          <div style={{ maxWidth: 560, display: "flex", flexDirection: "column", gap: 14 }}>{form("wl-founding-2", true)}</div>
        </div>
      </section>

      <SiteFooter joinHref="#join" />
    </>
  );
}
