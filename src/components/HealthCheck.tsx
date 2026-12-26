"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import {
  bmiOf, diabetesRisk, healthScore, kidneyRisk, levers, urgentPressure,
  type Answers, type Condition, type FactorKey, type Family, type FoodItem, type Sex, type Smoking,
} from "@/lib/healthScore";

/*
 * Healthy Years Check. The scoring lives in lib/healthScore.ts, with its sources.
 * It is a guide, never a diagnosis. Answers stay in this component: they are never saved, sent or tracked.
 */

type Form = {
  sex: Sex | "";
  age: string;
  pregnant: boolean;
  metricHeight: boolean; cm: string; ft: string; inch: string;
  metricWeight: boolean; weight: string;
  waistIn: boolean; waist: string;
  days: string; minutes: string;
  activeDaily: "" | "yes" | "no";
  sleep: string;
  smoking: Smoking | "";
  smokerAtHome: "" | "yes" | "no";
  food: FoodItem[];
  conditions: Condition[];
  medicines: ("bp" | "cholesterol")[];
  family: Family | "";
  sys: string; dia: string;
  cholMmol: boolean; total: string; hdl: string;
  sugarKind: "hba1c" | "fasting";
  sugarMmol: boolean; sugar: string;
};

const EMPTY: Form = {
  sex: "", age: "", pregnant: false, metricHeight: true, cm: "", ft: "", inch: "", metricWeight: true, weight: "", waistIn: false, waist: "",
  days: "", minutes: "", activeDaily: "", sleep: "", smoking: "", smokerAtHome: "", food: [], conditions: [], medicines: [], family: "",
  sys: "", dia: "", cholMmol: false, total: "", hdl: "", sugarKind: "hba1c", sugarMmol: false, sugar: "",
};

const STEPS = ["About you", "Your days", "Your food", "Your history", "Your numbers"];

const FOOD: [FoodItem, string, string][] = [
  ["veg", "Vegetables every day", "Leafy greens, okra, tomatoes, salad"],
  ["fruit", "Fruit every day", "Whole fruit, not juice"],
  ["protein", "Beans, fish or nuts most days", "In place of red or processed meat"],
  ["noSweetDrinks", "Sweet drinks once a week or less", "Soft drinks, malt, sweetened juice"],
  ["noFried", "Fried food and pastries twice a week or less", "Including fast food and salty snacks"],
];
const CONDITIONS: [Condition, string][] = [
  ["bp", "High blood pressure"],
  ["diabetes", "Diabetes"],
  ["highSugar", "High blood sugar once before, or in pregnancy"],
  ["heart", "Heart attack, angina or stroke"],
  ["heartFailure", "Heart failure"],
  ["legs", "Poor circulation in the legs"],
  ["kidney", "Kidney disease"],
  ["protein", "Protein in your urine"],
  ["anaemia", "Anaemia (low blood count)"],
];
const SMOKING: [Smoking, string][] = [
  ["never", "Never smoked"],
  ["quit5", "Stopped 5 or more years ago"],
  ["quit1", "Stopped 1 to 5 years ago"],
  ["quit0", "Stopped in the last year"],
  ["vape", "I vape"],
  ["smoke", "I smoke"],
];

const FACTOR: Record<FactorKey, { name: string; aim: string; lever: string; missing?: string }> = {
  food: { name: "Food", aim: "All five habits, most weeks", lever: "Add the food habits you didn't tick, one at a time" },
  activity: { name: "Movement", aim: "150 minutes a week or more", lever: "Build up to 150 minutes of brisk movement a week" },
  nicotine: { name: "Smoking", aim: "Never, and a smoke-free home", lever: "Stay free of nicotine, at home too. The full gain takes five years; it starts in the first" },
  sleep: { name: "Sleep", aim: "7 to 9 hours", lever: "Settle into 7 to 9 hours a night" },
  weight: { name: "Weight for height", aim: "BMI under 25", lever: "Bring your BMI under 25. Even part of the way counts" },
  pressure: { name: "Blood pressure", aim: "Under 120/80", lever: "Work with a doctor to bring blood pressure under 120/80", missing: "Many pharmacies can check it in minutes" },
  cholesterol: { name: "Cholesterol", aim: "Non-HDL under 130 mg/dL", lever: "", missing: "Total and HDL cholesterol, from one check" },
  sugar: { name: "Blood sugar", aim: "HbA1c under 5.7%", lever: "", missing: "HbA1c, or a fasting reading" },
};

const num = (v: string) => (v.trim() === "" ? NaN : Number(v.replace(",", ".")));
const between = (n: number, lo: number, hi: number) => Number.isFinite(n) && n >= lo && n <= hi;

const heightCm = (f: Form) => (f.metricHeight ? num(f.cm) : num(f.ft) * 30.48 + (f.inch.trim() ? num(f.inch) : 0) * 2.54);
const weightKg = (f: Form) => num(f.weight) * (f.metricWeight ? 1 : 0.45359237);
const waistCm = (f: Form) => num(f.waist) * (f.waistIn ? 2.54 : 1);
const mgChol = (f: Form, v: string) => num(v) * (f.cholMmol ? 38.67 : 1);
const mgSugar = (f: Form) => num(f.sugar) * (f.sugarMmol ? 18.016 : 1);

type Errors = Partial<Record<keyof Form | "height", string>>;

function check(step: number, f: Form): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!f.sex) e.sex = "Choose one. The research scores women and men differently.";
    if (!between(num(f.age), 18, 110)) e.age = "This check is for adults, 18 and over.";
    if (!between(heightCm(f), 120, 230)) e.height = "Please check your height.";
    if (!between(weightKg(f), 30, 320)) e.weight = "Please check your weight.";
    if (f.waist.trim() && !between(waistCm(f), 45, 220)) e.waist = "Please check this, or leave it empty.";
  } else if (step === 1) {
    if (f.days === "") e.days = "Choose the number of days.";
    if (f.days !== "" && f.days !== "0" && !between(num(f.minutes), 1, 600)) e.minutes = "About how many minutes?";
    if (!f.activeDaily) e.activeDaily = "Choose one.";
    if (!f.sleep) e.sleep = "Choose the closest.";
    if (!f.smoking) e.smoking = "Choose one.";
    if (!f.smokerAtHome) e.smokerAtHome = "Choose one.";
  } else if (step === 3) {
    if (!f.family) e.family = "Choose one. If you don't know, choose the first.";
  } else if (step === 4) {
    const s = num(f.sys), d = num(f.dia);
    if ((f.sys.trim() || f.dia.trim()) && !(between(s, 70, 260) && between(d, 35, 160) && s > d)) e.sys = "Please check both numbers. The first is the larger one.";
    if (f.total.trim() || f.hdl.trim()) {
      const t = mgChol(f, f.total), h = mgChol(f, f.hdl);
      if (!(between(t, 70, 500) && between(h, 10, 150) && t > h)) e.total = "Please check both numbers and the unit.";
    }
    if (f.sugar.trim() && !(f.sugarKind === "hba1c" ? between(num(f.sugar), 3.5, 18) : between(mgSugar(f), 45, 600))) e.sugar = "Please check the number and the unit.";
  }
  return e;
}

function toAnswers(f: Form): Answers {
  const chol = f.total.trim() !== "" && f.hdl.trim() !== "";
  const has = (v: string) => v.trim() !== "";
  return {
    age: num(f.age), sex: f.sex || "female", heightCm: heightCm(f), weightKg: weightKg(f), waistCm: has(f.waist) ? waistCm(f) : undefined,
    activeMinutes: f.days === "0" ? 0 : Math.round(num(f.days) * num(f.minutes)), activeDaily: f.activeDaily === "yes", sleepHours: num(f.sleep),
    smoking: f.smoking || "never", smokerAtHome: f.smokerAtHome === "yes", food: f.food, conditions: f.conditions,
    bpMedicine: f.medicines.includes("bp"), cholesterolMedicine: f.medicines.includes("cholesterol"), familyDiabetes: f.family || "none",
    systolic: has(f.sys) ? num(f.sys) : undefined, diastolic: has(f.dia) ? num(f.dia) : undefined,
    totalCholesterol: chol ? mgChol(f, f.total) : undefined, hdl: chol ? mgChol(f, f.hdl) : undefined,
    hba1c: has(f.sugar) && f.sugarKind === "hba1c" ? num(f.sugar) : undefined, fastingGlucose: has(f.sugar) && f.sugarKind === "fasting" ? mgSugar(f) : undefined,
  };
}

/* Form pieces */

function Err({ id, text }: { id: string; text?: string }) {
  return text ? <p id={id} className="hc-err" role="alert">{text}</p> : null;
}

function Num({ id, label, value, set, unit, error, hide }: { id: string; label: string; value: string; set: (v: string) => void; unit?: string; error?: string; hide?: boolean }) {
  return (
    <div className="hc-num">
      <label htmlFor={id} className={hide ? "sr-only" : undefined}>{label}</label>
      <span><input id={id} className="field" inputMode="decimal" autoComplete="off" value={value} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-e` : undefined} onChange={(e) => set(e.target.value.replace(/[^\d.,]/g, "").slice(0, 6))} />{unit ? <i>{unit}</i> : null}</span>
    </div>
  );
}

function Unit({ label, options, value, set }: { label: string; options: [string, string]; value: boolean; set: (first: boolean) => void }) {
  return (
    <div role="group" aria-label={label} className="seg hc-unit">
      <button type="button" aria-pressed={value} onClick={() => set(true)}>{options[0]}</button>
      <button type="button" aria-pressed={!value} onClick={() => set(false)}>{options[1]}</button>
    </div>
  );
}

function Pick<T extends string>({ name, legend, help, options, value, set, error }: { name: string; legend: string; help?: string; options: [T, string][]; value: string; set: (v: T) => void; error?: string }) {
  return (
    <fieldset className="hc-set">
      <legend>{legend}</legend>
      {help ? <p className="fine">{help}</p> : null}
      <div className="hc-opts">
        {options.map(([v, l]) => (
          <label key={v} className="hc-opt"><input type="radio" name={name} value={v} checked={value === v} onChange={() => set(v)} /><span>{l}</span></label>
        ))}
      </div>
      <Err id={`${name}-e`} text={error} />
    </fieldset>
  );
}

function Ticks<T extends string>({ legend, help, options, value, set }: { legend: string; help?: string; options: [T, string, string?][]; value: T[]; set: (v: T[]) => void }) {
  return (
    <fieldset className="hc-set">
      <legend>{legend}</legend>
      {help ? <p className="fine">{help}</p> : null}
      <div className="hc-ticks">
        {options.map(([v, l, d]) => (
          <label key={v} className="hc-opt"><input type="checkbox" checked={value.includes(v)} onChange={() => set(value.includes(v) ? value.filter((x) => x !== v) : [...value, v])} /><span>{l}{d ? <small>{d}</small> : null}</span></label>
        ))}
      </div>
    </fieldset>
  );
}

const YES_NO: ["yes" | "no", string][] = [["yes", "Yes"], ["no", "No"]];

const Link = ({ href, children }: { href: string; children: ReactNode }) => <a className="link" href={href} target="_blank" rel="noreferrer">{children}</a>;

export function HealthCheck({ source = "health-check" }: { source?: string }) {
  const [step, setStep] = useState(-1); // -1 intro, 0 to 4 questions, 5 result
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const n = STEPS.length;
  const top = useRef<HTMLDivElement>(null);
  const answers = useMemo(() => (step === n ? toAnswers(f) : null), [step, n, f]);
  const put = (p: Partial<Form>) => setF((old) => ({ ...old, ...p }));

  // Analytics: only how far people get (step numbers). Never answers, score or band.
  const furthest = useRef(-1);
  useEffect(() => {
    if (step <= furthest.current) return;
    furthest.current = step;
    if (step === 0) track("health_check_started", { source });
    else if (step === n) track("health_check_completed", { source, questions: n });
    else if (step > 0) track("health_check_question_answered", { source, step });
  }, [step, n, source]);

  function go(to: number) {
    setErrors({});
    setStep(to);
    requestAnimationFrame(() => {
      top.current?.focus({ preventScroll: true });
      if ((top.current?.getBoundingClientRect().top ?? 0) < 0) top.current?.scrollIntoView();
    });
  }
  function next() {
    const e = check(step, f);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => top.current?.querySelector(".hc-err")?.scrollIntoView({ block: "center" }));
      return;
    }
    go(step + 1);
  }

  if (step < 0) {
    return (
      <div className="hc" ref={top} tabIndex={-1}>
        <h2 className="d3">What you&apos;ll need</h2>
        <ul className="rows">
          <li><h3 className="h3">Your height and weight</h3><p className="body">And a tape measure for your waist, if there&apos;s one nearby.</p></li>
          <li><h3 className="h3">Recent numbers, if you have them</h3><p className="body">Blood pressure, cholesterol and blood sugar. You can leave any of them out, and we&apos;ll show you what&apos;s missing.</p></li>
          <li><h3 className="h3">About four minutes</h3><p className="body">Five short steps. Nothing you enter is saved or sent to us.</p></li>
        </ul>
        <div className="hc-nav"><button type="button" className="btn" onClick={() => go(0)}>Start the check</button></div>
        <p className="fine">For adults. It&apos;s a guide, not a diagnosis, and it isn&apos;t suited to pregnancy.</p>
      </div>
    );
  }

  if (answers) return <div className="hc hc-result" ref={top} tabIndex={-1}><Result a={answers} again={() => { furthest.current = -1; setF(EMPTY); go(-1); }} edit={() => go(0)} complete={() => go(4)} /></div>;

  const noDays = f.days === "0";
  return (
    <div className="hc" ref={top} tabIndex={-1}>
      <div className="hc-prog">
        <p className="fine">Step {step + 1} of {n}</p>
        <div role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={n} aria-valuenow={step + 1}><i style={{ width: `${((step + 1) / n) * 100}%` }} /></div>
        <h2 className="d3">{STEPS[step]}</h2>
      </div>

      {step === 0 ? (
        <>
          <Pick name="sex" legend="Sex at birth" options={[["female", "Female"], ["male", "Male"]]} value={f.sex} set={(v) => put({ sex: v, pregnant: v === "male" ? false : f.pregnant })} error={errors.sex} />
          {f.sex === "female" ? <label className="hc-opt hc-one"><input type="checkbox" checked={f.pregnant} onChange={() => put({ pregnant: !f.pregnant })} /><span>I&apos;m pregnant, or gave birth in the last six months</span></label> : null}
          {f.pregnant ? (
            <p className="hc-note" role="status">This check isn&apos;t right for you just now. Weight, blood pressure and blood sugar all mean something different in and after pregnancy, so a score here could mislead you. Your midwife or doctor is the best person to ask. We&apos;d love to see you back here later.</p>
          ) : (
            <>
              <div className="hc-set"><Num id="hc-age" label="Age" value={f.age} set={(v) => put({ age: v })} unit="years" error={errors.age} /><Err id="hc-age-e" text={errors.age} /></div>
              <div className="hc-set">
                <div className="hc-line">
                  {f.metricHeight ? <Num id="hc-cm" label="Height" value={f.cm} set={(v) => put({ cm: v })} unit="cm" error={errors.height} /> : <><Num id="hc-ft" label="Height" value={f.ft} set={(v) => put({ ft: v })} unit="ft" error={errors.height} /><Num id="hc-in" label="Height, inches" hide value={f.inch} set={(v) => put({ inch: v })} unit="in" /></>}
                  <Unit label="Height unit" options={["cm", "ft"]} value={f.metricHeight} set={(v) => put({ metricHeight: v })} />
                </div>
                <Err id="hc-cm-e" text={errors.height} />
              </div>
              <div className="hc-set">
                <div className="hc-line"><Num id="hc-kg" label="Weight" value={f.weight} set={(v) => put({ weight: v })} unit={f.metricWeight ? "kg" : "lb"} error={errors.weight} /><Unit label="Weight unit" options={["kg", "lb"]} value={f.metricWeight} set={(v) => put({ metricWeight: v })} /></div>
                <Err id="hc-kg-e" text={errors.weight} />
              </div>
              <div className="hc-set">
                <div className="hc-line"><Num id="hc-waist" label="Waist (optional)" value={f.waist} set={(v) => put({ waist: v })} unit={f.waistIn ? "in" : "cm"} error={errors.waist} /><Unit label="Waist unit" options={["cm", "in"]} value={!f.waistIn} set={(v) => put({ waistIn: !v })} /></div>
                <p className="fine">Measure at your belly button, breathing out. It tells us more about blood sugar than weight does.</p>
                <Err id="hc-waist-e" text={errors.waist} />
              </div>
            </>
          )}
        </>
      ) : null}

      {step === 1 ? (
        <>
          <div className="hc-set">
            <p className="hc-q">In a normal week, how much do you move enough to breathe harder?</p>
            <p className="fine">Brisk walking, dancing, sport and the gym all count.</p>
            <div className="hc-line">
              <div className="hc-num"><label htmlFor="hc-days">Days a week</label><select id="hc-days" className="field" value={f.days} onChange={(e) => put({ days: e.target.value })}><option value="" disabled>Choose</option>{[0, 1, 2, 3, 4, 5, 6, 7].map((d) => <option key={d}>{d}</option>)}</select></div>
              {noDays ? null : <Num id="hc-min" label="Minutes on those days" value={f.minutes} set={(v) => put({ minutes: v })} unit="min" error={errors.minutes} />}
            </div>
            <Err id="hc-min-e" text={errors.days ?? errors.minutes} />
          </div>
          <Pick name="daily" legend="Are you on your feet or active for 30 minutes on most days?" help="Include walking, housework and work." options={YES_NO} value={f.activeDaily} set={(v) => put({ activeDaily: v })} error={errors.activeDaily} />
          <div className="hc-set">
            <div className="hc-num"><label htmlFor="hc-sleep">How much do you usually sleep at night?</label><select id="hc-sleep" className="field" value={f.sleep} onChange={(e) => put({ sleep: e.target.value })}><option value="" disabled>Choose</option><option value="3.5">Under 4 hours</option>{[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5].map((h) => <option key={h} value={h}>{h} hours</option>)}<option value="10">10 hours or more</option></select></div>
            <Err id="hc-sleep-e" text={errors.sleep} />
          </div>
          <Pick name="smoking" legend="Smoking and vaping" options={SMOKING} value={f.smoking} set={(v) => put({ smoking: v })} error={errors.smoking} />
          <Pick name="home" legend="Does anyone smoke inside your home?" options={YES_NO} value={f.smokerAtHome} set={(v) => put({ smokerAtHome: v })} error={errors.smokerAtHome} />
        </>
      ) : null}

      {step === 2 ? <Ticks legend="Which of these are true in a normal week?" help="Be honest. Leaving one empty is as useful as ticking it." options={FOOD} value={f.food} set={(food) => put({ food })} /> : null}

      {step === 3 ? (
        <>
          <Ticks legend="Has a doctor ever told you that you have any of these?" help="Leave them all empty if not." options={CONDITIONS} value={f.conditions} set={(conditions) => put({ conditions })} />
          <Ticks legend="Do you take medicine for either of these?" options={[["bp", "Blood pressure"], ["cholesterol", "Cholesterol"]]} value={f.medicines} set={(medicines) => put({ medicines })} />
          <Pick name="family" legend="Has anyone in your family had diabetes?" options={[["none", "No, or I don't know"], ["second", "A grandparent, aunt, uncle or cousin"], ["first", "A parent, brother, sister or child"]]} value={f.family} set={(v) => put({ family: v })} error={errors.family} />
        </>
      ) : null}

      {step === 4 ? (
        <>
          <p className="body">Add any you know from the last year or so. Leave the rest empty: a guess would make your score worse, not better.</p>
          <div className="hc-set">
            <p className="hc-q">Blood pressure</p>
            <div className="hc-line"><Num id="hc-sys" label="Top number" value={f.sys} set={(v) => put({ sys: v })} error={errors.sys} /><Num id="hc-dia" label="Bottom number" value={f.dia} set={(v) => put({ dia: v })} unit="mmHg" /></div>
            <Err id="hc-sys-e" text={errors.sys} />
          </div>
          <div className="hc-set">
            <p className="hc-q">Cholesterol</p>
            <div className="hc-line"><Num id="hc-tc" label="Total" value={f.total} set={(v) => put({ total: v })} error={errors.total} /><Num id="hc-hdl" label="HDL" value={f.hdl} set={(v) => put({ hdl: v })} /><Unit label="Cholesterol unit" options={["mg/dL", "mmol/L"]} value={!f.cholMmol} set={(v) => put({ cholMmol: !v })} /></div>
            <Err id="hc-tc-e" text={errors.total} />
          </div>
          <div className="hc-set">
            <p className="hc-q">Blood sugar</p>
            <Unit label="Kind of blood sugar reading" options={["HbA1c", "Fasting"]} value={f.sugarKind === "hba1c"} set={(v) => put({ sugarKind: v ? "hba1c" : "fasting", sugar: "" })} />
            <div className="hc-line"><Num id="hc-sugar" label={f.sugarKind === "hba1c" ? "HbA1c" : "Fasting blood sugar"} value={f.sugar} set={(v) => put({ sugar: v })} unit={f.sugarKind === "hba1c" ? "%" : undefined} error={errors.sugar} />{f.sugarKind === "fasting" ? <Unit label="Blood sugar unit" options={["mg/dL", "mmol/L"]} value={!f.sugarMmol} set={(v) => put({ sugarMmol: !v })} /> : null}</div>
            {f.conditions.includes("diabetes") && f.sugarKind === "fasting" ? <p className="fine">With diabetes, the score uses HbA1c. A fasting reading can&apos;t be scored.</p> : null}
            <Err id="hc-sugar-e" text={errors.sugar} />
          </div>
        </>
      ) : null}

      <div className="hc-nav">
        <button type="button" className="btn btn-line" onClick={() => go(step - 1)}>Back</button>
        {f.pregnant ? null : <button type="button" className="btn" onClick={next}>{step === n - 1 ? "See my score" : "Next"}</button>}
      </div>
    </div>
  );
}

const BAND = {
  high: ["In good shape", "The parts we could score are mostly where the research says they should be. Keep going, and get the rest measured so you have something to compare against."],
  moderate: ["Room to gain", "Some of this is working for you and some of it isn't yet. This is where most people land, and small changes move it."],
  low: ["Time to act", "Several parts are adding strain at once. That isn't a diagnosis, but it's a good reason to see a doctor soon and to start with the biggest change below."],
} as const;

function Result({ a, again, edit, complete }: { a: Answers; again: () => void; edit: () => void; complete: () => void }) {
  const s = healthScore(a);
  const sugar = diabetesRisk(a);
  const kidney = kidneyRisk(a);
  const best = levers(s).slice(0, 3);
  const missing = s.factors.filter((x) => x.points === null);
  const [title, text] = BAND[s.band];
  const has = (c: Condition) => a.conditions.includes(c);
  const known = has("heart") || has("heartFailure") || has("kidney") || has("diabetes");
  const sugarHigh = !has("diabetes") && ((a.hba1c ?? 0) >= 6.5 || (a.fastingGlucose ?? 0) >= 126);
  const thin = bmiOf(a) < 18.5;
  const women = a.sex === "female";

  const ask: string[] = [];
  if (sugarHigh) ask.push("Repeat your blood sugar test. The number you entered is in the diabetes range, and it takes a second test to be sure.");
  if (a.systolic !== undefined && !urgentPressure(a) && (a.systolic >= 140 || (a.diastolic ?? 0) >= 90)) ask.push("Have your blood pressure checked again on another day. One high reading isn't enough to go on, but two or three are.");
  if (sugar && !sugarHigh && a.hba1c === undefined && a.fastingGlucose === undefined && (sugar.level === "raised" || sugar.level === "high")) ask.push("Ask for an HbA1c test. Your answers put you in a group where it's worth knowing.");
  if (kidney?.test) ask.push("Ask for a kidney check: creatinine (eGFR) and a urine albumin test.");
  if (thin) ask.push("Your weight is low for your height. If that's new or you haven't been trying, mention it to a doctor.");
  for (const m of missing) {
    if (m.key === "pressure") ask.push("Get your blood pressure checked. High blood pressure rarely gives any sign.");
    if (m.key === "cholesterol") ask.push("Get your total and HDL cholesterol measured.");
    if (m.key === "sugar" && (has("diabetes") || !ask.some((x) => x.includes("HbA1c")))) ask.push(has("diabetes") ? "Get an up-to-date HbA1c, so your score can include it." : "Get your HbA1c measured at your next check.");
  }

  return (
    <>
      {urgentPressure(a) ? (
        <div className="hc-urgent" role="alert">
          <p><strong>Please don&apos;t wait on this one.</strong> A blood pressure of {a.systolic}/{a.diastolic} is very high. Sit quietly for five minutes and measure it again. If it&apos;s still 180/120 or above, get medical help today.</p>
          <p>If you have chest pain, trouble breathing, a severe headache, weakness, or trouble seeing or speaking, call your local emergency number now.</p>
        </div>
      ) : null}

      <div className="hc-top">
        <div className="hc-dial" role="img" aria-label={`Score ${s.score} out of 100`}>
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53" /><circle cx="60" cy="60" r="53" strokeDasharray={`${(s.score / 100) * 333} 333`} transform="rotate(-90 60 60)" /></svg>
          <p>{s.score}<small>out of 100</small></p>
        </div>
        <div>
          <p className="fine">Your Healthy Years Score{missing.length ? ", so far" : ""}</p>
          <h2 className="d2">{title}</h2>
          <p className="body">{text}</p>
        </div>
      </div>

      {missing.length ? (
        <div className="hc-note">
          <p><strong>This is built on {s.measured} of 8 parts.</strong> With the {missing.length === 1 ? "one" : missing.length === 2 ? "two" : "three"} you haven&apos;t measured, your full score could land anywhere from {s.range[0]} to {s.range[1]}. Those are also the parts you can&apos;t feel.</p>
          <button type="button" className="link hc-text" onClick={complete}>Add my numbers</button>
        </div>
      ) : null}
      {known ? <p className="hc-note">You told us about a condition that already needs care. Keep to the plan your doctor has given you, and use this score as something to talk through together.</p> : null}

      <section aria-labelledby="hc-parts">
        <h3 id="hc-parts" className="d3">What&apos;s behind your score</h3>
        <p className="fine">Each part is worth up to 100. Your score is their average.</p>
        <ul className="hc-parts">
          {s.factors.map((x) => (
            <li key={x.key} className={x.points === null ? "off" : x.points < 50 ? "low" : x.points < 80 ? "fair" : undefined}>
              <span>{FACTOR[x.key].name}<small>{x.points === null ? FACTOR[x.key].missing : x.reading}</small></span>
              <b aria-hidden="true"><i style={{ width: `${x.points ?? 0}%` }} /></b>
              <span className="hc-pts">{x.points ?? "Not measured"}</span>
              <small className="hc-aim">Full marks: {FACTOR[x.key].aim}</small>
            </li>
          ))}
        </ul>
      </section>

      {best.length ? (
        <section aria-labelledby="hc-move">
          <h3 id="hc-move" className="d3">What would move it most</h3>
          <ul className="hc-moves">
            {best.map((l) => <li key={l.key}><span>{FACTOR[l.key].lever}</span><strong>{s.score} to {l.to}</strong></li>)}
          </ul>
          <p className="fine">Each one on its own, with everything else staying the same.</p>
        </section>
      ) : null}

      <section aria-labelledby="hc-look">
        <h3 id="hc-look" className="d3">Two quiet risks</h3>
        <div className="hc-two">
          <div>
            <h4 className="h3">Blood sugar</h4>
            {sugar ? (
              <>
                <p className="hc-big">{sugar.points}{sugar.waistMissing ? "+" : ""} <small>of {sugar.max} points</small></p>
                <p className="body">In the study behind this score, {sugar.inTen} people with {sugar.waistMissing ? "a score like this" : "this score"} developed type 2 diabetes within ten years.{sugar.waistMissing ? " Adding your waist could raise it by up to 4 points." : ""}</p>
              </>
            ) : <p className="body">You already have diabetes, so this score doesn&apos;t apply. Your HbA1c is the number to follow.</p>}
          </div>
          <div>
            <h4 className="h3">Kidneys</h4>
            {kidney ? (
              <>
                <p className="hc-big">{kidney.points} <small>{kidney.points === 1 ? "point" : "points"}, tested from 4</small></p>
                <p className="body">{kidney.test ? "That's enough to make a kidney check worth asking for. Most people who reach 4 turn out not to have kidney disease, and it's simple to find out." : "Below the level where the research suggests testing. It rises with age, blood pressure and diabetes, so it's worth looking again each year."}</p>
              </>
            ) : <p className="body">You already have a kidney condition, so this score doesn&apos;t apply. Keep up your regular checks.</p>}
          </div>
        </div>
      </section>

      {ask.length ? (
        <section aria-labelledby="hc-ask">
          <h3 id="hc-ask" className="d3">What to check next</h3>
          <ul className="hc-ask">{ask.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      ) : null}

      <section aria-labelledby="hc-why" className="hc-why">
        <h3 id="hc-why" className="d3">Why this score matters</h3>
        <p className="body">Researchers scored 135,199 adults in the UK in this way and followed them over time. At age 50, {women ? "women" : "men"} who scored 80 or more could expect about {women ? "34" : "28"} more years free of heart disease, diabetes, cancer and dementia. For those under 50 points, it was about {women ? "24" : "22"}.</p>
        <p className="fine">That&apos;s an average across a large group, not a prediction for you, and it can&apos;t prove the score alone made the difference. <Link href="https://doi.org/10.1001/jamainternmed.2023.0015">Read the study</Link></p>
      </section>

      <div className="hc-nav hc-noprint">
        <a href="#join" className="btn">Request your place</a>
        <button type="button" className="btn btn-line" onClick={() => window.print()}>Print or save for my doctor</button>
      </div>
      <p className="body hc-noprint">Aurea measures what this check can&apos;t see, has every result reviewed by our clinical team, and stays with you while you act on it.</p>
      <p className="hc-noprint hc-foot"><button type="button" className="link hc-text" onClick={edit}>Change my answers</button><button type="button" className="link hc-text" onClick={again}>Start again</button></p>
      <p className="fine">General information, not medical advice or a diagnosis. If you have symptoms or a worry, please see a doctor. Your answers and score haven&apos;t been saved or sent to us.</p>
    </>
  );
}
