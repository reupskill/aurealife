"use client";
/* Aurea's team at work: pick something you might be feeling, and see what each kind of expert would look at.
   Nobody is named. Each kind of expert here should have at least one person behind it before the site goes live.
   The notes describe what an expert looks for in general. They aren't a real person's results. */
import { useState } from "react";
import { Backgrounds } from "./Backgrounds";
import { Photo } from "./Photo";

const CASES: { ask: string; notes: [string, string][]; plan: string }[] = [
  {
    ask: "I'm always tired",
    notes: [["Doctor", "How long has it been?"], ["Hormone specialist", "It could be a slow thyroid."], ["Nutrition expert", "I'd look at iron and vitamin D."]],
    plan: "One plan, starting with the likeliest cause.",
  },
  {
    ask: "Heart trouble runs in my family",
    notes: [["Heart specialist", "Cholesterol alone won't settle it."], ["Genetics expert", "Some of it is inherited. Let's find out."], ["Kidney specialist", "I'll read your blood pressure with this."]],
    plan: "Your own risk, not just your family's.",
  },
  {
    ask: "I feel completely fine",
    notes: [["Doctor", "The best time to learn your normal."], ["Healthy ageing researcher", "We'll compare with this in five years."], ["Data scientist", "One result is a dot. A few make a direction."]],
    plan: "An early warning if anything drifts.",
  },
];

export function TeamBehind() {
  const [at, setAt] = useState(0);
  const { notes, plan } = CASES[at];
  return (
    <section id="team" className="team" aria-labelledby="team-h">
      <div className="wrap sec">
        <div className="team-in">
          <div className="team-photo">
            <Photo name="team-talk" alt="Four colleagues talking over printed results" sizes="(max-width: 860px) 100vw, 50vw" position="50% 40%" />
            <div>
              <h2 id="team-h" className="d2">A world-class team, all looking at one person: you</h2>
            </div>
          </div>
          <div className="team-talk">
            <div role="group" aria-label="Choose a starting point" className="picks-row">
              {CASES.map((c, i) => <button key={c.ask} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{c.ask}</button>)}
            </div>
            <div aria-live="polite">
              <ul>
                {notes.map(([who, says]) => <li key={who}><strong>{who}</strong>{says}</li>)}
              </ul>
              <p className="team-plan"><strong>What you get</strong>{plan}</p>
            </div>
          </div>
        </div>
        <Backgrounds />
      </div>
    </section>
  );
}
