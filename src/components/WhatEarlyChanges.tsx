/* "What early changes" section for the home page: Aurea's three objectives
   (lower cost of care, easier access, more productive years). Custom, not from
   the canvas: keep when regenerating. Member-facing, so no market stats and no
   outcome claims; the sourced numbers live in the investor evidence doc. */

const serif = "var(--font-fraunces), Georgia, serif";

const OUTCOMES = [
  {
    k: "Less to pay",
    t: "Caught early, it costs less",
    b: "A condition found early is usually simpler and far cheaper to treat than one found late. Knowing first protects your health and your savings.",
  },
  {
    k: "Easier to reach",
    t: "Care that comes to you",
    b: "You don’t need to chase appointments or wait for symptoms to know where you stand. We bring the full picture to you, and point you to the right care when you need it.",
  },
  {
    k: "More good years",
    t: "Keep doing what you love",
    b: "Health looked after early keeps you working, building and showing up for the people you love, instead of losing weeks to illness later.",
  },
];

export function WhatEarlyChanges() {
  return (
    <section aria-labelledby="early-h" style={{ background: "#FBF9F5", borderTop: "1px solid #E3DDD2", borderBottom: "1px solid #E3DDD2" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 48 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 72px", alignItems: "flex-end" }}>
          <div style={{ flex: "1 1 600px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>WHAT EARLY CHANGES</span>
            <h2 id="early-h" style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(32px, 3.7vw, 54.4px)", lineHeight: 1.02, letterSpacing: "-0.03em" }}>
              Found early, health costs less. <em style={{ color: "#0B5D55" }}>And gives you more good years.</em>
            </h2>
          </div>
          <p style={{ flex: "1 1 360px", minWidth: 0, margin: 0, fontSize: 18, lineHeight: 1.6, color: "#4A5856" }}>
            Most serious conditions are quiet for years. Found early, they’re simpler, cheaper and easier to live with. That’s why we start before anything feels wrong.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "0 40px" }}>
          {OUTCOMES.map((o) => (
            <div key={o.k} style={{ padding: "32px 32px 8px 0", borderTop: "1px solid #DDD6CA", display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", color: "#0B5D55" }}>{o.k.toUpperCase()}</span>
              <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 29, lineHeight: 1.05 }}>{o.t}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#4A5856", maxWidth: 360 }}>{o.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
