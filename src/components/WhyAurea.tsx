/* "Why Aurea" section for the home page. Custom, not from the canvas: keep when regenerating. */

const serif = "var(--font-fraunces), Georgia, serif";

const REASONS = [
  {
    n: "01",
    t: "See what you can't feel",
    b: "Most of what steals healthy years starts quietly. We’ll show you what’s happening inside long before you’d ever notice it.",
  },
  {
    n: "02",
    t: "Every number in context",
    b: "We never judge a number on its own. Each one is read alongside the rest of you, and against over 24 million data points from our research.",
  },
  {
    n: "03",
    t: "Know exactly what to do",
    b: "No jargon, no guessing. Just a clear plan for how you eat, move and sleep, and it changes as you do.",
  },
  {
    n: "04",
    t: "Yours, and only yours",
    b: "Your membership is built around you, all year round. Your information stays private and in your hands.",
  },
];

export function WhyAurea() {
  return (
    <section id="why" aria-labelledby="why-h" style={{ maxWidth: 1320, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 56 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 72px", alignItems: "flex-end" }}>
        <div style={{ flex: "1 1 600px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>WHY AUREA</span>
          <h2 id="why-h" style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(32px, 3.7vw, 54.4px)", lineHeight: 1.02, letterSpacing: "-0.03em" }}>
            A check-up tells you about today. <em style={{ color: "#0B5D55" }}>We look after the years ahead.</em>
          </h2>
        </div>
        <p style={{ flex: "1 1 360px", minWidth: 0, margin: 0, fontSize: 18, lineHeight: 1.6, color: "#4A5856" }}>
          Most health care waits for something to go wrong. We’d rather help you long before it does.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
        {REASONS.map((r, i) => {
          const dark = i === 1;
          return (
            <div
              key={r.n}
              style={{
                borderRadius: 24,
                padding: 32,
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                background: dark ? "#0E1E22" : "#FFFFFF",
                color: dark ? "#F6F2EA" : "#0E1E22",
                border: dark ? "1px solid #0E1E22" : "1px solid #E3DDD2",
              }}
            >
              <span style={{ fontFamily: serif, fontSize: 26, color: dark ? "#7FD8C8" : "#0B5D55" }}>{r.n}</span>
              <h3 style={{ margin: "12px 0 0", minHeight: 60, fontFamily: serif, fontWeight: 400, fontSize: 26, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{r.t}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: dark ? "#B9C4C2" : "#4A5856" }}>{r.b}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
