"use client";
/* eslint-disable @next/next/no-img-element */

import { CheckBand } from "@/components/CheckBand";
import { KitBand } from "@/components/KitBand";
import { JoinSection } from "@/components/JoinSection";
import { MarkerConstellation } from "@/components/MarkerConstellation";
import { WhatsIncluded } from "@/components/MembershipValue";
import { Photo } from "@/components/Photo";
import { PriceBlock } from "@/components/PriceBlock";
import { Questions } from "@/components/Questions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { TeamBehind } from "@/components/TeamBehind";
import { usePricing } from "@/lib/canvas";
import { site } from "@/lib/site";

/* The small panels on the photos show what the app looks like. They are examples, and are labelled so. */
const STEPS = [
  {
    photo: "floral-side", alt: "A woman in a floral shirt looking into the light", position: "50% 30%",
    title: "Tell us about you", text: "Your life, your family history and what you want from the years ahead. It takes about ten minutes.",
    chip: null,
  },
  {
    photo: "young-man", alt: "A young man looking at the camera", position: "50% 20%",
    title: "See inside", text: "The markers that matter for you, read together and explained in plain words.",
    chip: [["Vitamin D", "Low"], ["ApoB", "In range"], ["HbA1c", "In range"]],
  },
  {
    photo: "breakfast", alt: "Someone preparing a fresh breakfast at home", position: "50% 50%",
    title: "Act early", text: "Know what to change, and what to leave alone, years before something becomes a problem.",
    chip: [["This week", "Walk after dinner"], ["Add", "Oily fish, twice"]],
  },
  {
    photo: "mother-daughter", alt: "A mother and daughter together on a beach", position: "50% 40%",
    title: "Stay with it", text: "We follow your progress all year, so you can see what's working and what to do next.",
    chip: null,
  },
];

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
        <section className="wrap sec split" aria-labelledby="mission-h">
          <h2 id="mission-h" className="d2">Fewer health scares. More of the life you love.</h2>
          <div className="stack">
            <p className="d3">What if health care began while you still felt well? That question is why we built Aurea.</p>
            <p className="lede">It listens to what your body is telling you today, so small things get dealt with while they&apos;re still small. We&apos;re on a mission to help humanity live more healthy years of life.</p>
          </div>
        </section>

        <section id="how" className="wrap" style={{ paddingBottom: "var(--gap-y)" }} aria-labelledby="how-h">
          <div className="head">
            <h2 id="how-h" className="d2">From guessing to knowing</h2>
            <p className="lede">Four simple steps, and someone with you at each one. <a className="link" href="/approach">See how a year with Aurea works</a></p>
          </div>
          <ol className="tiles">
            {STEPS.map((s) => (
              <li key={s.title} className="tile">
                <div className="tile-img">
                  <Photo name={s.photo} alt={s.alt} position={s.position} sizes="(max-width: 960px) 76vw, 25vw" />
                  {s.chip ? (
                    <div className="chip">
                      {s.chip.map(([k, v]) => <span key={k}><b>{k}</b><i>{v}</i></span>)}
                    </div>
                  ) : null}
                </div>
                <h3 className="h3">{s.title}</h3>
                <p className="body">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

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

        <section id="membership" className="wrap sec" aria-labelledby="value-h">
          <div className="split">
            <PriceBlock pricing={pricing}>
              <a href="#join" className="btn">Join the waitlist</a>
              <p className="fine">Joining the list is free. No card needed.</p>
              <div className="fill"><Photo name="kit-duo" alt="The Aurea app on a phone, beside two Aurea tubes on the kit box" position="50% 62%" sizes="(max-width: 860px) 100vw, 40vw" /></div>
            </PriceBlock>
            <div className="stack" style={{ gap: 32 }}>
              <h2 id="value-h" className="d3">You pay once and your year is taken care of: the reading, the people and the follow-up.</h2>
              <WhatsIncluded />
              <a className="link" href="/membership#compare">See how it compares with a single check-up</a>
            </div>
          </div>
        </section>

        <section className="wide-photo"><Photo name="family" alt="A family laughing together in a group hug" position="50% 30%" /></section>

        <Questions
          id="faq"
          title="The questions people ask first"
          photo="hug"
          alt="Two people hugging"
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
