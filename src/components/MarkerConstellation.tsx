"use client";
/* eslint-disable @next/next/no-html-link-for-pages */

import { useEffect, useRef, useState } from "react";
import { MARKER_NOTES } from "@/lib/markerNotes";

/**
 * Scroll-driven scene for the Your biology page: biomarker names scattered
 * across the screen gather into a single ring as you scroll, and the ring
 * resolves into "One clear plan." While the markers are scattered, a card shows what
 * each one does and where it is found: it tours the key markers on its own, and any
 * marker can be tapped.
 */

const MARKERS = MARKER_NOTES.map((m) => m.name);
const TOUR = ["ApoB", "HbA1c", "Vitamin D", "Ferritin", "hs-CRP", "TSH", "Cortisol", "eGFR", "Lp(a)"];
const HIGHLIGHT = new Set(TOUR);
// Order in which markers are shown: the tour first, then the rest.
const ORDER = [...TOUR, ...MARKERS.filter((m) => !HIGHLIGHT.has(m))];
const RANK = MARKERS.map((m) => ORDER.indexOf(m));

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
  const card = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(MARKERS.indexOf(TOUR[0]));
  const [picked, setPicked] = useState(false);

  // Gentle tour of the key markers until the visitor picks one.
  useEffect(() => {
    if (picked) return;
    const id = window.setInterval(() => {
      setSel((cur) => {
        const k = TOUR.indexOf(MARKERS[cur]);
        return MARKERS.indexOf(TOUR[(k + 1) % TOUR.length]);
      });
    }, 3200);
    return () => window.clearInterval(id);
  }, [picked]);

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
      const gather = ease(span(p, 0.32, 0.64));
      const spin = span(p, 0.5, 1) * Math.PI * 0.6;
      const t = performance.now() / 1000;

      // Scattered layout: a jittered grid, so no two markers overlap. Phones show fewer.
      const narrow = w < 640;
      const count = narrow ? 24 : n;
      const cols = narrow ? 3 : Math.max(5, Math.floor(w / 150));
      const rows = Math.ceil(count / cols);
      const areaTop = -h * 0.27;
      const cellW = (w * 0.92) / cols;
      const cellH = (h * (narrow ? 0.4 : 0.44)) / rows;

      pills.current.forEach((node, i) => {
        if (!node) return;
        const s = scatter[i];
        const r = RANK[i];
        const shown = r < count;
        const cell = (r * 17) % count;
        const col = cell % cols;
        const row = Math.floor(cell / cols);
        const drift = (1 - gather) * 4;
        const sx = shown ? -w * 0.46 + (col + 0.5) * cellW + s.x * cellW * 0.16 + Math.sin(t * 0.4 + i) * drift : s.x * w * 0.3;
        const sy = shown ? areaTop + (row + 0.5) * cellH + s.y * cellH * 0.14 + Math.cos(t * 0.35 + i) * drift : s.y * h * 0.2;
        const a = (((i * 29) % n) / n) * Math.PI * 2 + spin;
        const rx = Math.cos(a) * R;
        const ry = Math.sin(a) * R;
        const x = sx + (rx - sx) * gather;
        const y = sy + (ry - sy) * gather;
        const scale = 1 - gather * 0.82;
        node.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        const base = 0.6 + 0.4 * (1 - Math.abs(0.5 - s.d)) * (1 - gather * 0.3);
        node.style.opacity = String(shown ? base : base * gather);
        node.style.pointerEvents = shown && gather < 0.3 ? "auto" : "none";
      });

      const show = ease(span(p, 0.6, 0.78));
      if (heading.current) heading.current.style.opacity = String(1 - ease(span(p, 0.3, 0.46)));
      if (ring.current) {
        ring.current.style.opacity = String(show);
        ring.current.style.width = ring.current.style.height = `${R * 2 + 28}px`;
      }
      if (center.current) center.current.style.opacity = String(show);
      if (caption.current) {
        const c = ease(span(p, 0.76, 0.92));
        caption.current.style.opacity = String(c);
        caption.current.style.transform = `translate(-50%, ${(1 - c) * 16}px)`;
        caption.current.style.top = `calc(50% + ${R + 48}px)`;
      }
      if (card.current) {
        const k = 1 - ease(span(p, 0.26, 0.38));
        card.current.style.opacity = String(k);
        card.current.style.pointerEvents = k > 0.5 ? "auto" : "none";
      }
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!reduce && visible && p < 0.7) frame = requestAnimationFrame(render);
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
    <section ref={wrap} id="biology" aria-label="How your biomarkers come together" style={{ position: "relative", height: "360vh", background: "#0B1719" }}>
      <div ref={stage} style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(127,216,200,0.10), transparent 45%)" }} />
        <h2
          ref={heading}
          style={{ position: "absolute", top: "7vh", left: 0, right: 0, margin: "0 auto", maxWidth: 820, padding: "0 24px", textAlign: "center", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: 400, fontSize: "clamp(25.6px, 3.2vw, 44.8px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#F6F2EA" }}
        >
          <span style={{ display: "block", marginBottom: 18, fontFamily: "var(--font-hanken), sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#7FD8C8" }}>NOTHING ARTIFICIAL</span>
          No single number tells <em style={{ color: "#7FD8C8" }}>your whole story.</em>
        </h2>
        <div style={{ position: "absolute", left: "50%", top: "50%" }}>
          {MARKERS.map((m, i) => {
            const on = i === sel;
            const hi = HIGHLIGHT.has(m) || on;
            return (
              <button
                type="button"
                key={m}
                aria-pressed={on}
                aria-label={`${m}: what it does and where it is found`}
                onClick={() => {
                  setSel(i);
                  setPicked(true);
                }}
                className="mk-pill"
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
                  fontFamily: "inherit",
                  cursor: "pointer",
                  color: on ? "#0E1E22" : hi ? "#0E1E22" : "#CFE7E2",
                  background: on ? "#F6F2EA" : hi ? "#7FD8C8" : "rgba(127,216,200,0.08)",
                  border: on ? "1px solid #F6F2EA" : hi ? "1px solid #7FD8C8" : "1px solid rgba(127,216,200,0.28)",
                  boxShadow: on ? "0 0 0 6px rgba(246,242,234,0.15), 0 0 40px rgba(127,216,200,0.45)" : "none",
                  zIndex: on ? 2 : 1,
                  willChange: "transform",
                }}
              >
                {m}
              </button>
            );
          })}
        </div>
        <div
          ref={card}
          role="status"
          aria-live="polite"
          style={{ position: "absolute", zIndex: 3, left: "50%", bottom: "4vh", transform: "translateX(-50%)", width: "min(480px, 90vw)", padding: "20px 22px", borderRadius: 20, background: "rgba(10,22,24,0.9)", border: "1px solid rgba(127,216,200,0.35)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", color: "#F6F2EA", boxShadow: "0 30px 60px -30px rgba(0,0,0,0.6)" }}
        >
          <div key={MARKERS[sel]} className="mk-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <strong style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.01em" }}>{MARKER_NOTES[sel].name}</strong>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7FD8C8" }}>{MARKER_NOTES[sel].area}</span>
            </div>
            <dl style={{ margin: "12px 0 0", display: "grid", gap: 10, fontSize: 14.5, lineHeight: 1.5 }}>
              <div>
                <dt style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", color: "#9FB5B1" }}>WHAT IT DOES</dt>
                <dd style={{ margin: "2px 0 0", color: "#E4EEEC" }}>{MARKER_NOTES[sel].does}</dd>
              </div>
              <div>
                <dt style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", color: "#9FB5B1" }}>WHERE IT&apos;S FOUND</dt>
                <dd style={{ margin: "2px 0 0", color: "#E4EEEC" }}>{MARKER_NOTES[sel].where}</dd>
              </div>
            </dl>
          </div>
          <p style={{ margin: "14px 0 0", display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, color: "#9FB5B1" }}>
            <span>{picked ? "Tap another marker to compare." : "Tap any marker to learn about it."}</span>
            <a href="/biomarkers" style={{ color: "#7FD8C8", textDecoration: "none", fontWeight: 600, whiteSpace: "nowrap" }}>All markers →</a>
          </p>
        </div>
        <div
          ref={ring}
          aria-hidden="true"
          style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", borderRadius: "50%", border: "1px solid rgba(127,216,200,0.45)", boxShadow: "0 0 80px rgba(127,216,200,0.18), inset 0 0 60px rgba(127,216,200,0.08)", opacity: 0 }}
        />
        <p
          ref={center}
          style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", margin: 0, textAlign: "center", fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "clamp(22.4px, 2.6vw, 35.2px)", letterSpacing: "-0.02em", color: "#F6F2EA", opacity: 0, whiteSpace: "nowrap" }}
        >
          One clear <em style={{ color: "#7FD8C8" }}>plan.</em>
        </p>
        <p
          ref={caption}
          style={{ position: "absolute", left: "50%", width: "min(560px, 88vw)", margin: 0, textAlign: "center", fontSize: "clamp(17px, 1.6vw, 21px)", lineHeight: 1.5, color: "#D6E2E0", opacity: 0 }}
        >
          There’s nothing artificial here, just your own biology. We track more than 150 markers, choose the ones that matter for you, see how they affect each other, and turn them into a few simple steps made for you.
          <a href="/biology" style={{ display: "block", marginTop: 20, color: "#7FD8C8", fontSize: 16, fontWeight: 500, textDecoration: "none" }}>
            Discover your biology →
          </a>
        </p>
      </div>
    </section>
  );
}
