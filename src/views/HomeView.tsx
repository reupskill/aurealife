"use client";

import { CheckBand } from "@/components/CheckBand";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { KitBand } from "@/components/KitBand";
import { JoinSection } from "@/components/JoinSection";
import { MarkerConstellation } from "@/components/MarkerConstellation";
import { YearBand } from "@/components/MembershipValue";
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
            <h1 className="d1">Feeling fine is a good start. Knowing is better.</h1>
            <p className="lede">We find what&apos;s changing in your body early. Then a team of doctors and specialists helps you turn it around, all year long.</p>
            <a href="#join" className="btn">Request your place</a>
          </div>
        </div>
      </header>

      <main>
        <QuietYears />

        <HowItWorks />

        <KitBand />

        <MarkerConstellation />

        <Scene id="beside-h" photo="consultation" alt="A doctor talking with someone across a desk" position="50% 30%" side="right" title="People beside you, all year">
          <div className="scene-chat">{Chat}</div>
        </Scene>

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
