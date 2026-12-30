"use client";

import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { StartBand } from "@/components/StartBand";
import { JoinSection } from "@/components/JoinSection";
import { MarkerConstellation } from "@/components/MarkerConstellation";
import { DayPrice } from "@/components/MembershipValue";
import { Photo } from "@/components/Photo";
import { Scene } from "@/components/Scene";
import { Chat } from "@/components/AppPanels";
import { QuietYears } from "@/components/QuietYears";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { TeamBehind } from "@/components/TeamBehind";
import { usePricing } from "@/lib/canvas";

export function HomeView() {
  const pricing = usePricing();
  return (
    <>
      <header id="top" className="hero hero-right">
        <Photo name="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" priority position="24% 40%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Know how your body is really doing</h1>
            <p className="lede">We check more than 150 biomarkers. Our team of scientists, specialists and medical experts then helps you act on what we find, all year.</p>
            <a href="#join" className="btn">Join the waitlist</a>
          </div>
        </div>
      </header>

      <main>
        <QuietYears />

        <HowItWorks />

        <StartBand />

        <MarkerConstellation />

        <Scene id="beside-h" photo="consultation" alt="A doctor talking with someone across a desk" position="50% 30%" side="right" title="A full medical and science team around you, all year">
          <div className="scene-chat">{Chat}</div>
        </Scene>

        <TeamBehind />

        <DayPrice pricing={pricing} />

        <JoinSection source="home" />
        <Faq />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
