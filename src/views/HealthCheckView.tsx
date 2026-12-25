"use client";

import { HealthCheck } from "@/components/HealthCheck";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { Questions } from "@/components/Questions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const AREAS: [string, string, number, boolean][] = [
  ["Heart & circulation", "Looking good", 20, false],
  ["Blood sugar & metabolism", "Keep an eye on it", 44, true],
  ["Kidneys", "Looking good", 14, false],
  ["Sleep, stress & recovery", "Keep an eye on it", 40, true],
];

export function HealthCheckView() {
  return (
    <>
      <header id="top" className="check-top">
        <SiteNav over joinHref="#join" />
        <div className="wrap check">
          <div className="stack">
            <div className="check-pic"><Photo name="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" priority position="24% 30%" sizes="(max-width: 860px) 100vw, 40vw" /></div>
            <h1 className="d1">The Healthy Years Check</h1>
            <p className="lede">A quick, honest look at how you&apos;re living now, and where it could take you.</p>
            <ul className="facts">
              <li><strong>2 minutes</strong>start to finish</li>
              <li><strong>Free</strong>no sign-up needed</li>
              <li><strong>Private</strong>stays on your device</li>
            </ul>
          </div>
          <HealthCheck source="health-check" />
        </div>
      </header>
      <main>
        <section className="wrap sec" aria-labelledby="get-h">
          <div className="mid">
            <h2 id="get-h" className="d2">What you&apos;ll walk away with</h2>
            <p className="lede">Something useful today, whether or not you ever join us.</p>
          </div>
          <ul className="tiles tiles-3 gets">
            <li className="tile">
              <div className="tile-img bn-pine">
                <div className="dial" aria-hidden="true">
                  <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="8" /><circle cx="60" cy="60" r="52" fill="none" stroke="#ffc247" strokeWidth="8" strokeLinecap="round" strokeDasharray="248 326.7" transform="rotate(-90 60 60)" /></svg>
                  <p>76<small>out of 100</small></p>
                </div>
              </div>
              <h3 className="h3">One honest score</h3>
              <p className="body">A simple number that shows how your habits and history add up today.</p>
            </li>
            <li className="tile">
              <div className="tile-img bn-mint">
                <div className="ui ui-card ui-mid" aria-hidden="true">
                  <p className="ui-t">Your four areas</p>
                  <ul className="ui-bars">
                    {AREAS.map(([n, s, v, w]) => <li key={n}><span>{n}</span><i className={w ? "watch" : undefined}>{s}</i><b><u style={{ width: `${v}%` }} className={w ? "watch" : undefined} /></b></li>)}
                  </ul>
                </div>
              </div>
              <h3 className="h3">Four areas, side by side</h3>
              <p className="body">Heart, blood sugar, kidneys and recovery, so you know where to look first.</p>
            </li>
            <li className="tile">
              <div className="tile-img">
                <Photo name="floral-side" alt="A woman in a floral shirt in soft light" position="50% 10%" sizes="(max-width: 960px) 76vw, 33vw" />
                <div className="ui ui-card" aria-hidden="true">
                  <p className="ui-t">What to do next</p>
                  <ul className="ui-do"><li><span>Walk after your biggest meal</span><i>20 minutes, at a brisk pace</i></li><li><span>Keep one bedtime for two weeks</span><i>Then see how you feel</i></li></ul>
                </div>
              </div>
              <h3 className="h3">Small things to do next</h3>
              <p className="body">Up to three steps picked from your own answers. Nothing extreme.</p>
            </li>
          </ul>
        </section>
        <div className="mist">
          <Questions
            id="check-faq"
            title="Before you start"
            photo="older-couple"
            alt="An older couple enjoying time together"
            items={[
              ["Is this a diagnosis?", "No. It's a guide built on well-known risk factors for heart, blood sugar and kidney health. If you have symptoms or a worry, please see a doctor."],
              ["Who sees my answers?", "Only you. Your answers and your score stay on your device and aren't sent to us."],
              ["How is the score worked out?", "Each answer adds points to the areas it affects. We take your total away from 100, so a higher score means fewer things working against you."],
              ["Why does it ask about my family?", "Some risks run in families. Knowing about them early is often the best reason to look sooner."],
              ["What if my score is low?", "Don't panic. A low score means a few things are worth checking, and most of them are easy to act on. Start with the steps it gives you."],
              ["How is this different from an Aurea membership?", "The check only knows what you tell it. A membership looks at what's happening inside you, has every result reviewed, and gives you a plan for the year."],
            ]}
          />
        </div>
        <JoinSection source="health-check" title="See what twelve questions can't" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
