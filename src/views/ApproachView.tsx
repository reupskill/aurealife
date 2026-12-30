import { YearWithAurea } from "@/components/ApproachExtras";
import { Beliefs } from "@/components/Beliefs";
import { ChosenForYou } from "@/components/ChosenForYou";
import { Compare } from "@/components/Compare";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { Scene } from "@/components/Scene";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export function ApproachView() {
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="hug" alt="A daughter hugging her smiling mother at a family gathering" priority position="50% 8%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Health, seen whole</h1>
            <p className="lede">Find things early, with people who help you act on them. Tracked over the years.</p>
          </div>
        </div>
      </header>
      <main>
        <section className="wrap sec" aria-labelledby="believe-h">
          <h2 id="believe-h" className="d2 only-h">Health is the one luxury you can&apos;t buy back</h2>
          <Beliefs />
        </section>

        <YearWithAurea />
        <ChosenForYou />

        <section className="compare" aria-labelledby="compare-h">
          <div className="wrap sec">
            <div className="head">
              <h2 id="compare-h" className="d2">Your tracker sees today. Aurea sees the years ahead.</h2>
            </div>
            <Compare />
          </div>
        </section>

        <Scene id="promise-h" photo="park" alt="A family of three sitting on the grass in a park" position="50% 60%" title="Never rushed. Never scared. Never left guessing.">
          <a href="#join" className="btn">Join the waitlist</a>
        </Scene>
        <JoinSection source="approach" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
