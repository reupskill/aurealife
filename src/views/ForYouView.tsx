"use client";

/* eslint-disable @next/next/no-img-element */
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { HealthCheck } from "@/components/HealthCheck";
import { EmailGate, Em, eyebrow, h1, h2, lede, paper, wrap, cream, ink } from "@/components/lead";
import { site } from "@/lib/site";

const REASONS = [
  {
    t: "Feeling fine isn't the same as being fine.",
    b: "Blood pressure, blood sugar and kidney function can drift for years before you feel a thing. By the time symptoms arrive, the change has usually been building for a long time.",
  },
  {
    t: "One number on its own tells you very little.",
    b: "A result read in isolation can look normal while the bigger pattern says otherwise. Your body is connected, so the way to read it should be too.",
  },
  {
    t: "The best time to act is while it's still easy.",
    b: "Most of what shortens healthy years can be slowed or turned around when it's caught early, often with small changes to how you eat, move and sleep.",
  },
];

export function ForYouView() {
  return (
    <>
      <SiteNav joinHref="#join" />

      <header style={{ ...wrap, paddingTop: 40, paddingBottom: 96, display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <div style={{ flex: "1 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 28 }}>
          <span style={eyebrow}>For you</span>
          <h1 style={h1}>
            Feeling fine is a start. <Em>Knowing is better.</Em>
          </h1>
          <p style={lede}>
            Aurea is a private membership for people who want many more good years, and want to see them coming. Start with a two-minute check on where you stand today.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href="#check" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 26px", borderRadius: 999, background: ink, color: cream, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
              Take the Healthy Years Check
            </a>
            <a href="#join" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 26px", borderRadius: 999, border: `1px solid ${ink}`, color: ink, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
              Join the waitlist
            </a>
          </div>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: 0, borderRadius: 28, overflow: "hidden", aspectRatio: "4 / 5", maxHeight: 620 }}>
          <img src="/img/portrait.jpg" alt="A woman in her fifties smiling at home in soft morning light" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      </header>

      <section id="check" style={{ background: paper, borderTop: "1px solid #ECE7DE", borderBottom: "1px solid #ECE7DE", scrollMarginTop: 0 }}>
        <div style={{ ...wrap, paddingTop: 96, paddingBottom: 96, display: "flex", flexWrap: "wrap", gap: 56 }}>
          <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={eyebrow}>Free · 2 minutes</span>
            <h2 style={h2}>
              The Healthy Years <Em>Check</Em>
            </h2>
            <p style={{ ...lede, fontSize: 17 }}>
              Twelve questions about your history and habits, scored across your heart, blood sugar, kidneys and recovery. You&apos;ll leave with a score and three things worth doing this month.
            </p>
          </div>
          <div style={{ flex: "1 1 560px", minWidth: 0 }}>
            <HealthCheck source="for-you-check" />
          </div>
        </div>
      </section>

      <section style={{ ...wrap, paddingTop: 112, paddingBottom: 112, display: "flex", flexDirection: "column", gap: 56 }}>
        <h2 style={{ ...h2, maxWidth: 760 }}>
          Why people join Aurea <Em>before</Em> anything is wrong.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
          {REASONS.map((r, i) => (
            <div key={r.t} style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 24, borderTop: "1px solid #DDD6CA" }}>
              <span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: 28, color: "#0B5D55" }}>0{i + 1}</span>
              <h3 style={{ margin: 0, fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: 400, fontSize: 26, lineHeight: 1.2 }}>{r.t}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#4A5856" }}>{r.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="join" style={{ background: "#0E1E22", color: cream, scrollMarginTop: 0 }}>
        <div style={{ ...wrap, paddingTop: 104, paddingBottom: 104, display: "flex", flexWrap: "wrap", gap: 48, alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ ...eyebrow, color: "#8FD3C6" }}>Early access</span>
            <h2 style={{ ...h2, color: cream }}>
              More healthy years <em style={{ fontStyle: "italic", color: "#8FD3C6" }}>start with knowing.</em>
            </h2>
            <p style={{ margin: 0, fontSize: 17, color: "#C9D3D1" }}>
              Join {site.waitlistCount} people already on the list. {site.priceLine}
            </p>
          </div>
          <div style={{ flex: "1 1 420px" }}>
            <EmailGate source="for-you" cta="Join the waitlist" dark note="We'll only email you about early access." />
          </div>
        </div>
      </section>

      <SiteFooter joinHref="#join" />
    </>
  );
}
