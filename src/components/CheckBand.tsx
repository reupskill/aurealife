/* Invitation to the Healthy Years Check on the home page. Custom, not from the canvas: keep when regenerating. */

const serif = "var(--font-fraunces), Georgia, serif";

export function CheckBand() {
  return (
    <section aria-labelledby="check-h" style={{ maxWidth: 1320, margin: "0 auto", padding: "64px 40px 0" }}>
      <div style={{ borderRadius: 28, background: "#E4EFEB", padding: "clamp(28px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "28px 56px" }}>
        <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 id="check-h" style={{ margin: 0, fontFamily: serif, fontSize: "clamp(28px, 3vw, 44px)", lineHeight: 1.05 }}>
            Not sure where to start? <em style={{ color: "#0B5D55" }}>Start with how you live.</em>
          </h2>
          <p style={{ margin: 0, maxWidth: 560, fontSize: 17, lineHeight: 1.6, color: "#3E4C4A" }}>
            Take the Healthy Years Check. Twelve quick questions, a simple read on how you&apos;re doing, and simple things you can do next. Your answers never leave your device.
          </p>
        </div>
        <a href="/health-check" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 54, padding: "0 28px", borderRadius: "999px", background: "#0B5D55", color: "#FFFFFF", textDecoration: "none", fontSize: 16, fontWeight: 600 }}>
          Take the free check <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
