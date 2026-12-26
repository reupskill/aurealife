"use client";

import { HealthCheck } from "@/components/HealthCheck";
import { JoinSection } from "@/components/JoinSection";
import { Questions } from "@/components/Questions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const SOURCES: [string, string, string, string][] = [
  ["Your score out of 100", "Life's Essential 8, the way the American Heart Association scores heart and whole-body health in adults. We use its cut-offs for seven of the eight parts. For food, we use five questions of our own in place of its longer survey.", "Circulation, 2022", "https://doi.org/10.1161/CIR.0000000000001078"],
  ["Blood sugar", "The Finnish Diabetes Risk Score, which estimates the chance of type 2 diabetes in the next ten years.", "Diabetes Care, 2003", "https://doi.org/10.2337/diacare.26.3.725"],
  ["Kidneys", "SCORED, a short checklist that shows who should ask for a kidney test. It's made to miss very few people, so it also flags many who turn out to be fine.", "Archives of Internal Medicine, 2007", "https://doi.org/10.1001/archinte.167.4.374"],
];

export function HealthCheckView() {
  return (
    <>
      <header id="top" className="hc-head">
        <SiteNav over joinHref="#join" />
        <div className="wrap">
          <h1 className="d1">The Healthy Years Check</h1>
          <p className="lede">A score out of 100 for how well you&apos;re set up for the years ahead, worked out the way published medical research does it. You&apos;ll see every point behind it, and what would move it.</p>
        </div>
      </header>
      <main>
        <div className="hc-stage"><HealthCheck source="health-check" /></div>

        <section className="wrap sec split hc-method" aria-labelledby="method-h">
          <div className="stack">
            <h2 id="method-h" className="d2">How it&apos;s worked out</h2>
            <p className="lede">We didn&apos;t make up the points. They come from studies you can read for yourself.</p>
            <p className="fine">Aurea isn&apos;t connected with or endorsed by the American Heart Association or the authors of these studies.</p>
          </div>
          <ul className="rows">
            {SOURCES.map(([t, d, c, href]) => <li key={t}><h3 className="h3">{t}</h3><p className="body">{d} <a className="link" href={href} target="_blank" rel="noreferrer">{c}</a></p></li>)}
            <li><h3 className="h3">What it can&apos;t do</h3><p className="body">These scores were developed mainly in the US and Finland, so they can read high or low for other groups. They can also <a className="link" href="https://doi.org/10.3389/fpubh.2022.941086" target="_blank" rel="noreferrer">miss raised blood sugar in people who aren&apos;t overweight</a>. A good score is never a reason to skip a check or ignore a symptom.</p></li>
          </ul>
        </section>

        <div className="mist">
          <Questions
            id="check-faq"
            title="Before you start"
            photo="older-couple"
            alt="An older couple enjoying time together"
            items={[
              ["Is this a diagnosis?", "No. It shows how your habits, history and numbers compare with what research links to staying well. Only a doctor, with proper tests, can diagnose anything.\nThink of it as a good first conversation: it tells you which parts of your health are helping you, which are working against you, and what's worth checking properly."],
              ["Who sees my answers?", "Only you. They stay on this page while it's open. They aren't saved, and they aren't sent to us."],
              ["What if I don't know my numbers?", "Leave them empty. You'll get a score from the parts you know, and we'll show you the range your full score could fall in. We won't guess for you."],
              ["Why does my BMI count?", "The published score includes it, so we do too. It can't tell muscle from fat, which is why we ask for your waist as well."],
              ["What if my score is low?", "Try not to worry. Start with the change that moves it most, and take the list of checks to a doctor. You can print the whole page to bring with you."],
              ["Who is it for?", "Adults who aren't pregnant and haven't given birth in the last six months. If you already have a condition, follow your doctor's plan first and use this as something to talk about."],
              ["How is this different from an Aurea membership?", "The check only knows what you tell it. It can point to a likely problem, but it can't see one.\nA membership measures what's happening inside you. A full team of doctors, scientists and specialists reads the results together, gives you a plan, and helps you follow it for the year."],
            ]}
          />
        </div>
        <JoinSection source="health-check" title="Find out what a quiz can't tell you" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
