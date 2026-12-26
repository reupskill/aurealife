import { WhatWeMeasure, YearWithAurea } from "@/components/ApproachExtras";
import { Compare } from "@/components/Compare";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const BELIEFS = [
  ["bn-gold", "Early beats urgent", "The best time to act is before you need to. We look while there's still time to change the story."],
  ["bn-pine", "Everything is connected", "Your heart, your hormones and your energy affect each other. We read them together, as one picture of you."],
  ["bn-mint", "You are your own normal", "Two people with the same number can need very different things. Everything we share is shaped around you."],
  ["bn-mist", "Calm helps", "Good information should bring peace of mind. We speak plainly, and we never sell with fear."],
];

export function ApproachView() {
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="hug" alt="A daughter hugging her smiling mother at a family gathering" priority position="50% 8%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Health, seen whole</h1>
            <p className="lede">Aurea is a yearly health membership. We check what&apos;s happening inside you, explain it plainly and help you act on it, long before something goes wrong.</p>
          </div>
        </div>
      </header>
      <main>
        <section className="wrap sec" aria-labelledby="believe-h">
          <div className="beliefs">
            <div className="belief-photo">
              <Photo name="face-close" alt="An older man looking straight ahead" position="50% 30%" sizes="(max-width: 860px) 100vw, 50vw" />
              <h2 id="believe-h" className="d2">Health is the one luxury you can&apos;t buy back</h2>
            </div>
            <ul>
              {BELIEFS.map(([cls, t, d]) => <li key={t} className={cls}><h3 className="d3">{t}</h3><p className="body">{d}</p></li>)}
            </ul>
          </div>
        </section>

        <YearWithAurea />
        <WhatWeMeasure />

        <section className="pine" aria-labelledby="compare-h">
          <div className="wrap sec">
            <div className="mid">
              <h2 id="compare-h" className="d2">Your tracker sees today. Aurea sees the years ahead.</h2>
              <p className="lede">Keep your watch. We&apos;ll bring its data in and fill in everything it can&apos;t see.</p>
            </div>
            <Compare />
          </div>
        </section>

        <section className="kit" aria-labelledby="promise-h">
          <div className="kit-img"><Photo name="headscarf" alt="A woman in a headscarf" sizes="(max-width: 860px) 100vw, 60vw" position="50% 28%" /></div>
          <div className="kit-copy">
            <h2 id="promise-h" className="d2">What you can always expect</h2>
            <ul className="rows plain">
              <li><p className="d3">We&apos;ll never rush you.</p></li>
              <li><p className="d3">We&apos;ll never tell you something we can&apos;t stand behind.</p></li>
              <li><p className="d3">We&apos;ll never use fear to make you act.</p></li>
            </ul>
            <a href="#join" className="btn btn-ink">Join the waitlist</a>
          </div>
        </section>
        <JoinSection source="approach" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
