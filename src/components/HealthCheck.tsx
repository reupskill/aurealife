"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { EmailGate, button, card, ghost, ink, muted, serif, teal } from "./lead";

/*
 * Healthy Years Check: a short, plain-language quiz built on well-known risk
 * factors for heart disease, type 2 diabetes and kidney disease. It is a guide,
 * never a diagnosis. Points per answer feed four areas; the score is 100 minus
 * the share of possible points.
 */

type AreaKey = "heart" | "sugar" | "kidney" | "recovery";
const AREA_LABEL: Record<AreaKey, string> = {
  heart: "Heart & circulation",
  sugar: "Blood sugar & metabolism",
  kidney: "Kidneys",
  recovery: "Sleep, stress & recovery",
};

type Option = { label: string; pts: Partial<Record<AreaKey, number>>; tip?: string };
type Question = { id: string; q: string; help?: string; multi?: boolean; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: "age",
    q: "How old are you?",
    options: [
      { label: "Under 35", pts: {} },
      { label: "35–44", pts: { heart: 1, sugar: 1, kidney: 1 } },
      { label: "45–54", pts: { heart: 2, sugar: 2, kidney: 1 } },
      { label: "55–64", pts: { heart: 3, sugar: 3, kidney: 2 } },
      { label: "65 or over", pts: { heart: 4, sugar: 3, kidney: 3 } },
    ],
  },
  {
    id: "family",
    q: "Has a parent, brother or sister had any of these?",
    help: "Choose all that apply.",
    multi: true,
    options: [
      { label: "High blood pressure or stroke", pts: { heart: 2, kidney: 1 }, tip: "High blood pressure runs in your family. Check yours at least twice a year, even when you feel well." },
      { label: "Heart attack before 60", pts: { heart: 3 }, tip: "Early heart disease in the family is worth a fuller look at your cholesterol picture, not just the basic numbers." },
      { label: "Type 2 diabetes", pts: { sugar: 3, kidney: 1 }, tip: "Diabetes in the family means a yearly blood sugar check is worth it, long before any symptoms." },
      { label: "Kidney disease", pts: { kidney: 3 }, tip: "Kidney trouble in the family is a reason to check kidney function every year. Early changes are silent." },
      { label: "None of these, or I don't know", pts: {} },
    ],
  },
  {
    id: "bp",
    q: "When did you last have your blood pressure checked?",
    options: [
      { label: "In the last year, and it was normal", pts: {} },
      { label: "In the last year, and I was told it was high", pts: { heart: 3, kidney: 2 }, tip: "A high reading deserves a follow-up. Several readings over a few weeks tell you far more than one." },
      { label: "I take medicine for blood pressure", pts: { heart: 2, kidney: 2 }, tip: "If you take blood pressure medicine, check that it's actually keeping you in range, at home and over time." },
      { label: "More than a year ago, or never", pts: { heart: 2, kidney: 1 }, tip: "High blood pressure rarely shows symptoms. A simple check this month is the easiest win on this list." },
    ],
  },
  {
    id: "waist",
    q: "Compared with five years ago, your waist is…",
    options: [
      { label: "About the same or smaller", pts: {} },
      { label: "A little bigger", pts: { sugar: 1, heart: 1 } },
      { label: "Noticeably bigger", pts: { sugar: 3, heart: 2 }, tip: "Weight gained around the middle is closely linked to blood sugar. It's often the first sign worth acting on." },
    ],
  },
  {
    id: "move",
    q: "How often do you move enough to breathe harder?",
    help: "Brisk walking, dancing, sport or the gym all count.",
    options: [
      { label: "Most days, 150+ minutes a week", pts: {} },
      { label: "Once or twice a week", pts: { heart: 1, sugar: 1 } },
      { label: "Rarely", pts: { heart: 2, sugar: 2 }, tip: "Start with a 20-minute brisk walk after your biggest meal. It helps your blood sugar the same day." },
    ],
  },
  {
    id: "food",
    q: "How often do you have sweet drinks, pastries or fried snacks?",
    options: [
      { label: "Rarely", pts: {} },
      { label: "A few times a week", pts: { sugar: 1, heart: 1 } },
      { label: "Most days", pts: { sugar: 2, heart: 1 }, tip: "Swap one sweet drink a day for water or unsweetened tea. It's a small change your blood sugar will notice." },
    ],
  },
  {
    id: "salt",
    q: "Do you add salt or stock cubes to most meals?",
    options: [
      { label: "Rarely", pts: {} },
      { label: "Sometimes", pts: { heart: 1 } },
      { label: "Almost always", pts: { heart: 2, kidney: 1 }, tip: "Cutting back on added salt and stock cubes is one of the quickest ways to bring blood pressure down." },
    ],
  },
  {
    id: "sleep",
    q: "How much sleep do you usually get?",
    options: [
      { label: "7–9 hours, mostly unbroken", pts: {} },
      { label: "6–7 hours", pts: { recovery: 1 } },
      { label: "Under 6 hours, or often broken", pts: { recovery: 3, heart: 1, sugar: 1 }, tip: "Short or broken sleep raises blood pressure and blood sugar over time. Guard a fixed bedtime for two weeks and see how you feel." },
    ],
  },
  {
    id: "stress",
    q: "How often do you feel stretched thin or stressed?",
    options: [
      { label: "Rarely", pts: {} },
      { label: "Some weeks", pts: { recovery: 1 } },
      { label: "Most weeks", pts: { recovery: 3, heart: 1 }, tip: "Long-running stress shows up in your body, not just your mood. Ten quiet minutes a day is a real start." },
    ],
  },
  {
    id: "smoke",
    q: "Do you smoke or vape?",
    options: [
      { label: "Never", pts: {} },
      { label: "I used to", pts: { heart: 1 } },
      { label: "Yes", pts: { heart: 3, kidney: 1 }, tip: "Stopping smoking is the single biggest thing you can do for your heart. Ask for support; it doubles your chances." },
    ],
  },
  {
    id: "drink",
    q: "How many alcoholic drinks do you have in a typical week?",
    options: [
      { label: "None or up to 7", pts: {} },
      { label: "8 to 14", pts: { heart: 1, recovery: 1 } },
      { label: "More than 14", pts: { heart: 2, recovery: 2, sugar: 1 }, tip: "More than 14 drinks a week strains your heart and liver. Try two or three alcohol-free days a week." },
    ],
  },
  {
    id: "checkup",
    q: "When did you last have a full health check with blood work?",
    options: [
      { label: "In the last year", pts: {} },
      { label: "One to three years ago", pts: { heart: 1, sugar: 1, kidney: 1 } },
      { label: "Longer ago, or never", pts: { heart: 2, sugar: 2, kidney: 2 }, tip: "Most early changes in the heart, blood sugar and kidneys are silent. A full check gives you a starting point to compare against." },
    ],
  },
];

const MAX: Record<AreaKey, number> = (() => {
  const m: Record<AreaKey, number> = { heart: 0, sugar: 0, kidney: 0, recovery: 0 };
  for (const q of QUESTIONS) {
    for (const k of Object.keys(m) as AreaKey[]) {
      const vals = q.options.map((o) => o.pts[k] ?? 0);
      m[k] += q.multi ? vals.reduce((a, b) => a + b, 0) : Math.max(...vals);
    }
  }
  return m;
})();

type Answers = Record<string, number[]>;

function score(answers: Answers) {
  const got: Record<AreaKey, number> = { heart: 0, sugar: 0, kidney: 0, recovery: 0 };
  const tips: { tip: string; weight: number }[] = [];
  for (const q of QUESTIONS) {
    for (const i of answers[q.id] ?? []) {
      const o = q.options[i];
      let w = 0;
      for (const [k, v] of Object.entries(o.pts) as [AreaKey, number][]) {
        got[k] += v;
        w += v;
      }
      if (o.tip) tips.push({ tip: o.tip, weight: w });
    }
  }
  const areas = (Object.keys(got) as AreaKey[]).map((k) => ({ key: k, label: AREA_LABEL[k], pct: Math.round((got[k] / MAX[k]) * 100) }));
  const totalGot = Object.values(got).reduce((a, b) => a + b, 0);
  const totalMax = Object.values(MAX).reduce((a, b) => a + b, 0);
  const overall = Math.max(0, Math.round(100 - (totalGot / totalMax) * 100));
  const steps = tips.sort((a, b) => b.weight - a.weight).slice(0, 3).map((t) => t.tip);
  if (steps.length === 0) steps.push("You're doing the basics well. A full baseline check now gives you numbers to compare against as the years go by.");
  return { overall, areas, steps };
}

function band(n: number) {
  if (n >= 80) return { name: "Strong foundations", text: "Your answers point to habits and a history that work in your favour. Keep them, and get a baseline so you can see change early." };
  if (n >= 60) return { name: "Worth a closer look", text: "A few things in your answers can quietly add up over the years. None of them are alarming on their own, and most are easy to act on." };
  return { name: "Time to look under the hood", text: "Several of your answers are linked to problems that build silently for years. That isn't a diagnosis, but it is a good reason to get properly checked soon." };
}

export function HealthCheck({ source = "health-check" }: { source?: string }) {
  const [step, setStep] = useState(-1); // -1 intro, 0..n-1 questions, n result
  const [answers, setAnswers] = useState<Answers>({});
  const [sent, setSent] = useState(false);
  const n = QUESTIONS.length;
  const result = useMemo(() => (step >= n ? score(answers) : null), [step, n, answers]);

  // Analytics: only how far people get (step numbers). Never answers, score or band.
  const furthest = useRef(-1);
  useEffect(() => {
    if (step <= furthest.current) return;
    furthest.current = step;
    if (step === 0) track("health_check_started", { source });
    else if (step === n) track("health_check_completed", { source, questions: n });
    else if (step > 0) track("health_check_question_answered", { source, step });
  }, [step, n, source]);

  function pick(q: Question, i: number) {
    if (q.multi) {
      const cur = answers[q.id] ?? [];
      const none = q.options.length - 1;
      let next: number[];
      if (i === none) next = cur.includes(none) ? [] : [none];
      else next = cur.includes(i) ? cur.filter((x) => x !== i) : [...cur.filter((x) => x !== none), i];
      setAnswers({ ...answers, [q.id]: next });
    } else {
      setAnswers({ ...answers, [q.id]: [i] });
      setTimeout(() => setStep((s) => s + 1), 180);
    }
  }

  const shell = { ...card, padding: "clamp(24px, 4vw, 48px)", display: "flex", flexDirection: "column" as const, gap: 28, minHeight: 520 };

  if (step < 0) {
    return (
      <div className="au-prose" style={shell}>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: teal }}>HEALTHY YEARS CHECK · 2 MINUTES</span>
        <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.03em" }}>
          How are you <em style={{ color: teal }}>really</em> doing?
        </h3>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: muted, maxWidth: 560 }}>
          Twelve quick questions about your history and habits. You&apos;ll get a Healthy Years Score, a read on four areas of your health, and three simple things to do next.
        </p>
        <ul style={{ margin: 0, paddingLeft: 20, color: muted, fontSize: 15, lineHeight: 1.9 }}>
          <li>Private: your answers stay on your device.</li>
          <li>Based on well-known risk factors for heart, blood sugar and kidney health.</li>
          <li>A guide, not a diagnosis.</li>
        </ul>
        <div style={{ marginTop: "auto" }}>
          <button type="button" style={button} onClick={() => setStep(0)}>
            Start the check
          </button>
        </div>
      </div>
    );
  }

  if (step < n) {
    const q = QUESTIONS[step];
    const sel = answers[q.id] ?? [];
    return (
      <div className="au-prose" style={shell}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ fontSize: 13, color: muted }}>
            Question {step + 1} of {n}
          </span>
          <div role="progressbar" aria-valuemin={0} aria-valuemax={n} aria-valuenow={step + 1} style={{ height: 4, borderRadius: 4, background: "#ECE7DE" }}>
            <div style={{ width: `${((step + 1) / n) * 100}%`, height: "100%", borderRadius: 4, background: teal, transition: "width .3s" }} />
          </div>
        </div>
        <fieldset style={{ border: 0, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          <legend style={{ padding: 0, marginBottom: 6, fontFamily: serif, fontSize: "clamp(24px, 2.6vw, 34px)", lineHeight: 1.15, letterSpacing: "-0.02em", color: ink }}>{q.q}</legend>
          {q.help ? <p style={{ margin: "0 0 6px", fontSize: 14, color: muted }}>{q.help}</p> : null}
          {q.options.map((o, i) => {
            const on = sel.includes(i);
            return (
              <button
                key={o.label}
                type="button"
                role={q.multi ? "checkbox" : "radio"}
                aria-checked={on}
                onClick={() => pick(q, i)}
                style={{ textAlign: "left", minHeight: 56, padding: "14px 20px", borderRadius: 16, border: `1px solid ${on ? teal : "#E3DDD2"}`, background: on ? "#E7F2EF" : "#FFFFFF", color: ink, fontSize: 16, cursor: "pointer" }}
              >
                {o.label}
              </button>
            );
          })}
        </fieldset>
        <div style={{ marginTop: "auto", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button type="button" style={ghost} onClick={() => setStep((s) => s - 1)}>
            Back
          </button>
          {q.multi ? (
            <button type="button" style={{ ...button, opacity: sel.length ? 1 : 0.4 }} disabled={!sel.length} onClick={() => setStep((s) => s + 1)}>
              Next
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  const r = result!;
  const b = band(r.overall);
  return (
    <div className="au-prose" style={shell} aria-live="polite">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
        <div style={{ position: "relative", width: 160, height: 160, flex: "0 0 auto" }}>
          <svg viewBox="0 0 120 120" width="160" height="160" aria-hidden="true">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#ECE7DE" strokeWidth="8" />
            <circle cx="60" cy="60" r="52" fill="none" stroke={teal} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(r.overall / 100) * 326.7} 326.7`} transform="rotate(-90 60 60)" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: serif, fontSize: 48, lineHeight: 1 }}>{r.overall}</span>
            <span style={{ fontSize: 12, color: muted }}>out of 100</span>
          </div>
        </div>
        <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: teal }}>YOUR HEALTHY YEARS SCORE</span>
          <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 34, letterSpacing: "-0.02em" }}>{b.name}</h3>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: muted }}>{b.text}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {r.areas.map((a) => {
          const level = a.pct < 25 ? "Looking good" : a.pct < 50 ? "Keep an eye on it" : "Worth checking";
          return (
            <div key={a.key} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>{a.label}</span>
                <span style={{ color: muted }}>{level}</span>
              </div>
              <div style={{ height: 6, borderRadius: 6, background: "#ECE7DE" }}>
                <div style={{ width: `${Math.max(4, a.pct)}%`, height: "100%", borderRadius: 6, background: a.pct < 25 ? teal : a.pct < 50 ? "#C9A24B" : "#B4553F" }} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: teal }}>THREE THINGS TO DO NEXT</span>
        <ol style={{ margin: 0, paddingLeft: 22, display: "flex", flexDirection: "column", gap: 10, fontSize: 16, lineHeight: 1.55 }}>
          {r.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>

      <div style={{ borderTop: "1px solid #ECE7DE", paddingTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
        {sent ? (
          <p style={{ margin: 0, fontSize: 16 }}>Thank you. Your result is on its way, and you&apos;re on the list for early access.</p>
        ) : (
          <>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>
              <strong>A questionnaire can only see so much.</strong> Get your full result by email and early access to Aurea, which reads 120+ markers to show what&apos;s really happening inside.
            </p>
            <EmailGate source={source} cta="Email me my result" consent="Yes, email me my result and occasional news from Aurea. I can unsubscribe any time." details={{ score: String(r.overall), band: b.name }} onDone={() => { setSent(true); track("lead_form_submitted", { source, form: "health-check-result" }); }} note="No spam. One email with your result, then updates on early access." />
          </>
        )}
        <button type="button" onClick={() => { furthest.current = -1; setAnswers({}); setStep(-1); setSent(false); }} style={{ alignSelf: "flex-start", background: "none", border: 0, padding: 0, color: muted, fontSize: 14, textDecoration: "underline", cursor: "pointer" }}>
          Start again
        </button>
      </div>
      <p style={{ margin: 0, fontSize: 12, color: "#6B7674" }}>
        This check is for general information and is not medical advice or a diagnosis. If you have symptoms or concerns, please see a doctor.
      </p>
    </div>
  );
}
