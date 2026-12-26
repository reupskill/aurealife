"use client";

import { CheckBand } from "@/components/CheckBand";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { KitBand } from "@/components/KitBand";
import { JoinSection } from "@/components/JoinSection";
import { MarkerConstellation } from "@/components/MarkerConstellation";
import { YearBand } from "@/components/MembershipValue";
import { Photo } from "@/components/Photo";
import { QuietYears } from "@/components/QuietYears";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { TeamBehind } from "@/components/TeamBehind";
import { usePricing } from "@/lib/canvas";
import { site } from "@/lib/site";

export function HomeView() {
  const pricing = usePricing();
  return (
    <>
      <header id="top" className="hero hero-right">
        <Photo name="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" priority position="24% 40%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Feeling fine is a good start. Knowing is better.</h1>
            <p className="lede">Aurea looks after your health before something goes wrong. We check more than 150 signals from your heart to your hormones and choose the ones that matter for you. Then our doctors and specialists turn them into one clear plan, and stay with you all year.</p>
            <a href="#join" className="btn">Request your place</a>
          </div>
          <ul className="facts">
            <li><strong>{site.markerCount} biomarkers</strong>tracked, yours chosen for you</li>
            <li><strong>Every result</strong>read by doctors and specialists</li>
            <li><strong>All year</strong>with a team beside you</li>
          </ul>
        </div>
      </header>

      <main>
        <QuietYears />

        <HowItWorks />

        <KitBand />

        <section className="mist" aria-labelledby="quiet-h">
          <div className="wrap sec split split-even">
            <div className="tall"><Photo name="man-window" alt="A man with his eyes closed beside a window" position="40% 50%" sizes="(max-width: 860px) 100vw, 50vw" /></div>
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

        <section className="kit kit-flip" aria-labelledby="beside-h">
          <div className="kit-copy">
            <h2 id="beside-h" className="d2">People beside you, all year</h2>
            <p className="lede">Most check-ups end with a printout. We&apos;re just getting started.</p>
            <ul className="rows">
              <li><h3 className="h3">Someone to ask</h3><p className="body">Send a question about your results whenever one comes to mind.</p></li>
              <li><h3 className="h3">A plan that keeps up</h3><p className="body">When your life changes, we change the plan with you.</p></li>
              <li><h3 className="h3">Another look</h3><p className="body">If a number needs checking again, we check it again.</p></li>
            </ul>
            <a href="#join" className="btn btn-ink">Request your place</a>
          </div>
          <div className="kit-img"><Photo name="consultation" alt="A doctor talking with someone across a desk" sizes="(max-width: 860px) 100vw, 60vw" position="50% 30%" /></div>
        </section>

        <CheckBand />
        <TeamBehind />

        <YearBand pricing={pricing} more />

        <JoinSection source="home" title="Start while you still feel well" />
        <Faq />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
