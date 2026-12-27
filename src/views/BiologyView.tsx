 
import { CheckupGap, OftenMissed, TwoStories } from "@/components/CheckupGap";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { WhoCanSee } from "@/components/WhoCanSee";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export function BiologyView() {
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="shoulder" alt="Sunlight falling across a person's shoulder" priority position="50% 40%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">It all starts inside you</h1>
            <p className="lede">Your heart, hormones and energy are all talking. We help you hear them early.</p>
          </div>
        </div>
      </header>
      <main>
        <CheckupGap />
        <TwoStories />
        <OftenMissed />

        <WhoCanSee />
        <JoinSection source="biology" title="Get to know your own body" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
