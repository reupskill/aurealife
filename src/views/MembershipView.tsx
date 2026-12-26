"use client";

import { Faq } from "@/components/Faq";
import { JoinSection } from "@/components/JoinSection";
import { PriceBand, Rolling, WhatsIncluded, YearBand } from "@/components/MembershipValue";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { TeamBehind } from "@/components/TeamBehind";
import { usePricing } from "@/lib/canvas";

export function MembershipView() {
  const pricing = usePricing();
  const { price, perDay } = pricing;
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="cooking" alt="An older couple laughing and cooking together" priority position="50% 28%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">A whole year with a team looking out for you</h1>
            <p className="lede">We check what&apos;s happening inside your body, explain it and help you act on it, all year. From about {perDay} a day: {price}, paid once a year.</p>
            <a href="#join" className="btn">Request your place</a>
          </div>
        </div>
      </header>
      <main>
        <PriceBand pricing={pricing} />
        <WhatsIncluded />
        <TeamBehind />
        <Rolling />
        <YearBand pricing={pricing} />

        <JoinSection source="membership" title="Ask for your place" />
        <Faq start="Price" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
