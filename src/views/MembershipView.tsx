"use client";

import { JoinSection } from "@/components/JoinSection";
import { PriceBand, PricingFAQ, VisitCompare, WhatsIncluded } from "@/components/MembershipValue";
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
            <a href="#join" className="btn">Join the waitlist</a>
          </div>
        </div>
      </header>
      <main>
        <PriceBand pricing={pricing} />
        <WhatsIncluded />
        <TeamBehind />
        <VisitCompare pricing={pricing} />

        <section className="over-photo over-tall" aria-labelledby="founding-h">
          <Photo name="friends-beach" alt="" position="50% 55%" />
          <div className="wrap sec">
            <div className="head">
              <h2 id="founding-h" className="d2">Come in at the beginning</h2>
              <p className="lede">For those who join us first, and help us build what comes next.</p>
            </div>
            <ul className="cols">
              <li><h3 className="d3">First invitation</h3><p className="body">Waitlist members are invited before anyone else, as places open.</p></li>
              <li><h3 className="d3">Founding benefits</h3><p className="body">Benefits reserved for those who join us at the very beginning.</p></li>
              <li><h3 className="d3">A voice in what we build</h3><p className="body">Help shape Aurea, with a direct line to the founding team.</p></li>
            </ul>
          </div>
        </section>

        <PricingFAQ />
        <JoinSection source="membership" title="Save your place" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
