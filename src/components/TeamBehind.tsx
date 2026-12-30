/* Aurea's team, and what they hand you: a plan, each part with the kind of expert behind it.
   Nobody is named. Each kind of expert here should have at least one person behind it before the site goes live.
   The plan shows what one could look like. It isn't a real person's. */
import { Backgrounds } from "./Backgrounds";
import { Photo } from "./Photo";

const WHEN = ["Week 1", "Month 1", "Month 3", "Month 6"];
/* What to do, who is behind it, and the columns it runs across. The last ones are ours to do, not the member's. */
const PLAN: { what: string; who: string; from: number; to: number; ours?: boolean }[] = [
  { what: "Iron-rich meals", who: "Nutrition expert", from: 1, to: 4 },
  { what: "Asleep by 10:30", who: "Clinical team", from: 1, to: 5 },
  { what: "Strength, twice a week", who: "Doctor", from: 2, to: 5 },
  { what: "We check your iron again", who: "Clinical team", from: 3, to: 5, ours: true },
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
            <div className="plan-goal">
              <h3 className="d3">You want more energy</h3>
              <p className="body">We found low iron and short sleep. So this is your plan.</p>
            </div>
            <div className="plan">
              <div className="plan-when" aria-hidden="true">{WHEN.map((w) => <span key={w}>{w}</span>)}</div>
              <ul>
                {PLAN.map((r) => (
                  <li key={r.what} className={r.ours ? "ours" : undefined} style={{ gridColumn: `${r.from} / ${r.to}` }}>
                    <strong>{r.what}</strong>{r.who}<span className="sr-only">, from {WHEN[r.from - 1].toLowerCase()}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <Backgrounds />
      </div>
    </section>
  );
}
