import { YearWithAurea } from "@/components/ApproachExtras";
import { ChosenForYou } from "@/components/ChosenForYou";
import { Compare } from "@/components/Compare";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { Scene } from "@/components/Scene";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

const BELIEFS = [
  { t: "Early beats urgent", photo: "floral-side", alt: "A woman in a floral shirt looking into the light", position: "50% 12%" },
  { t: "Everything is connected", photo: "eye", alt: "A close view of an eye", position: "50% 50%" },
  { t: "You are your own normal", photo: "young-man", alt: "A young man resting in soft light", position: "50% 15%" },
  { t: "Calm helps more than fear", photo: "headscarf", alt: "A woman in a headscarf with her eyes lowered", position: "50% 30%" },
];

export function ApproachView() {
  return (
    <>
      <header id="top" className="hero hero-page">
        <Photo name="hug" alt="A daughter hugging her smiling mother at a family gathering" priority position="50% 8%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Health, seen whole</h1>
            <p className="lede">A year of finding things early, and people who help you act on them.</p>
          </div>
        </div>
      </header>
      <main>
        <section className="wrap sec" aria-labelledby="believe-h">
          <h2 id="believe-h" className="d2 only-h">Health is the one luxury you can&apos;t buy back</h2>
          <ul className="beliefs">
            {BELIEFS.map((b) => <li key={b.t}><Photo name={b.photo} alt={b.alt} position={b.position} sizes="(max-width: 860px) 50vw, 25vw" /><h3 className="d3">{b.t}</h3></li>)}
          </ul>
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

        <Scene id="promise-h" photo="older-couple" alt="An older couple sitting together by a lake" position="50% 30%" title="Never rushed. Never scared. Never left guessing.">
          <a href="#join" className="btn">Request your place</a>
        </Scene>
        <JoinSection source="approach" />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}
