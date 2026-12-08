/* "Why Aurea" section for the home page. Custom, not from the canvas: keep when regenerating. */

const serif = "var(--font-fraunces), Georgia, serif";

const REASONS = [
  {
    n: "01",
    t: "See what you can't feel",
    b: "The problems that steal healthy years build quietly for a long time. Aurea shows you what is happening inside, long before it turns into symptoms.",
  },
  {
    n: "02",
    t: "Read as a whole, not in pieces",
    b: "Every result is read alongside the rest, and against more than 24 million data points from our research. Nothing important is looked at alone.",
  },
  {
    n: "03",
    t: "Know exactly what to do",
    b: "No jargon and no guesswork. A clear, personal plan for food, movement and sleep that changes as you do.",
  },
  {
    n: "04",
    t: "Private, premium, yours",
    b: "A membership built around you, all year round. Your information stays private, and always in your hands.",
  },
];

export function WhyAurea() {
  return (
    <section id="why" aria-labelledby="why-h" style={{ maxWidth: 1320, margin: "0 auto", padding: "120px 40px", display: "flex", flexDirection: "column", gap: 56 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 72px", alignItems: "flex-end" }}>
        <div style={{ flex: "1 1 600px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>WHY AUREA</span>
          <h2 id="why-h" style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(40px, 4.6vw, 68px)", lineHeight: 1.02, letterSpacing: "-0.03em" }}>
            Not another check-up. <em style={{ color: "#0B5D55" }}>A lifelong view of you.</em>
          </h2>
        </div>
        <p style={{ flex: "1 1 360px", minWidth: 0, margin: 0, fontSize: 18, lineHeight: 1.6, color: "#4A5856" }}>
          Most health care waits for something to go wrong. Aurea is built for the years before that, so you can stay well for longer.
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
              <span style={{ fontFamily: serif, fontSize: 30, color: dark ? "#7FD8C8" : "#0B5D55" }}>{r.n}</span>
              <h3 style={{ margin: "12px 0 0", minHeight: 60, fontFamily: serif, fontWeight: 400, fontSize: 26, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{r.t}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: dark ? "#B9C4C2" : "#4A5856" }}>{r.b}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
