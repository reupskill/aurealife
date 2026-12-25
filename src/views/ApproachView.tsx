import { WhatWeMeasure, YearWithAurea } from "@/components/ApproachExtras";
import { Compare } from "@/components/Compare";
import { JoinSection } from "@/components/JoinSection";
import { KitBand } from "@/components/KitBand";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const BELIEFS = [
  ["Early beats urgent", "The best time to act is before you need to. We look while there's still time to change the story."],
  ["Everything is connected", "Your heart, your hormones and your energy affect each other. We read them together, as one picture of you."],
  ["You are your own normal", "Two people with the same number can need very different things. Everything we share is shaped around you."],
  ["Calm helps", "Good information should bring peace of mind. We speak plainly, and we never sell with fear."],
];

export function ApproachView() {
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="window" alt="An older man sitting by a bright window" priority position="50% 40%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Health, seen whole</h1>
            <p className="lede">Most care looks at one part of you, once something has already gone wrong. We begin with all of you, long before it does.</p>
          </div>
        </div>
      </header>
      <main>
        <section className="wrap sec split" aria-labelledby="believe-h">
          <div className="stack">
            <h2 id="believe-h" className="d2">Health is the one luxury you can&apos;t buy back</h2>
            <p className="lede">These are the ideas behind every decision we make, and every conversation we have with you.</p>
          </div>
          <ul className="rows">
            {BELIEFS.map(([t, d]) => <li key={t}><h3 className="h3">{t}</h3><p className="body">{d}</p></li>)}
          </ul>
        </section>

        <YearWithAurea />

        <section className="wrap sec" aria-labelledby="compare-h">
          <div className="head">
            <h2 id="compare-h" className="d2">Your tracker sees today. Aurea sees the years ahead.</h2>
            <p className="lede">Keep your watch. We&apos;ll bring its data in and fill in everything it can&apos;t see.</p>
          </div>
          <Compare />
        </section>

        <KitBand />
        <WhatWeMeasure />

        <section className="wrap sec split split-even" aria-labelledby="promise-h">
          <div className="tall"><Photo name="headscarf" alt="A woman in a headscarf" sizes="(max-width: 860px) 100vw, 50vw" position="50% 25%" /></div>
          <div className="stack" style={{ gap: 36 }}>
            <h2 id="promise-h" className="d2">What you can always expect</h2>
            <ul className="rows plain">
              <li><p className="d3">We&apos;ll never rush you.</p></li>
              <li><p className="d3">We&apos;ll never tell you something we can&apos;t stand behind.</p></li>
              <li><p className="d3">We&apos;ll never use fear to make you act.</p></li>
            </ul>
          </div>
        </section>
        <JoinSection source="approach" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
