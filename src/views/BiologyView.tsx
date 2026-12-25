 
import { CheckupGap, OftenMissed, TwoStories } from "@/components/CheckupGap";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { site } from "@/lib/site";

const PARTS = [
  ["Heart & circulation", "How freely life moves through you."],
  ["Metabolism", "How you turn food into energy, and how well it's working."],
  ["Hormones", "The quiet messengers behind mood, drive, sleep and strength."],
  ["Energy", "Why some days feel effortless and others don't."],
  ["Immunity", "How ready your body is to defend itself."],
  ["Organs", "The hard-working systems that clean, filter and renew you."],
  ["Nutrition", "What your body has plenty of, and what it's missing."],
  ["Ageing", "How fast you're really ageing, beyond your birthday."],
];

export function BiologyView() {
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="shoulder" alt="Sunlight falling across a person's shoulder" priority position="50% 40%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">It all starts inside you</h1>
            <p className="lede">Everything Aurea tells you begins in your own body. No guesswork, no borrowed averages, no noise.</p>
          </div>
          <ul className="facts">
            <li><strong>{site.markerCount} markers</strong>we track</li>
            <li><strong>Yours</strong>chosen for your age, sex and history</li>
            <li><strong>One picture</strong>read together, over time</li>
          </ul>
        </div>
      </header>
      <main>
        <CheckupGap />
        <TwoStories />
        <OftenMissed />

        <section className="pine" aria-labelledby="parts-h">
          <div className="wrap sec">
            <div className="head">
              <h2 id="parts-h" className="d2">Eight parts of one whole</h2>
              <p className="lede">Every part of you is connected. So is everything we look at.</p>
            </div>
            <ul className="cols cols-4">
              {PARTS.map(([t, d]) => <li key={t}><h3 className="h3">{t}</h3><p className="body">{d}</p></li>)}
            </ul>
          </div>
        </section>

        <section className="wrap sec split split-even" aria-labelledby="you-h">
          <div className="stack">
            <h2 id="you-h" className="d2">Read for you</h2>
            <p className="lede">What&apos;s normal for someone else isn&apos;t always right for you. Aurea reads your biology in the context of your life, your history and your goals, so what you learn is truly yours.</p>
            <a href="/approach" className="link">See how we work</a>
          </div>
          <div className="tall"><Photo name="dappled-face" alt="A face in dappled sunlight" sizes="(max-width: 860px) 100vw, 50vw" /></div>
        </section>

        <section className="mist" aria-labelledby="private-h">
          <div className="wrap sec split">
            <h2 id="private-h" className="d2">Your biology belongs to you</h2>
            <ul className="rows">
              <li><h3 className="h3">Yours to share</h3><p className="body">Nothing is shared with anyone without your clear permission.</p></li>
              <li><h3 className="h3">Private by design</h3><p className="body">Protected with care at every step, from the day you join.</p></li>
            </ul>
          </div>
        </section>
        <JoinSection source="biology" title="Get to know your own body" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
