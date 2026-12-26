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
import { WhatAureaDoes } from "@/components/WhatAureaDoes";
import { usePricing } from "@/lib/canvas";
import { site } from "@/lib/site";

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
            <p className="lede">Aurea is a yearly health membership. We check what&apos;s happening inside your body, explain it in plain words, and give you a plan, so problems are caught early.</p>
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
        <WhatAureaDoes />

        <HowItWorks />

        <KitBand />

        <section className="mist" aria-labelledby="quiet-h">
          <div className="wrap sec split split-even">
            <div className="tall"><Photo name="face-close" alt="An older man looking straight ahead" sizes="(max-width: 860px) 100vw, 50vw" /></div>
            <div className="stack">
              <h2 id="quiet-h" className="d2">Your body whispers for years before it shouts</h2>
              <p className="lede">A reading can put a reason to something you&apos;ve been living with, or show you something you&apos;d never have felt.</p>
              <ul className="rows">
                <li><h3 className="h3">Tired most afternoons</h3><p className="body">Low iron, a slow thyroid and poor sleep can all feel the same. Each one needs something different.</p></li>
                <li><h3 className="h3">Weight that won&apos;t move</h3><p className="body">Hormones and the way your body handles sugar can work against you, however hard you try.</p></li>
                <li><h3 className="h3">Feeling completely fine</h3><p className="body">Blood pressure, cholesterol and kidney changes usually have no symptoms at first. This is the best time to look.</p></li>
              </ul>
            </div>
          </div>
        </section>

        <MarkerConstellation />

        <section className="wrap sec" aria-labelledby="app-h">
          <div className="app">
            <div className="stack">
              <h2 id="app-h" className="d2">Your health, in one quiet place</h2>
              <p className="lede">Your results, your plan, your daily signals and your old reports, on one calm screen. It belongs to you, and you choose who sees it.</p>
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

        <Questions
          id="faq"
          title="The questions people ask first"
          photo="consultation"
          alt="A doctor talking with someone across a desk"
          items={[
            ["What exactly is Aurea?", "A yearly health membership. We check the markers that matter for you, our clinical team reviews every result, and you get a plan in plain words, with help to follow it through the year."],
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
