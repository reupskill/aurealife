"use client";

import { useEffect, useState } from "react";
import { MARKER_NOTES } from "@/lib/markerNotes";

/**
 * Every marker by name, with a card that says what the chosen one does and where it
 * is found. It moves through the key markers on its own until the visitor picks one.
 */

const MARKERS = MARKER_NOTES.map((m) => m.name);
const TOUR = ["ApoB", "HbA1c", "Vitamin D", "Ferritin", "hs-CRP", "TSH", "Cortisol", "eGFR", "Lp(a)"];
const KEY = new Set(TOUR);

export function MarkerConstellation() {
  const [sel, setSel] = useState(MARKERS.indexOf(TOUR[0]));
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setSel((cur) => MARKERS.indexOf(TOUR[(TOUR.indexOf(MARKERS[cur]) + 1) % TOUR.length]));
    }, 3200);
    return () => window.clearInterval(id);
  }, [picked]);

  const note = MARKER_NOTES[sel];

  return (
    <section id="biology" className="pine" aria-labelledby="mk-h">
      <div className="wrap sec split mk">
        <div className="stack">
          <h2 id="mk-h" className="d2">No single number tells your whole story</h2>
          <p className="lede">
            We track more than 150 markers, choose the ones that matter for you, see how they affect each other, and turn them into a few simple steps.
          </p>
          <div className="mk-note" aria-live={picked ? "polite" : "off"}>
            <div className="mk-top">
              <strong>{note.name}</strong>
              <span>{note.area}</span>
            </div>
            <dl>
              <dt>What it does</dt>
              <dd>{note.does}</dd>
              <dt>Where it&apos;s found</dt>
              <dd>{note.where}</dd>
            </dl>
          </div>
          <p className="body">
            {picked ? "Tap another marker to compare." : "Tap any marker to learn about it."} <a className="link" href="/biomarkers">See all markers</a>
          </p>
        </div>
        <ul className="mk-cloud">
          {MARKERS.map((m, i) => (
            <li key={m} className={KEY.has(m) ? undefined : i % 2 ? "mk-extra" : undefined}>
              <button
                type="button"
                aria-pressed={i === sel}
                className={KEY.has(m) ? "mk-pill mk-key" : "mk-pill"}
                onClick={() => {
                  setSel(i);
                  setPicked(true);
                }}
              >
                {m}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
