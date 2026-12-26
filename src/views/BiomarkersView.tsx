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
  "Heart & circulation": "Whether your arteries are staying clear, years before chest pain would tell you.",
  "Metabolism & blood sugar": "How well you turn food into energy, and whether sugar is starting to creep up.",
  "Kidneys": "How well your body cleans your blood. Kidneys rarely complain until late.",
  "Liver & digestion": "How your liver copes with food, drink and medicine. Strain here is common and silent.",
  "Blood & immunity": "How well oxygen gets around, and how ready you are to fight things off.",
  "Nutrients & minerals": "What you're running low on. Often the simple reason behind tiredness or low mood.",
  "Thyroid": "The pace your body runs at. Too slow or too fast touches weight, sleep and mood.",
  "Stress & hormones": "The messengers behind sleep, drive and how well you recover from hard weeks.",
  "Men's health": "Strength, energy, fertility and the health of the prostate.",
  "Women's health": "Cycles, fertility, menopause and the changes that come with each.",
  "Infection screening": "Infections that can sit quietly for years, and are far easier to treat early.",
  "Early cancer signals": "Signs worth a closer look while there are more choices.",
  "Muscle, joints & autoimmunity": "Why you ache, and whether your immune system is turning on you.",
  "Environmental exposure": "What you've picked up from air, water, work and home.",
  "Genes & DNA": "What you were born with, so you know where to be careful.",
  "Body & strength": "How strong and fit you are. Few things say more about how well you'll age.",
};

export function BiomarkersView() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<Area>(AREAS[0]);
  const searching = query.trim().length > 0;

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
            <p className="lede">Aurea tracks {site.markerCount} biomarkers across {AREAS.length} areas of your body. Pick an area to see what it does for you, and what can go wrong quietly.</p>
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
              <p role="status" className="fine">{searching ? `${total} ${total === 1 ? "match" : "matches"}` : "Search all of them, or pick an area below."}</p>
            </div>
          </div>
          {searching ? null : (
            <div role="group" aria-label="Areas of your body" className="areas">
              {groups.map((g) => (
                <button key={g.area} type="button" aria-pressed={g.area === area} onClick={() => { setArea(g.area); document.getElementById("area-list")?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }}>
                  <strong>{g.area}</strong><span>{MEANS[g.area]}</span><small>{g.items.length} biomarkers</small>
                </button>
              ))}
            </div>
          )}
          <div id="area-list" className="lib-main">
            {groups.length === 0 ? <p className="lede">Nothing matches that search yet. Try another name or area.</p> : null}
            {groups.filter((g) => searching || g.area === area).map((g) => (
              <section key={g.area} className="lib-group" aria-label={g.area}>
                <h2>{g.area}</h2>
                <ul className="bms">
                  {g.items.map((b) => (
                    <li key={b.name}><h3 className="h3">{b.name}{b.aka ? <small>{b.aka}</small> : null}</h3><p className="body">{b.why}</p><p className="fine">{b.what}</p></li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="fine" style={{ maxWidth: 640 }}>
              This library is for general education and is not medical advice. Reference ranges and what counts as healthy depend on the person.
              Talk to your own doctor about your results.
            </p>
          </div>
        </section>
        <JoinSection source="biomarkers" title="Read together, they tell your story" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
