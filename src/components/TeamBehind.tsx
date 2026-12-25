/* "The people behind Aurea" for the home page. Custom, not from the canvas: keep when regenerating.
   Describes the advisory board by area of expertise. Nobody is named, and nothing here says a seat is
   already filled: change the wording only when that is true and the person has agreed to be shown. */

const serif = "var(--font-fraunces), Georgia, serif";
const icon = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "#0B5D55", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const SEATS: { title: string; text: string; d: string[] }[] = [
  { title: "Clinical safety", text: "Senior doctors who set the standard every result and every piece of advice is held to.", d: ["M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z", "M9 12l2 2 4-4"] },
  { title: "Accuracy", text: "Measurement specialists who make sure a number can be trusted before you ever see it.", d: ["M12 3v3", "M12 18v3", "M3 12h3", "M18 12h3", "M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10z"] },
  { title: "Healthy ageing", text: "Researchers who study why some people stay well for longer, and what the rest of us can borrow.", d: ["M3 17c4 0 4-8 9-8s5 5 9-3", "M17 6h4v4"] },
  { title: "Heart, kidneys and hormones", text: "Specialists in the systems that change quietly, long before you'd notice.", d: ["M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"] },
  { title: "Genetics", text: "Scientists who read what you were born with, and explain what it does and doesn't mean.", d: ["M8 3c0 6 8 6 8 12s-8 6-8 6", "M16 3c0 6-8 6-8 12s8 6 8 6"] },
  { title: "Food, movement and mind", text: "The people who turn a result into something you can do on an ordinary Tuesday.", d: ["M5 19c0-8 5-13 14-14c0 9-5 14-13 14", "M5 21c1-5 4-8 8-10"] },
  { title: "Health technology", text: "Engineers and data scientists who test our technology for mistakes and for bias.", d: ["M5 5h14v10H5z", "M9 19h6", "M12 15v4", "M9 10l2 2 4-4"] },
  { title: "Privacy and ethics", text: "Advisers whose job is to argue for you whenever your information is involved.", d: ["M5 11h14v9H5z", "M8 11V7a4 4 0 0 1 8 0v4"] },
];

export function TeamBehind() {
  return (
    <section id="team" aria-labelledby="team-h" style={{ borderTop: "1px solid #E3DDD2" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "80px 40px", display: "flex", flexDirection: "column", gap: 44 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 72px", alignItems: "flex-end" }}>
          <div style={{ flex: "1 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>THE PEOPLE BEHIND AUREA</span>
            <h2 id="team-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(32px, 3.7vw, 54.4px)", lineHeight: 1.02 }}>
              Your health is more than one subject. <em style={{ color: "#0B5D55" }}>So is our team.</em>
            </h2>
          </div>
          <p style={{ flex: "1 1 380px", minWidth: 0, margin: 0, fontSize: 18, lineHeight: 1.6, color: "#4A5856" }}>
            Aurea is built by scientists, doctors and technology leaders. We&apos;re bringing together an advisory board around them, and every seat has one job: looking after a part of your health, or your trust.
          </p>
        </div>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))", gap: 16 }}>
          {SEATS.map((s) => (
            <li key={s.title} style={{ borderRadius: 24, background: "#FFFFFF", border: "1px solid #E3DDD2", padding: 28, display: "flex", flexDirection: "column", gap: 12 }}>
              <svg {...icon}>{s.d.map((d) => <path key={d} d={d} />)}</svg>
              <h3 style={{ margin: 0, fontFamily: serif, fontSize: 21, lineHeight: 1.15 }}>{s.title}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "#4A5856" }}>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
