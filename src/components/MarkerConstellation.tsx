"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { MARKER_NOTES } from "@/lib/markerNotes";

/**
 * Scroll scene. The markers start spread out, with a card explaining one at a time. As you
 * scroll they gather into a ring, "One clear plan" appears, and the view moves in through
 * the ring until the Aurea logo fills the middle of the screen.
 */

const MARKERS = MARKER_NOTES.map((m) => m.name);
const TOUR = ["ApoB", "HbA1c", "Vitamin D", "Ferritin", "hs-CRP", "TSH", "Cortisol", "eGFR", "Lp(a)"];
const KEY = new Set(TOUR);
const RANK = MARKERS.map((m) => [...TOUR, ...MARKERS.filter((x) => !KEY.has(x))].indexOf(m));

// Fixed "random" offsets, so the server and the browser agree.
function rand(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export function MarkerConstellation() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pills = useRef<(HTMLButtonElement | null)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(MARKERS.indexOf(TOUR[0]));
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setSel((cur) => MARKERS.indexOf(TOUR[(TOUR.indexOf(MARKERS[cur]) + 1) % TOUR.length]));
    }, 3200);
    return () => window.clearInterval(id);
  }, [picked]);

  useEffect(() => {
    let frame = 0;
    const render = () => {
      frame = 0;
      const el = wrap.current;
      const st = stage.current;
      if (!el || !st) return;
      const total = el.offsetHeight - st.offsetHeight;
      const p = total > 0 ? clamp(-el.getBoundingClientRect().top / total) : 0;
      const w = st.clientWidth;
      const h = st.clientHeight;
      const narrow = w < 640;
      const R = Math.min(w * 0.4, h * 0.36);
      const gather = ease(span(p, 0.14, 0.42));
      const zoom = ease(span(p, 0.54, 0.86));
      const scale = 1 + zoom * 6;
      const gone = 1 - span(p, 0.64, 0.76);
      const words = 1 - span(p, 0.56, 0.65);

      const count = narrow ? 24 : MARKERS.length;
      const cols = narrow ? 3 : Math.max(5, Math.floor(w / 150));
      const rows = Math.ceil(count / cols);
      const cellW = (w * 0.94) / cols;
      const cellH = (h * (narrow ? 0.46 : 0.5)) / rows;

      pills.current.forEach((node, i) => {
        if (!node) return;
        const r = RANK[i];
        const shown = r < count;
        const cell = (r * 17) % count;
        const sx = -w * 0.47 + ((cell % cols) + 0.5) * cellW + (rand(i, 1) * 2 - 1) * cellW * 0.12;
        const sy = -h * (narrow ? 0.33 : 0.32) + (Math.floor(cell / cols) + 0.5) * cellH + (rand(i, 2) * 2 - 1) * cellH * 0.12;
        const key = r < TOUR.length;
        const turn = key ? r / TOUR.length : r / MARKERS.length;
        const a = turn * Math.PI * 2 - Math.PI / 2 + (1 - gather) * 0.9;
        const x = sx + (Math.cos(a) * R - sx) * gather;
        const y = sy + (Math.sin(a) * R - sy) * gather;
        node.style.transform = `translate(-50%, -50%) translate(${(x * scale).toFixed(1)}px, ${(y * scale).toFixed(1)}px) scale(${(key ? scale : (1 - gather * 0.7)).toFixed(3)})`;
        node.style.opacity = String(shown ? (key ? gone : 1 - span(gather, 0.45, 0.95)) : 0);
        node.style.visibility = shown && (key ? gone > 0 : gather < 0.95) ? "visible" : "hidden";
        node.style.pointerEvents = gather < 0.2 ? "auto" : "none";
      });

      const early = 1 - span(p, 0.1, 0.22);
      if (heading.current) heading.current.style.opacity = String(early);
      if (card.current) {
        card.current.style.opacity = String(early);
        card.current.style.visibility = early > 0 ? "visible" : "hidden";
      }
      if (ring.current) {
        ring.current.style.width = ring.current.style.height = `${R * 2}px`;
        ring.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
        ring.current.style.opacity = String(span(p, 0.36, 0.46) * gone);
        (ring.current.firstElementChild as HTMLElement).style.opacity = String(words);
      }
      if (logo.current) {
        logo.current.style.transform = `translate(-50%, -50%) scale(${(0.12 + zoom * 0.88).toFixed(3)})`;
        logo.current.style.opacity = String(span(p, 0.64, 0.74));
      }
      if (caption.current) {
        const c = span(p, 0.84, 0.93);
        caption.current.style.opacity = String(c);
        caption.current.style.visibility = c > 0 ? "visible" : "hidden";
      }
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
              {m}
            </button>
          ))}
        </div>
        <div ref={ring} className="mk-ring" style={{ opacity: 0 }}><p className="d3">One clear plan</p></div>
        <div ref={logo} className="mk-logo" style={{ opacity: 0 }}><img src="/img/aurea-lockup-light.svg" alt="Aurea" width={549} height={148} /></div>
        <div ref={caption} className="mk-caption" style={{ opacity: 0 }}>
          <p className="lede">More than 150 markers. The ones that matter for you, read together and turned into one clear plan.</p>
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
