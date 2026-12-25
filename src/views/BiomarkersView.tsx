"use client";

import { useMemo, useState } from "react";
import { AREAS, BIOMARKERS, type Area } from "@/lib/biomarkers";
import { site } from "@/lib/site";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const slug = (a: Area) => a.toLowerCase().replace(/[^a-z]+/g, "-");

export function BiomarkersView() {
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? BIOMARKERS.filter((b) => [b.name, b.aka ?? "", b.what, b.why, b.area].join(" ").toLowerCase().includes(q)) : BIOMARKERS;
    return AREAS.map((area) => ({ area, items: list.filter((b) => b.area === area) })).filter((g) => g.items.length);
  }, [query]);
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
        <div className="wrap lib">
          <nav className="lib-side" aria-label="Areas of the body">
            <h2>Areas of your body</h2>
            <ul>
              {groups.map((g) => <li key={g.area}><a href={`#${slug(g.area)}`}>{g.area} <span>{g.items.length}</span></a></li>)}
            </ul>
          </nav>
          <div className="lib-main">
            <div className="lib-find">
              <label htmlFor="bm-search" className="sr-only">Search biomarkers</label>
              <input id="bm-search" className="field" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, e.g. ApoB, iron, thyroid" />
              <p role="status" className="fine">{query.trim() ? `${total} ${total === 1 ? "match" : "matches"}` : "Open any one to see why it matters."}</p>
            </div>
            {groups.length === 0 ? <p className="lede">Nothing matches that search yet. Try another name or area.</p> : null}
            {groups.map((g) => (
              <section key={g.area} id={slug(g.area)} className="lib-group" aria-label={g.area}>
                <h2>{g.area} <span>{g.items.length}</span></h2>
                {g.items.map((b) => (
                  <details key={b.name}>
                    <summary><span>{b.name}{b.aka ? <small>{b.aka}</small> : null}</span><span>{b.what}</span></summary>
                    <div className="lib-why"><p><span className="lib-what">{b.what} </span>{b.why}</p></div>
                  </details>
                ))}
              </section>
            ))}
            <p className="fine" style={{ maxWidth: 640 }}>
              This library is for general education and is not medical advice. Reference ranges and what counts as healthy depend on the person.
              Talk to your own doctor about your results.
            </p>
          </div>
        </div>
        <JoinSection source="biomarkers" title="Read together, they tell your story" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
