"use client";

import { useEffect, useRef, useState } from "react";
import { MARKER_NOTES } from "@/lib/markerNotes";

/**
 * Scroll scene. Marker names float across a dark screen, with a card explaining one at a time.
 * As you scroll they shrink to points of light and gather into a ring around "One clear plan",
 * then lines join them up: every biomarker is read with the others.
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
// Lines across the ring. They join points that are far enough apart to show, and leave the middle clear for the words.
const LINKS = MARKERS.flatMap((_, k) => {
  const n = MARKERS.length;
  const at = (i: number) => [Math.cos((i / n) * Math.PI * 2) * 100, Math.sin((i / n) * Math.PI * 2) * 100].map((v) => v.toFixed(2));
  const [x1, y1] = at(k);
  return [0.12 + rand(k, 5) * 0.06, 0.2 + rand(k, 6) * 0.06].map((step) => {
    const [x2, y2] = at(k + Math.round(step * n));
    return { x1, y1, x2, y2 };
  });
});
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
  const words = useRef<HTMLDivElement>(null);
  const joined = useRef<HTMLParagraphElement>(null);
  const web = useRef<SVGSVGElement>(null);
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
      // The stage sticks part-way down tall screens, so count from where it sticks. Finish a little early to let the ring rest.
      const stick = parseFloat(getComputedStyle(st).top) || 0;
      const p = total > 0 ? clamp((stick - rect.top) / (total * 0.9)) : 0;
      const w = st.clientWidth;
      const h = st.clientHeight;
      const t = still ? 0 : performance.now() / 1000;
      const narrow = w < 640;
      const R = Math.min(w * 0.38, h * 0.32);
      const gather = ease(span(p, 0.08, 0.5));
      const spin = span(p, 0.12, 1) * Math.PI * 0.7;

      // Spread out on a loose grid, so no two names overlap. Phones show fewer names.
      const count = narrow ? 18 : n;
      const cols = narrow ? 3 : Math.max(5, Math.floor(w / 135));
      const cellW = (w * 0.94) / cols;
      const cellH = (h * 0.44) / Math.ceil(count / cols);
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
        const rr = R * (1 + (rand(i, 3) - 0.5) * 0.36 * (1 - span(p, 0.44, 0.6)));
        const x = sx + (Math.cos(a) * rr - sx) * gather;
        const y = sy + (Math.sin(a) * rr - sy) * gather;
        node.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        const [text, dot] = node.children as unknown as HTMLElement[];
        text.style.opacity = String(named ? label * (r < TOUR.length || node.ariaPressed === "true" ? 1 : 0.62 + 0.38 * rand(i, 4)) : 0);
        text.style.transform = `scale(${(0.35 + 0.65 * label).toFixed(3)})`;
        dot.style.opacity = String(named ? 1 - label : 0.7);
        node.style.pointerEvents = named && gather < 0.15 ? "auto" : "none";
        node.style.visibility = named || !narrow || gather > 0 ? "visible" : "hidden";
      });

      const early = 1 - span(p, 0.06, 0.18);
      fade(heading.current, early);
      fade(card.current, early);
      fade(ring.current, ease(span(p, 0.48, 0.62)));
      fade(words.current, ease(span(p, 0.48, 0.62)));
      const link = span(p, 0.6, 0.82);
      fade(joined.current, span(p, 0.64, 0.8));
      fade(web.current, link > 0 ? 1 : 0);
      if (web.current) {
        web.current.style.transform = `rotate(${spin.toFixed(4)}rad)`;
        web.current.style.strokeDashoffset = (1 - ease(link)).toFixed(3);
      }
      fade(caption.current, span(p, 0.72, 0.86));
      if (ring.current) ring.current.style.width = ring.current.style.height = `${R * 2}px`;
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
        <div ref={ring} className="mk-ring" style={hide}>
          <svg ref={web} viewBox="-100 -100 200 200" aria-hidden="true" style={hide}>
            {LINKS.map((l, i) => <line key={i} {...l} pathLength={1} />)}
          </svg>
        </div>
        <div ref={words} className="mk-words" style={hide}>
          <p>One clear plan</p>
          <p ref={joined} style={hide}>All your biomarkers,<br />all connected</p>
        </div>
        <div ref={caption} className="mk-caption" style={hide}>
          <a className="link" href="/biomarkers">See every biomarker</a>
        </div>
        <div ref={card} className="mk-note" aria-live={picked ? "polite" : "off"}>
          <div className="mk-top"><strong>{note.name}</strong><span>{note.area}</span></div>
          <p>{note.does}</p>
        </div>
      </div>
    </section>
  );
}
