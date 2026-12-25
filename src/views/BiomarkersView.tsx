"use client";

import { useMemo, useState } from "react";
import { AREAS, BIOMARKERS, type Area, type Biomarker } from "@/lib/biomarkers";
import { site } from "@/lib/site";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const LETTERS = ["0–9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

function letterOf(b: Biomarker) {
  const c = b.name.trim()[0].toUpperCase();
  return /[A-Z]/.test(c) ? c : "0–9";
}

function slug(l: string) {
  return l === "0–9" ? "num" : l.toLowerCase();
}

export function BiomarkersView() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<Area | "All">("All");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BIOMARKERS.filter(
      (b) =>
        (area === "All" || b.area === area) &&
        (!q || [b.name, b.aka ?? "", b.what, b.why, b.area].join(" ").toLowerCase().includes(q)),
    ).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
    const map = new Map<string, Biomarker[]>();
    for (const b of list) {
      const l = letterOf(b);
      map.set(l, [...(map.get(l) ?? []), b]);
    }
    return LETTERS.filter((l) => map.has(l)).map((l) => ({ letter: l, items: map.get(l)! }));
  }, [query, area]);

  const present = new Set(groups.map((g) => g.letter));
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <header id="top" className="hero hero-page hero-half">
        <Photo name="floral" alt="A woman with her eyes closed and the sun on her face" priority position="50% 22%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Every number in your body, in plain language</h1>
            <p className="lede">Aurea tracks {site.markerCount} markers across {AREAS.length} areas of your body. Yours are chosen for your age, sex, history and membership. Here&apos;s what each one tells you.</p>
          </div>
        </div>
      </header>
      <main>
        <section aria-label="Find a biomarker" className="bm-bar">
          <div className="wrap">
            <div className="bm-find">
              <label htmlFor="bm-search" className="sr-only">Search biomarkers</label>
              <input id="bm-search" className="field" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, e.g. ApoB, iron, thyroid" />
              <label htmlFor="bm-area" className="sr-only">Area of the body</label>
              <select id="bm-area" className="field" value={area} onChange={(e) => setArea(e.target.value as Area | "All")}>
                <option value="All">All areas</option>
                {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
              <p role="status" className="fine">{total} {total === 1 ? "entry" : "entries"}</p>
            </div>
            <nav aria-label="Jump to letter" className="bm-letters">
              {LETTERS.map((l) => present.has(l) ? <a key={l} href={`#letter-${slug(l)}`}>{l}</a> : <span key={l} aria-hidden="true">{l}</span>)}
            </nav>
          </div>
        </section>

        <div className="wrap sec-tight">
          {groups.length === 0 ? <p className="lede">Nothing matches that search yet. Try another name or area.</p> : null}
          {groups.map((g) => (
            <section key={g.letter} id={`letter-${slug(g.letter)}`} className="bm-group" aria-label={g.letter}>
              <h2 className="d2">{g.letter}</h2>
              <ul className="bm-list">
                {g.items.map((b) => (
                  <li key={b.name}>
                    <div>
                      <h3 className="h3">{b.name}</h3>
                      {b.aka ? <p className="fine">{b.aka}</p> : null}
                      <p className="fine bm-in">{b.area}</p>
                    </div>
                    <div>
                      <p className="body" style={{ color: "var(--ink)" }}>{b.what}</p>
                      <p className="body">{b.why}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="fine" style={{ maxWidth: 640, marginTop: 32 }}>
            This library is for general education and is not medical advice. Reference ranges and what counts as healthy depend on the person.
            Talk to your own doctor about your results.
          </p>
        </div>
        <JoinSection source="biomarkers" title="Read together, they tell your story" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
