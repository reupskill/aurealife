"use client";
/* Custom, not from the canvas: keep when regenerating. Landing page for the founding-member flyer (QR target).
   Picks up the flyer's idea: the mission first, then the vision, then why join now. Photos: nappy.co (free licence). */

import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { WaitlistForm } from "@/components/WaitlistForm";
import { useWaitlist } from "@/lib/canvas";

const ink = "#0E1E22";
const teal = "#0B5D55";
const gold = "#F2B56B";
const goldInk = "#A86A24";
const muted = "#4A5856";
const eyebrow = { fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" } as const;
const display = { margin: 0, fontWeight: 800, letterSpacing: "-0.035em" } as const;

const BELIEFS = [
  ["Ninety is a beginning.", "Not a finish line. We want your later years to be some of your best: clear, strong and full of life."],
  ["Health shouldn't be a surprise.", "Most problems build quietly for years before anyone notices. We want you to see what's coming long before it arrives."],
  ["Every year should be worth living.", "Adding years is not enough. The goal is more good years, with the people and the life you love."],
];

const GETS = [
  ["First to be invited", "Founding members are invited before doors open to anyone else."],
  ["Founding-member benefits", "You hear about your founding benefits first, and keep your place in line."],
  ["A place for someone you love", "Join for yourself, or reserve a place for a parent or partner."],
];

export function FoundingView() {
  const { joined, join, error } = useWaitlist("founding");

  return (
    <>
      <SiteNav joinHref="#join" />

      {/* 1. Hero: the same picture and line as the flyer, so a scan lands somewhere familiar. */}
      <section className="au-fd-hero" style={{ padding: "0 24px 24px" }}>
        <style>{`@media (max-width: 700px) { .au-fd-card { flex-direction: column; align-items: stretch !important; min-height: 0 !important; } .au-fd-card > img { position: relative !important; height: 440px !important; } .au-fd-shade { background: linear-gradient(180deg, rgba(14,30,34,0) 0, rgba(14,30,34,0) 300px, rgba(14,30,34,1) 440px) !important; } }`}</style>
        <div className="au-fd-card" style={{ position: "relative", maxWidth: 1400, margin: "0 auto", minHeight: "min(84svh, 860px)", borderRadius: 32, overflow: "hidden", color: "#FFFFFF", display: "flex", alignItems: "flex-end", background: ink }}>
          <img src="/img/mission-sky.jpg" alt="A woman smiling up at the sky by the sea" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "32% 0%", transform: "scaleX(-1)" }} />
          <div aria-hidden="true" className="au-fd-shade" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(14,30,34,.7) 0%, rgba(14,30,34,.25) 42%, rgba(14,30,34,0) 62%), linear-gradient(180deg, rgba(14,30,34,0) 45%, rgba(14,30,34,.85) 100%)" }} />
          <div style={{ position: "relative", width: "100%", padding: "clamp(28px, 5vw, 64px)", display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ ...eyebrow, color: gold }}>Our mission</span>
            <h1 style={{ ...display, fontSize: "clamp(46px, 7vw, 108px)", lineHeight: 0.96, maxWidth: 760 }}>More healthy years of life.</h1>
            <p style={{ margin: 0, fontSize: "clamp(17px, 1.5vw, 21px)", lineHeight: 1.5, color: "rgba(255,255,255,.86)", maxWidth: 600 }}>
              For all of humanity. We&apos;re building a future where living well to 90 and 100 is normal, and our founding members are building it with us.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6 }}>
              <a href="#join" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 30px", borderRadius: 999, background: gold, color: ink, textDecoration: "none", fontSize: 16, fontWeight: 700 }}>
                Become a founding member <span aria-hidden="true">→</span>
              </a>
              <a href="#vision" style={{ display: "inline-flex", alignItems: "center", minHeight: 56, padding: "0 26px", borderRadius: 999, border: "1px solid rgba(255,255,255,.55)", color: "#FFFFFF", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>
                Our vision
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The vision: the big picture they're buying into. */}
      <section id="vision" style={{ padding: "104px 40px 88px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "32px 80px", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ ...eyebrow, color: goldInk }}>The future we&apos;re building</span>
            <h2 style={{ ...display, fontSize: "clamp(38px, 5vw, 72px)", lineHeight: 1.0, color: ink }}>
              A world where 90 and 100 are <span style={{ color: teal }}>lived well.</span>
            </h2>
          </div>
          <div style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18, paddingTop: 8 }}>
            <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: ink }}>
              People are living longer than ever. But too many of those extra years are spent unwell, slowed down by problems that were building quietly long before anyone saw them.
            </p>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, color: muted }}>
              We believe that can change. Aurea is a private health membership that shows where your health is heading, and what to do about it, so the years ahead are strong, clear and yours to enjoy.
            </p>
          </div>
        </div>
      </section>

      {/* 3. What we believe. */}
      <section style={{ padding: "0 40px 104px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", columnGap: 40, borderTop: `1px solid ${ink}` }}>
          {BELIEFS.map(([t, d], i) => (
            <div key={t} style={{ padding: "32px 0 8px", display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: goldInk }}>0{i + 1}</span>
              <h3 style={{ ...display, fontSize: 28, lineHeight: 1.1, color: ink, letterSpacing: "-0.025em" }}>{t}</h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: muted, maxWidth: 380 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Picture band: the life we're working for. */}
      <section style={{ padding: "0 40px 104px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", position: "relative", borderRadius: 32, overflow: "hidden", minHeight: 540, display: "flex", alignItems: "flex-end", color: "#FFFFFF" }}>
          <img src="/img/mission-laughter.jpg" alt="Two women laughing together outdoors" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,30,34,0) 45%, rgba(14,30,34,.85) 100%)" }} />
          <p style={{ position: "relative", margin: 0, padding: "clamp(28px, 5vw, 56px)", ...display, fontSize: "clamp(30px, 4vw, 56px)", lineHeight: 1.05, maxWidth: 820 }}>
            Live long. Live well. <span style={{ color: gold }}>Together.</span>
          </p>
        </div>
      </section>

      {/* 5. Why join now, and the form. */}
      <section id="join" style={{ padding: "0 40px 96px", scrollMarginTop: 24 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", borderRadius: 32, background: teal, color: "#F6F2EA", padding: "clamp(32px, 6vw, 80px)", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22 }}>
            <span style={{ ...eyebrow, color: gold }}>Founding membership · By invitation</span>
            <h2 style={{ ...display, fontSize: "clamp(36px, 4.4vw, 60px)", lineHeight: 1.02 }}>Be part of it from day one.</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "#D6ECE7", maxWidth: 520 }}>
              We&apos;re opening to a small group of founding members first. Join the waitlist and we&apos;ll invite you personally.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 6 }}>
              {GETS.map(([t, d]) => (
                <div key={t} style={{ display: "flex", gap: 14 }}>
                  <span aria-hidden="true" style={{ flex: "none", width: 10, height: 10, marginTop: 8, borderRadius: 999, background: gold }} />
                  <div>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#FFFFFF" }}>{t}</p>
                    <p style={{ margin: "4px 0 0", fontSize: 16, lineHeight: 1.55, color: "#BFEBE2" }}>{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>Reserve your place</p>
            {joined ? (
              <p role="status" style={{ margin: 0, fontSize: 18, color: "#FFFFFF" }}>Almost there. Check your inbox to confirm your place.</p>
            ) : (
              <WaitlistForm id="wl-founding" onSubmit={join} dark={true} />
            )}
            {error ? <p role="alert" style={{ margin: 0, fontSize: 14, color: "#FFD7D2" }}>{error}</p> : null}
          </div>
        </div>
      </section>

      {/* 6. Close on the mission. */}
      <section style={{ padding: "0 40px 104px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <p style={{ ...display, fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: 1.1, color: ink, maxWidth: 860 }}>
            On a mission to help humanity live more healthy years of life.
          </p>
          <a href="#join" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 54, padding: "0 28px", borderRadius: 999, background: ink, color: "#F6F2EA", textDecoration: "none", fontSize: 16, fontWeight: 600 }}>
            Join the waitlist <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <SiteFooter joinHref="#join" />
    </>
  );
}
