"use client";

import { JoinSection } from "@/components/JoinSection";
import { MembershipValue, PricingFAQ, WhatsIncluded } from "@/components/MembershipValue";
import { Photo } from "@/components/Photo";
import { PriceBlock } from "@/components/PriceBlock";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { usePricing } from "@/lib/canvas";

const BEING = [
  ["headscarf", "A woman in a headscarf", "50% 25%", "Known by name", "Care that remembers who you are and what you're working towards."],
  ["dappled-face", "A face in dappled sunlight", "50% 50%", "Clear all year", "A picture of you that grows sharper with time."],
  ["breakfast", "Someone preparing breakfast at home", "50% 50%", "Built around your life", "Effortless, private and on your terms. No waiting rooms."],
  ["young-man", "A young man looking at the camera", "50% 20%", "Easy to act on", "Simple, specific next steps you can start this week."],
];

export function MembershipView() {
  const pricing = usePricing();
  const { price, perDay, code } = pricing;
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="friends-beach" alt="Friends together on a beach" priority position="50% 45%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">A whole year of someone looking out for you</h1>
            <p className="lede">From about {perDay} a day. {price}, paid once a year.</p>
            <a href="#join" className="btn">Join the waitlist</a>
          </div>
        </div>
      </header>
      <main>
        <section className="wrap sec split" aria-labelledby="value-h">
          <PriceBlock pricing={pricing}>
            <p className="fine">Joining the waitlist is free. No payment now, and no commitment.</p>
            <div className="fill"><Photo name="kit-duo" alt="The Aurea app on a phone, beside two Aurea tubes on the kit box" position="50% 62%" sizes="(max-width: 860px) 100vw, 40vw" /></div>
          </PriceBlock>
          <div className="stack" style={{ gap: 32 }}>
            <h2 id="value-h" className="d3">One price, with everything already in it. No separate bills for the review, the plan or the follow-up.</h2>
            <WhatsIncluded />
          </div>
        </section>

        <MembershipValue cur={code} />

        <section className="wrap sec" aria-labelledby="being-h">
          <div className="head"><h2 id="being-h" className="d2">What it feels like to be a member</h2></div>
          <ul className="tiles">
            {BEING.map(([photo, alt, position, t, d]) => (
              <li key={t} className="tile">
                <div className="tile-img"><Photo name={photo} alt={alt} position={position} sizes="(max-width: 960px) 76vw, 25vw" /></div>
                <h3 className="h3">{t}</h3>
                <p className="body">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pine" aria-labelledby="founding-h">
          <div className="wrap sec">
            <div className="head">
              <h2 id="founding-h" className="d2">Come in at the beginning</h2>
              <p className="lede">For those who join us first, and help us build what comes next.</p>
            </div>
            <ul className="cols">
              <li><h3 className="h3">First invitation</h3><p className="body">Waitlist members are invited before anyone else, as places open.</p></li>
              <li><h3 className="h3">Founding benefits</h3><p className="body">Benefits reserved for those who join us at the very beginning.</p></li>
              <li><h3 className="h3">A voice in what we build</h3><p className="body">Help shape Aurea, with a direct line to the founding team.</p></li>
            </ul>
          </div>
        </section>

        <section className="wrap sec split split-even" aria-labelledby="family-h">
          <div className="wide"><Photo name="cooking" alt="An older couple cooking together" sizes="(max-width: 860px) 100vw, 50vw" /></div>
          <div className="stack">
            <h2 id="family-h" className="d2">The best years are the ones you share</h2>
            <p className="lede">Founding members will be able to bring a partner, parents or family, wherever they live, and share the journey with their permission.</p>
          </div>
        </section>

        <PricingFAQ price={price} perDay={perDay} />
        <JoinSection source="membership" title="Save your place" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
