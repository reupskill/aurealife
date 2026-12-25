"use client";

import { useEffect, useRef, useState } from "react";
import { MARKER_NOTES } from "@/lib/markerNotes";

/**
 * Scroll scene. Marker names float across a dark screen, with a card explaining one at a time.
 * As you scroll they shrink to points of light and gather into a ring around "One clear plan".
 * The ring then becomes the circle of the Aurea mark, and the view moves in on it.
 */

const MARKERS = MARKER_NOTES.map((m) => m.name);
const TOUR = ["ApoB", "HbA1c", "Vitamin D", "Ferritin", "hs-CRP", "TSH", "Cortisol", "eGFR", "Lp(a)"];
const KEY = new Set(TOUR);
const ORDER = [...TOUR, ...MARKERS.filter((m) => !KEY.has(m))];
const RANK = MARKERS.map((m) => ORDER.indexOf(m));

// Fixed "random" offsets, so the server and the browser agree.
function rand(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

function fade(node: HTMLElement | SVGElement | null, value: number) {
  if (!node) return;
  node.style.opacity = value.toFixed(3);
  node.style.visibility = value > 0 ? "visible" : "hidden";
}

export function MarkerConstellation() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pills = useRef<(HTMLButtonElement | null)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLParagraphElement>(null);
  const mark = useRef<SVGSVGElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(MARKERS.indexOf(TOUR[0]));
  const [picked, setPicked] = useState(false);

  // Moves through the key markers until the visitor picks one.
  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setSel((cur) => MARKERS.indexOf(TOUR[(TOUR.indexOf(MARKERS[cur]) + 1) % TOUR.length]));
    }, 3200);
    return () => window.clearInterval(id);
  }, [picked]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = MARKERS.length;
    let frame = 0;
    const render = () => {
      frame = 0;
      const el = wrap.current;
      const st = stage.current;
      if (!el || !st) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - st.offsetHeight;
      const p = total > 0 ? clamp(-rect.top / total) : 0;
      const w = st.clientWidth;
      const h = st.clientHeight;
      const t = still ? 0 : performance.now() / 1000;
      const narrow = w < 640;
      const R = Math.min(w * 0.32, h * 0.21);
      const gather = ease(span(p, 0.2, 0.5));
      const spin = span(p, 0.2, 0.72) * Math.PI * 0.7;
      const zoom = ease(span(p, 0.72, 0.92));
      const dots = 1 - span(p, 0.7, 0.78);

      // Spread out on a loose grid, so no two names overlap. Phones show fewer names.
      const count = narrow ? 24 : n;
      const cols = narrow ? 3 : Math.max(5, Math.floor(w / 150));
      const cellW = (w * 0.94) / cols;
      const cellH = (h * (narrow ? 0.42 : 0.46)) / Math.ceil(count / cols);
      const label = 1 - span(gather, 0.3, 0.75);

      pills.current.forEach((node, i) => {
        if (!node) return;
        const r = RANK[i];
        const named = r < count;
        const cell = (r * 37) % count;
        const drift = (1 - gather) * 5;
        const sx = named
          ? -w * 0.47 + ((cell % cols) + 0.5) * cellW + (rand(i, 1) * 2 - 1) * cellW * 0.16 + Math.sin(t * 0.45 + i) * drift
          : (rand(i, 1) * 2 - 1) * w * 0.46;
        const sy = named
          ? -h * 0.29 + (Math.floor(cell / cols) + 0.5) * cellH + (rand(i, 2) * 2 - 1) * cellH * (narrow ? 0.06 : 0.16) + Math.cos(t * 0.4 + i * 1.7) * drift
          : -h * 0.29 + rand(i, 2) * h * 0.44;
        const a = (((i * 29) % n) / n) * Math.PI * 2 + spin;
        // Points settle from a loose band onto one clean circle.
        const rr = R * (1 + (rand(i, 3) - 0.5) * 0.36 * (1 - span(p, 0.46, 0.6)));
        const x = sx + (Math.cos(a) * rr - sx) * gather;
        const y = sy + (Math.sin(a) * rr - sy) * gather;
        node.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        const [text, dot] = node.children as unknown as HTMLElement[];
        text.style.opacity = String(named ? label * (r < TOUR.length || node.ariaPressed === "true" ? 1 : 0.62 + 0.38 * rand(i, 4)) : 0);
        text.style.transform = `scale(${(0.35 + 0.65 * label).toFixed(3)})`;
        dot.style.opacity = String((named ? 1 - label : 0.7) * dots);
        node.style.pointerEvents = named && gather < 0.15 ? "auto" : "none";
        node.style.visibility = dots > 0 && (named || !narrow || gather > 0) ? "visible" : "hidden";
      });

      const early = 1 - span(p, 0.16, 0.28);
      fade(heading.current, early);
      fade(card.current, early);
      fade(ring.current, ease(span(p, 0.5, 0.6)) * (1 - span(p, 0.7, 0.76)));
      fade(words.current, ease(span(p, 0.52, 0.6)) * (1 - span(p, 0.66, 0.71)));
      fade(mark.current, span(p, 0.7, 0.77));
      fade(caption.current, span(p, 0.88, 0.96));
      if (ring.current) ring.current.style.width = ring.current.style.height = `${R * 2}px`;
      if (mark.current) {
        // The mark's own circle has a radius of 44 in a 120 box, centred 4 below the middle.
        const size = (R * 2 * 120) / 88;
        const grow = Math.min(0.42, (w * 0.98) / size - 1);
        const lift = -h * 0.09 * zoom;
        mark.current.style.width = mark.current.style.height = `${size}px`;
        mark.current.style.transform = `translate(-50%, calc(-50% + ${(lift - (size * 4) / 120).toFixed(1)}px)) scale(${(1 + zoom * grow).toFixed(3)})`;
      }
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!still && visible && gather < 1) frame = requestAnimationFrame(render);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const note = MARKER_NOTES[sel];
  const hide = { opacity: 0, visibility: "hidden" } as const;

  return (
    <section ref={wrap} id="biology" className="mk pine" aria-labelledby="mk-h">
      <div ref={stage} className="mk-stage">
        <h2 id="mk-h" ref={heading} className="d2 mk-head">No single number tells your whole story</h2>
        <div className="mk-mid">
          {MARKERS.map((m, i) => (
            <button
              key={m}
              type="button"
              ref={(node) => { pills.current[i] = node; }}
              aria-pressed={i === sel}
              className={KEY.has(m) ? "mk-pill mk-key" : "mk-pill"}
              onClick={() => { setSel(i); setPicked(true); }}
            >
              <span>{m}</span>
              <i aria-hidden="true" style={{ opacity: 0 }} />
            </button>
          ))}
        </div>
        <div ref={ring} className="mk-ring" style={hide} />
        <p ref={words} className="mk-words" style={hide}>One clear plan</p>
        <svg ref={mark} className="mk-mark" viewBox="0 0 120 120" role="img" aria-label="Aurea" style={hide}>
          <path d="M75.05 22.65 A44 44 0 1 1 44.95 22.65" fill="none" stroke="#F2F7F6" strokeWidth="7" strokeLinecap="round" />
          <path d="M34 92 L60 36 L86 92" fill="none" stroke="#F2F7F6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="20" r="6.5" fill="#4FE3CB" />
        </svg>
        <div ref={caption} className="mk-caption" style={hide}>
          <p>We read more than 150 markers side by side, see how they affect each other, and turn them into a few simple steps made for you.</p>
          <a className="link" href="/biomarkers">See what we track</a>
        </div>
        <div ref={card} className="mk-note" aria-live={picked ? "polite" : "off"}>
          <div className="mk-top"><strong>{note.name}</strong><span>{note.area}</span></div>
          <p>{note.does}</p>
          <p className="fine">{note.where}</p>
        </div>
      </div>
    </section>
  );
}
