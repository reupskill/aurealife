/* Aurea's team, and what they hand you: a plan, each part with the kind of expert behind it.
   Nobody is named. Each kind of expert here should have at least one person behind it before the site goes live.
   The plan shows what one could look like. It isn't a real person's. */
import { Backgrounds } from "./Backgrounds";
import { Photo } from "./Photo";

const PLAN: [string, string][] = [
  ["Walk for 20 minutes after dinner", "Doctor"],
  ["Oily fish, twice a week", "Nutrition expert"],
  ["A closer look at your heart", "Heart specialist"],
  ["Look again in six months", "Your whole team"],
];

export function TeamBehind() {
  return (
    <section id="team" className="team" aria-labelledby="team-h">
      <div className="wrap sec">
        <div className="team-in">
          <div className="team-photo">
            <Photo name="team-talk" alt="Four colleagues talking over printed results" sizes="(max-width: 860px) 100vw, 50vw" position="50% 40%" />
            <div>
              <h2 id="team-h" className="d2">World-class scientists and clinicians, all looking at one person: you</h2>
            </div>
          </div>
          <div className="team-talk">
            <h3 className="d3">Your plan could look like this</h3>
            <ul>
              {PLAN.map(([what, who]) => <li key={what}><strong>{what}</strong>{who}</li>)}
            </ul>
          </div>
        </div>
        <Backgrounds />
      </div>
    </section>
  );
}
