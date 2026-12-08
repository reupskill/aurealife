"use client";
/* eslint-disable @next/next/no-html-link-for-pages */

import { useEffect, useRef } from "react";

/**
 * Scroll-driven scene for the Your biology page: biomarker names scattered
 * across the screen gather into a single ring as you scroll, and the ring
 * resolves into "One clear plan."
 */

const MARKERS = [
  "ApoB", "Lp(a)", "HbA1c", "hs-CRP", "Ferritin", "Vitamin D", "TSH", "Free T4", "Free T3", "Cortisol",
  "DHEA-S", "Testosterone", "SHBG", "Oestradiol", "LDL-C", "HDL-C", "Triglycerides", "Insulin", "HOMA-IR",
  "Glucose", "Uric acid", "eGFR", "Cystatin C", "Creatinine", "uACR", "ALT", "AST", "GGT", "ALP",
  "Albumin", "Bilirubin", "Haemoglobin", "MCV", "RDW", "Platelets", "WBC", "Neutrophils", "Lymphocytes",
  "B12", "Active B12", "Folate", "Homocysteine", "Magnesium", "Zinc", "Omega-3", "Iodine", "PTH",
  "Calcium", "Phosphate", "IGF-1", "Prolactin", "AMH", "PSA", "Fibrinogen", "NT-proBNP", "ApoA1",
  "Iron", "TIBC", "Sodium", "Potassium", "Anti-TPO", "C-peptide", "Fructosamine", "ESR", "CK",
  "G6PD", "APOL1", "CYP2C19", "Lead", "Aldosterone", "Renin", "Reticulocytes", "Bicarbonate", "Urea",
];
const HIGHLIGHT = new Set(["ApoB", "Lp(a)", "HbA1c", "hs-CRP", "Vitamin D", "Ferritin", "TSH", "Cortisol", "eGFR"]);

// Deterministic pseudo-random so server and client agree.
function rand(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export function MarkerConstellation() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pills = useRef<(HTMLSpanElement | null)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLParagraphElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const n = MARKERS.length;
    const scatter = MARKERS.map((_, i) => ({ x: rand(i, 1) * 2 - 1, y: rand(i, 2) * 2 - 1, d: rand(i, 3) }));

    const render = () => {
      frame = 0;
      const el = wrap.current;
      const st = stage.current;
      if (!el || !st) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = reduce ? 1 : clamp(-rect.top / Math.max(total, 1));
      const w = st.clientWidth;
      const h = st.clientHeight;
      const R = Math.min(w, h) * 0.2;
      const gather = ease(span(p, 0.12, 0.55));
      const spin = span(p, 0.4, 1) * Math.PI * 0.6;
      const t = performance.now() / 1000;

      pills.current.forEach((node, i) => {
        if (!node) return;
        const s = scatter[i];
        const drift = (1 - gather) * 6;
        const sx = s.x * w * 0.44 + Math.sin(t * 0.4 + i) * drift;
        const sy = s.y * h * 0.4 + h * 0.08 + Math.cos(t * 0.35 + i) * drift;
        const a = (((i * 29) % n) / n) * Math.PI * 2 + spin;
        const rx = Math.cos(a) * R;
        const ry = Math.sin(a) * R;
        const x = sx + (rx - sx) * gather;
        const y = sy + (ry - sy) * gather;
        const scale = 1 - gather * 0.82;
        node.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        node.style.opacity = String(0.55 + 0.45 * (1 - Math.abs(0.5 - s.d)) * (1 - gather * 0.3));
      });

      const show = ease(span(p, 0.5, 0.72));
      if (heading.current) heading.current.style.opacity = String(1 - ease(span(p, 0.15, 0.4)));
      if (ring.current) {
        ring.current.style.opacity = String(show);
        ring.current.style.width = ring.current.style.height = `${R * 2 + 28}px`;
      }
      if (center.current) center.current.style.opacity = String(show);
      if (caption.current) {
        const c = ease(span(p, 0.7, 0.88));
        caption.current.style.opacity = String(c);
        caption.current.style.transform = `translate(-50%, ${(1 - c) * 16}px)`;
        caption.current.style.top = `calc(50% + ${R + 48}px)`;
      }
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!reduce && visible && p < 0.6) frame = requestAnimationFrame(render);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={wrap} id="biology" aria-label="How your biomarkers come together" style={{ position: "relative", height: "320vh", background: "#0B1719" }}>
      <div ref={stage} style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(127,216,200,0.10), transparent 45%)" }} />
        <h2
          ref={heading}
          style={{ position: "absolute", top: "7vh", left: 0, right: 0, margin: "0 auto", maxWidth: 820, padding: "0 24px", textAlign: "center", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: 400, fontSize: "clamp(32px, 4vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#F6F2EA" }}
        >
          <span style={{ display: "block", marginBottom: 18, fontFamily: "var(--font-hanken), sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#7FD8C8" }}>NOTHING ARTIFICIAL</span>
          No single number tells <em style={{ color: "#7FD8C8" }}>your whole story.</em>
        </h2>
        <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%" }}>
          {MARKERS.map((m, i) => {
            const hi = HIGHLIGHT.has(m);
            return (
              <span
                key={m}
                ref={(node) => {
                  pills.current[i] = node;
                }}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  whiteSpace: "nowrap",
                  padding: hi ? "6px 14px" : "4px 10px",
                  borderRadius: 999,
                  fontSize: hi ? 14 : 12,
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  color: hi ? "#0E1E22" : "#CFE7E2",
                  background: hi ? "#7FD8C8" : "rgba(127,216,200,0.08)",
                  border: hi ? "1px solid #7FD8C8" : "1px solid rgba(127,216,200,0.28)",
                  willChange: "transform",
                }}
              >
                {m}
              </span>
            );
          })}
        </div>
        <div
          ref={ring}
          aria-hidden="true"
          style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", borderRadius: "50%", border: "1px solid rgba(127,216,200,0.45)", boxShadow: "0 0 80px rgba(127,216,200,0.18), inset 0 0 60px rgba(127,216,200,0.08)", opacity: 0 }}
        />
        <p
          ref={center}
          style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", margin: 0, textAlign: "center", fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "clamp(28px, 3.2vw, 44px)", letterSpacing: "-0.02em", color: "#F6F2EA", opacity: 0, whiteSpace: "nowrap" }}
        >
          One clear <em style={{ color: "#7FD8C8" }}>plan.</em>
        </p>
        <p
          ref={caption}
          style={{ position: "absolute", left: "50%", width: "min(560px, 88vw)", margin: 0, textAlign: "center", fontSize: "clamp(17px, 1.6vw, 21px)", lineHeight: 1.5, color: "#D6E2E0", opacity: 0 }}
        >
          Just biology, and what is already in your body. Aurea reads more than 120 biomarkers side by side, sees how they affect each other, and turns them into a few simple steps made for you.
          <a href="/biology" style={{ display: "block", marginTop: 20, color: "#7FD8C8", fontSize: 16, fontWeight: 500, textDecoration: "none" }}>
            Discover your biology →
          </a>
        </p>
      </div>
    </section>
  );
}
