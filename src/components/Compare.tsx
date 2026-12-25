/* Visual comparison: fitness tracker vs routine check-up vs Aurea. Custom, not from the canvas. */

type Col = {
  key: "tracker" | "checkup" | "aurea";
  label: string;
  sees: string;
  dots: number;
  when: string;
  get: string;
  who: string;
  people: string[];
  info: string;
};

const COLS: Col[] = [
  {
    key: "tracker",
    label: "Your fitness tracker",
    sees: "Movement, sleep and heart rate",
    dots: 3,
    when: "Today",
    get: "Scores and streaks",
    who: "An algorithm",
    people: ["An algorithm"],
    info: "In one app",
  },
  {
    key: "checkup",
    label: "A routine check-up",
    sees: "A handful of numbers",
    dots: 10,
    when: "When something already feels wrong",
    get: "“Come back if it’s worse”",
    who: "A busy doctor, for a few minutes",
    people: ["A busy doctor"],
    info: "Scattered on paper",
  },
  {
    key: "aurea",
    label: "Aurea",
    sees: "150+ markers we can track, from your heart to your genes, chosen for you",
    dots: 100,
    when: "Years ahead, and all year round",
    get: "A clear plan, and people to help you follow it",
    who: "Scientists, doctors and technology, together",
    people: ["Scientists", "Doctors", "Tech"],
    info: "Private, and yours",
  },
];

const serif = "var(--font-fraunces), Georgia, serif";

function Dots({ n, dark }: { n: number; dark: boolean }) {
  const on = dark ? "#7FD8C8" : "#0B5D55";
  const off = dark ? "rgba(246,242,234,0.1)" : "#ECE7DE";
  return (
    <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(20, 1fr)", gap: 4, maxWidth: 260 }}>
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} style={{ aspectRatio: "1", borderRadius: "50%", background: i < n ? on : off, boxShadow: dark && i < n ? "0 0 6px rgba(127,216,200,0.55)" : "none" }} />
      ))}
    </div>
  );
}

function Timeline({ k, dark }: { k: Col["key"]; dark: boolean }) {
  const track = dark ? "rgba(246,242,234,0.12)" : "#ECE7DE";
  const on = dark ? "#7FD8C8" : "#0B5D55";
  const muted = dark ? "#8FA3A0" : "#8A9492";
  return (
    <div aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 260 }}>
      <div style={{ position: "relative", height: 8, borderRadius: 8, background: track }}>
        {k === "tracker" ? <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "12%", borderRadius: 8, background: on }} /> : null}
        {k === "checkup" ? (
          <span style={{ position: "absolute", left: "72%", top: -4, width: 16, height: 16, borderRadius: "50%", background: "#C9A24B", border: "3px solid #FFFFFF" }} />
        ) : null}
        {k === "aurea" ? <span style={{ position: "absolute", inset: 0, borderRadius: 8, background: `linear-gradient(90deg, ${on}, #12A28F)`, boxShadow: "0 0 12px rgba(127,216,200,0.5)" }} /> : null}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: muted }}>
        <span>Now</span>
        <span>Years ahead</span>
      </div>
    </div>
  );
}

function term(dark: boolean): React.CSSProperties {
  return { fontSize: 10.5, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: dark ? "#7FD8C8" : "#6B7674" };
}

function Block({ title, dark, children, minH }: { title: string; dark: boolean; children: React.ReactNode; minH: number }) {
  return (
    <div className="cmp-block" style={{ display: "flex", flexDirection: "column", gap: 14, padding: "26px 0", borderTop: `1px solid ${dark ? "rgba(246,242,234,0.14)" : "#ECE7DE"}`, minHeight: minH }}>
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: dark ? "#7FD8C8" : "#6B7674" }}>{title}</span>
      {children}
    </div>
  );
}

export function Compare() {
  return (
    <div className="au-compare" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20, alignItems: "stretch" }}>
      {COLS.map((c) => {
        const dark = c.key === "aurea";
        const text = dark ? "#F6F2EA" : "#3E4C4A";
        return (
          <section
            key={c.key}
            aria-label={c.label}
            style={{
              borderRadius: 28,
              padding: "36px 32px 8px",
              background: dark ? "radial-gradient(120% 80% at 50% 0%, #163A3A 0%, #0E1E22 60%)" : "#FFFFFF",
              border: dark ? "1px solid #1F3B3C" : "1px solid #E3DDD2",
              color: text,
              boxShadow: dark ? "0 30px 80px -30px rgba(11,93,85,0.55)" : "none",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingBottom: 22, minHeight: 62 }}>
              <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 24, letterSpacing: "-0.02em", color: dark ? "#F6F2EA" : "#0E1E22" }}>{c.label}</h3>
              {dark ? (
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", padding: "6px 12px", borderRadius: 999, background: "rgba(127,216,200,0.14)", color: "#7FD8C8" }}>THE WHOLE STORY</span>
              ) : null}
            </div>

            <Block title="What it sees" dark={dark} minH={212}>
              <Dots n={c.dots} dark={dark} />
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{c.sees}</p>
            </Block>

            <Block title="When it helps" dark={dark} minH={158}>
              <Timeline k={c.key} dark={dark} />
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{c.when}</p>
            </Block>

            <dl style={{ margin: 0, padding: "22px 0 24px", borderTop: `1px solid ${dark ? "rgba(246,242,234,0.14)" : "#ECE7DE"}`, display: "grid", gridTemplateColumns: "84px 1fr", rowGap: 16, columnGap: 16, alignItems: "baseline" }}>
              <dt style={term(dark)}>You get</dt>
              <dd style={{ margin: 0, fontFamily: serif, fontSize: 18, lineHeight: 1.3, color: dark ? "#F6F2EA" : "#0E1E22" }}>{c.get}</dd>
              <dt style={term(dark)}>Behind it</dt>
              <dd style={{ margin: 0, display: "flex", flexWrap: "wrap", gap: 6 }}>
                {c.people.map((p) => (
                  <span key={p} style={{ fontSize: 12, padding: "3px 9px", borderRadius: 999, border: `1px solid ${dark ? "rgba(127,216,200,0.4)" : "#E3DDD2"}`, color: dark ? "#7FD8C8" : "#3E4C4A" }}>
                    {p}
                  </span>
                ))}
              </dd>
              <dt style={term(dark)}>Your data</dt>
              <dd style={{ margin: 0, fontSize: 15, lineHeight: 1.45 }}>{c.info}</dd>
            </dl>
          </section>
        );
      })}
    </div>
  );
}
