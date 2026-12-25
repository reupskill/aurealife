"use client";
/* eslint-disable @next/next/no-img-element */

import { Backgrounds } from "@/components/Backgrounds";
import { CheckBand } from "@/components/CheckBand";
import { HowItWorks } from "@/components/HowItWorks";
import { KitBand } from "@/components/KitBand";
import { JoinSection } from "@/components/JoinSection";
import { MarkerConstellation } from "@/components/MarkerConstellation";
import { YearBand } from "@/components/MembershipValue";
import { Photo } from "@/components/Photo";
import { Questions } from "@/components/Questions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { TeamBehind } from "@/components/TeamBehind";
import { usePricing } from "@/lib/canvas";
import { site } from "@/lib/site";

const RECORDS = [
  ["Your biomarkers", "What's going on with your heart, metabolism, hormones, organs and more."],
  ["Your genes", "What you were born with, and what it means for the years ahead. Included with selected memberships."],
  ["Your daily signals", "Sleep, heart rate, activity and recovery, from the devices you already wear."],
  ["Your habits", "The food you eat, how you feel and how you live, in a few quick taps."],
  ["Your history", "Past results and family history, so nothing is seen out of context."],
];

export function HomeView() {
  const pricing = usePricing();
  const { price, perDay } = pricing;
  return (
    <>
      <header id="top" className="hero hero-right">
        <Photo name="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" priority position="24% 40%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Feeling fine is a good start. Knowing is better.</h1>
            <p className="lede">Aurea helps you catch health problems early, before they get serious, and gives you a clear plan to stay well.</p>
            <a href="#join" className="btn">Join the waitlist</a>
          </div>
          <ul className="facts">
            <li><strong>{site.markerCount} markers</strong>tracked, yours chosen for you</li>
            <li><strong>Every result</strong>reviewed by our clinical team</li>
            <li><strong>{perDay} a day</strong>{price}, paid once a year</li>
          </ul>
        </div>
      </header>

      <main>
        <Backgrounds />

        <section className="wrap split" style={{ paddingTop: "clamp(24px, 2.4vw, 40px)" }} aria-labelledby="mission-h">
          <h2 id="mission-h" className="d2">Fewer health scares. More of the life you love.</h2>
          <div className="stack">
            <p className="d3">What if health care began while you still felt well? That question is why we built Aurea.</p>
            <p className="lede">It listens to what your body is telling you today, so small things get dealt with while they&apos;re still small. We&apos;re on a mission to help humanity live more healthy years of life.</p>
          </div>
        </section>

        <HowItWorks />

        <KitBand />

        <section className="mist" aria-labelledby="quiet-h">
          <div className="wrap sec split split-even">
            <div className="tall"><Photo name="face-close" alt="An older man looking straight ahead" sizes="(max-width: 860px) 100vw, 50vw" /></div>
            <div className="stack" style={{ gap: 36 }}>
              <h2 id="quiet-h" className="d2">Your body whispers for years before it shouts</h2>
              <ul className="rows">
                <li><h3 className="h3">Your tracker sees the surface</h3><p className="body">Steps, sleep and heart rate are useful. They can&apos;t see your blood, your hormones or your genes, where most problems begin.</p></li>
                <li><h3 className="h3">Problems build in silence</h3><p className="body">What shortens lives often grows quietly for years. By the time you feel it, it&apos;s had a long head start.</p></li>
                <li><h3 className="h3">Check-ups arrive late</h3><p className="body">Most care begins when something hurts. By then, the simplest fixes are often gone.</p></li>
              </ul>
            </div>
          </div>
        </section>

        <MarkerConstellation />

        <section className="wrap sec split" aria-labelledby="data-h">
          <div className="stack">
            <h2 id="data-h" className="d2">Your body has been keeping records. Now you can read them.</h2>
            <p className="lede">Right now your health is probably spread across old results, forgotten apps and a bit of guesswork. Aurea brings it into one place, and it belongs to you.</p>
          </div>
          <ul className="rows">
            {RECORDS.map(([t, d]) => <li key={t}><h3 className="h3">{t}</h3><p className="body">{d}</p></li>)}
          </ul>
        </section>

        <section className="wrap" aria-labelledby="app-h">
          <div className="app">
            <div className="stack">
              <h2 id="app-h" className="d2">Your health, in one quiet place</h2>
              <p className="lede">Everything your body&apos;s telling you, on one calm screen. Clear answers, gentle nudges and progress you can actually see.</p>
              <a href="#join" className="btn btn-ink">Request early access</a>
            </div>
            <div className="app-shots" role="img" aria-label="The Aurea app, by day and by night. Sample data.">
              <img src="/img/app-home-day.webp" alt="" loading="lazy" />
              <img src="/img/app-home-night.webp" alt="" loading="lazy" />
            </div>
          </div>
        </section>

        <CheckBand />
        <TeamBehind />

        <YearBand pricing={pricing} />

        <section className="wide-photo"><Photo name="family" alt="A family laughing together in a group hug" position="50% 30%" /></section>

        <Questions
          id="faq"
          title="The questions people ask first"
          photo="consultation"
          alt="A doctor talking with someone across a desk"
          items={[
            ["I feel healthy. Is Aurea worth it for me?", "That's when it's worth most. The things that shorten healthy life build quietly for years before you feel them. Aurea shows you where you stand now, while there's still time to change the outcome."],
            ["How is this different from my yearly check-up or my tracker?", "A check-up looks for what has already gone wrong. A tracker counts steps and sleep. Aurea looks at the markers that matter for you, out of more than 150 we track, reads them as one picture, and tells you what to do next."],
            ["What do I get as a member?", "Your reading, a clinical review of every result, a personal plan, a session with a nutritionist, a second look if something needs checking again, and a private app for the whole year."],
            ["How much is it?", `Membership starts at about ${perDay} a day. That's ${price} for the whole year, paid once. Founding members are invited first and hear about their founding benefits before anyone else.`],
            ["Can I give Aurea to my parents?", "Yes. Many people join for a mother or father. Reserve a place for them, and we'll look after the rest with care."],
            ["Can my company offer Aurea to our team?", <>Yes. You&apos;d only ever know who has taken part, never anyone&apos;s results. Write to <a href="mailto:hello@aurealife.co">hello@aurealife.co</a> and we&apos;ll set up a conversation.</>],
            ["Who sees my health information?", "You, and only the people you choose. Your information is private, protected and handled with care."],
            ["Does Aurea replace my doctor?", "No. Aurea works alongside the care you already have, and gives you far clearer information to bring to it."],
            ["When and where can I join?", "We open to founding members first. Join the waitlist, and we'll invite you personally as soon as a place opens where you live."],
          ]}
        />
        <JoinSection source="home" title="Start while you still feel well" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
