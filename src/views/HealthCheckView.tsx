"use client";

import { HealthCheck } from "@/components/HealthCheck";
import { JoinSection } from "@/components/JoinSection";
import { Questions } from "@/components/Questions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export function HealthCheckView() {
  return (
    <>
      <header id="top" className="hc-head">
        <SiteNav over joinHref="#join" />
        <div className="wrap">
          <h1 className="d1">The Healthy Years Check</h1>
          <p className="lede">Not a form. More like a conversation about how you live.</p>
        </div>
      </header>
      <main>
        <div className="hc-stage"><HealthCheck source="health-check" /></div>
        <Questions
          id="check-faq"
          title="Good to know"
          photo="older-couple"
          alt="An older couple enjoying time together"
          items={[
            ["Is this a diagnosis?", "No. It reads the pattern in how you live and turns it into an estimate. Only a doctor, with proper tests, can diagnose anything."],
            ["Why do some questions seem unrelated?", "On purpose. Ask people how healthy they are and most say “fine”. Ask what happens on the third floor and you learn a lot more.\nAnswer with the first thing that's true, not the thing you wish were true."],
            ["Why do you need my email and phone number?", "Your result opens once you've joined our waitlist, and that's how we reach you about your place. You can leave at any time."],
            ["Who sees my answers?", "Only you. They stay on this page and disappear when you close it. We get your name, email and phone number, and your score only if you tick the box to send it."],
            ["What if my result is older than I am?", "Try not to worry. Most of what's behind it can move. Start with one change, and take the list of checks to a doctor."],
            ["How is this different from an Aurea membership?", "This works from what you tell it. A membership measures what's happening inside you, has a full team read the results together, and stays with you for the year."],
          ]}
        />
        <JoinSection source="health-check-page" title="Find out what a quiz can't tell you" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
