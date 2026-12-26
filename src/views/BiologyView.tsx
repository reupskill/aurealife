 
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
            <p className="lede">We check the signals that show how your heart, hormones, organs and energy are doing, so you can act while a change is still small.</p>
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

        <section className="kit kit-flip" aria-labelledby="parts-h">
          <div className="kit-copy">
            <h2 id="parts-h" className="d2">Eight parts of one whole, read for you</h2>
            <p className="lede">What&apos;s normal for someone else isn&apos;t always right for you. We read every part in the context of your life, your history and your goals.</p>
            <ul className="parts">
              {PARTS.map(([t, d]) => <li key={t}><h3 className="h3">{t}</h3><p className="body">{d}</p></li>)}
            </ul>
            <a href="/approach" className="link">See how we work</a>
          </div>
          <div className="kit-img"><Photo name="dappled-face" alt="A face in dappled sunlight" sizes="(max-width: 860px) 100vw, 60vw" /></div>
        </section>

        <section className="wrap sec split split-even" aria-labelledby="private-h">
          <div className="share bn-pine" aria-hidden="true">
            <div className="sheet">
              <p className="h3">Who can see your results</p>
              <ul>
                <li><span>You<small>Everything</small></span><b className="on" /></li>
                <li><span>My partner<small>My plan only</small></span><b className="on" /></li>
                <li><span>My doctor<small>Ask me each time</small></span><b /></li>
                <li><span>Anyone else<small>Never</small></span><b /></li>
              </ul>
            </div>
          </div>
          <div className="stack">
            <h2 id="private-h" className="d2">Your biology belongs to you</h2>
            <ul className="rows">
              <li><h3 className="h3">Yours to share</h3><p className="body">Nothing is shared with anyone without your clear permission.</p></li>
              <li><h3 className="h3">Private by design</h3><p className="body">Protected with care at every step, from the day you join.</p></li>
              <li><h3 className="h3">Easy to change</h3><p className="body">Let someone in today and take it back tomorrow. It&apos;s your call.</p></li>
            </ul>
          </div>
        </section>
        <JoinSection source="biology" title="Get to know your own body" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
