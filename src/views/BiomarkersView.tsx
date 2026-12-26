"use client";

import { useMemo, useState } from "react";
import { AREAS, BIOMARKERS, type Area } from "@/lib/biomarkers";
import { site } from "@/lib/site";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

/** What each area means in everyday life. */
const MEANS: Record<Area, string> = {
  "Heart & circulation": "Are your arteries staying clear?",
  "Metabolism & blood sugar": "Is sugar starting to creep up?",
  "Kidneys": "Kidneys rarely complain until late.",
  "Liver & digestion": "How is your liver coping?",
  "Blood & immunity": "Are you ready to fight things off?",
  "Nutrients & minerals": "What are you running low on?",
  "Thyroid": "What pace is your body running at?",
  "Stress & hormones": "How well do you bounce back?",
  "Men's health": "Strength, energy and fertility.",
  "Women's health": "Cycles, fertility and menopause.",
  "Infection screening": "Some infections sit quietly for years.",
  "Early cancer signals": "Early signs leave more choices.",
  "Muscle, joints & autoimmunity": "Why do you ache?",
  "Environmental exposure": "What have you picked up from air, water and work?",
  "Genes & DNA": "What were you born with?",
  "Body & strength": "How well will you age? Strength says a lot.",
};

export function BiomarkersView() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<Area>(AREAS[0]);
  const [pick, setPick] = useState("");
  const searching = query.trim().length > 0;

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? BIOMARKERS.filter((b) => [b.name, b.aka ?? "", b.what, b.why, b.area].join(" ").toLowerCase().includes(q)) : BIOMARKERS;
    return AREAS.map((area) => ({ area, items: list.filter((b) => b.area === area) })).filter((g) => g.items.length);
  }, [query]);
  const shown = searching ? groups.flatMap((g) => g.items) : BIOMARKERS.filter((b) => b.area === area);
  const total = shown.length;
  const now = shown.find((b) => b.name === pick) ?? shown[0];

  return (
    <>
      <header id="top" className="hero hero-page hero-half">
        <Photo name="floral" alt="A woman with her eyes closed and the sun on her face" priority position="50% 22%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Every number in your body, in plain language</h1>
            <p className="lede">{site.markerCount} biomarkers. Tap one to see why it matters.</p>
          </div>
        </div>
      </header>
      <main>
        <section className="wrap sec" aria-labelledby="areas-h">
          <div className="head">
            <h2 id="areas-h" className="d2">What would you like to know about yourself?</h2>
            <div className="lib-find">
              <label htmlFor="bm-search" className="sr-only">Search biomarkers</label>
              <input id="bm-search" className="field" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, e.g. ApoB, iron, tired" />
              <p role="status" className="fine">{searching ? `${total} ${total === 1 ? "match" : "matches"}` : ""}</p>
            </div>
          </div>
          <div className="lib">
            <div role="group" aria-label="Areas of your body" className="lib-areas">
              {AREAS.map((a) => <button key={a} type="button" aria-pressed={!searching && a === area} onClick={() => { setArea(a); setQuery(""); setPick(""); }}>{a}</button>)}
            </div>
            <div className="lib-now">
              <h3 className="d2">{searching ? "What we found" : MEANS[area]}</h3>
              {now ? (
                <>
                  <ul aria-label="Biomarkers">
                    {shown.map((b) => <li key={b.name}><button type="button" aria-pressed={b === now} onClick={() => setPick(b.name)}>{b.name}</button></li>)}
                  </ul>
                  <div className="lib-one" aria-live="polite">
                    <p className="h3">{now.name}{now.aka ? <small>{now.aka}</small> : null}</p>
                    <p>{now.why}</p>
                  </div>
                </>
              ) : <p>Nothing matches yet. Try another word.</p>}
            </div>
          </div>
          <p className="fine lib-fine">For general education, not medical advice. Talk to your own doctor about your results.</p>
        </section>
        <JoinSection source="biomarkers" title="Read together, they tell your story" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
