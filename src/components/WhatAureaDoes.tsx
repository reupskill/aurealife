/* The plain answer to "what is Aurea?", beside what each part means for someone's health.
   Keep it free of outcome promises: we don't have member results to point to yet. */
import { site } from "@/lib/site";

const DOES: [string, string, string, string][] = [
  ["We look inside", `Out of ${site.markerCount} health markers, we choose the ones that matter for your age, sex and family history.`, "You see what you can't feel", "How your heart, blood sugar, kidneys, liver, hormones and nutrition are really doing."],
  ["Our clinical team reviews it", "Every result is checked, then explained to you in everyday words.", "You know what matters", "What's fine, what to keep an eye on, and what to take to a doctor soon."],
  ["We turn it into a plan", "A few changes to food, movement, sleep and stress, chosen from your own results.", "You act while it's small", "Many problems are simpler to slow down or turn around when they're found early."],
  ["We stay with you all year", "We follow your progress, answer your questions and look again where it's needed.", "You can tell what's working", "Your numbers sit side by side over time, so you're not guessing."],
];

export function WhatAureaDoes() {
  return (
    <section className="wrap sec does" aria-labelledby="does-h">
      <div className="stack">
        <h2 id="does-h" className="d2">So, what does Aurea do?</h2>
        <p className="lede">Think of it as a yearly look beneath the surface, with people beside you to act on what it finds.</p>
        <p className="lede">Most serious illness builds for years before you feel anything. Finding it early gives you more choices, and more healthy years to enjoy.</p>
        <a className="link" href="/approach">See how a year works</a>
      </div>
      <table className="does-t">
        <thead><tr><th scope="col">What we do</th><th scope="col">What it means for your health</th></tr></thead>
        <tbody>
          {DOES.map(([a, b, c, d]) => <tr key={a}><th scope="row"><strong>{a}</strong>{b}</th><td><strong>{c}</strong>{d}</td></tr>)}
        </tbody>
      </table>
    </section>
  );
}
