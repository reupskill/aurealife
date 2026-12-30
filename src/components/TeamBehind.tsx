/* Aurea's team, and what they hand you: a plan, each part with the kind of expert behind it.
   Nobody is named. Each kind of expert here should have at least one person behind it before the site goes live.
   The plan shows what one could look like. It isn't a real person's. */
import { Backgrounds } from "./Backgrounds";
import { Photo } from "./Photo";

const WHEN = ["Week 1", "Month 1", "Month 3", "Month 6"];
/* What it does for the member, how it happens, and the columns it runs across. Say what they gain first.
   Never promise a result: the last line is what they're working towards. */
const PLAN: { gain: string; how: string; from: number; to: number }[] = [
  { gain: "You know why", how: "Low iron and short sleep. No more guessing.", from: 1, to: 4 },
  { gain: "You know what to do", how: "Habits and a lifestyle that fit you: how you eat, move, rest and handle stress.", from: 1, to: 5 },
  { gain: "You're not doing it alone", how: "Message your team whenever you're stuck.", from: 2, to: 5 },
  { gain: "You see if it's working", how: "We check your biomarkers again, next to your habits and lifestyle.", from: 3, to: 5 },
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
              <h3 className="d3">Always tired? Here&apos;s what six months can look like</h3>
            </div>
            <div className="plan">
              <div className="plan-when" aria-hidden="true">{WHEN.map((w) => <span key={w}>{w}</span>)}</div>
              <ul>
                {PLAN.map((r) => (
                  <li key={r.gain} style={{ gridColumn: `${r.from} / ${r.to}` }}>
                    <strong>{r.gain}</strong>{r.how}<span className="sr-only"> From {WHEN[r.from - 1].toLowerCase()}.</span>
                  </li>
                ))}
              </ul>
              <p className="plan-for"><strong>What it&apos;s all for</strong>Energy left at the end of the day, for the people you love.</p>
            </div>
          </div>
        </div>
        <Backgrounds />
      </div>
    </section>
  );
}
