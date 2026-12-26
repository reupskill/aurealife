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
    notes: [
      ["Doctor", "How long has it been, and what else has changed? Let's rule out anything urgent."],
      ["Hormone specialist", "A slow thyroid can feel exactly like this. So can poor sleep."],
      ["Nutrition expert", "Iron, B12 and vitamin D first. All three are common, and all three can be put right."],
      ["Movement and sleep expert", "What does a normal week look like? The answer is often in there."],
    ],
    plan: "One plan that starts with the likeliest cause, and a date to check it worked.",
  },
  {
    ask: "Heart trouble runs in my family",
    notes: [
      ["Heart specialist", "Cholesterol alone won't settle it. We'll look at the particles that build up in arteries."],
      ["Genetics expert", "Some heart risk is inherited. It's worth knowing once, and early."],
      ["Kidney specialist", "The heart and kidneys share the same pressure. We read them together."],
      ["Nutrition expert", "We'll keep the food you love, and change the few things that count."],
    ],
    plan: "A clear picture of your own risk, not just your family's, and what to do about it.",
  },
  {
    ask: "I feel completely fine",
    notes: [
      ["Doctor", "Good. This is the best time to learn what your normal looks like."],
      ["Healthy ageing researcher", "Your numbers today are what we'll compare with in five years."],
      ["Data scientist", "One result is a dot. A few years of them is a direction."],
      ["Measurement scientist", "We check that every number can be trusted before you see it."],
    ],
    plan: "Your own healthy baseline, and an early warning if anything starts to drift.",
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
              <p className="lede">Doctors, scientists and specialists, reading the same results and talking to each other.</p>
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
