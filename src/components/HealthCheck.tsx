"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { utm } from "@/lib/canvas";
import { toPhone } from "@/lib/phone";
import { AREAS, QUESTIONS, result, scoreIf, visible, type Answers, type Area, type Question, type Result } from "@/lib/yearsTest";
import { Photo } from "./Photo";

/*
 * Healthy Years Check. Questions and scoring live in lib/yearsTest.ts.
 * It is a guide, never a diagnosis. Answers stay in this component: they are never saved, sent or tracked.
 * The result opens once the visitor joins the waitlist with an email and phone number. The score is only
 * sent along when they tick the box for it.
 */

type Stage = "intro" | "test" | "gate" | "result";

export function HealthCheck({ source = "health-check" }: { source?: string }) {
  const [stage, setStage] = useState<Stage>("intro");
  const [at, setAt] = useState(0);
  const [a, setA] = useState<Answers>({});
  const [joined, setJoined] = useState<"" | "confirm" | "on" | "failed">("");
  const top = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const list = visible(a);
  const q = list[Math.min(at, list.length - 1)];
  // The drinks follow-up is counted until it's ruled out, so the total never grows.
  const total = a.drinks ? list.length : QUESTIONS.length;
  const r = useMemo(() => (stage === "gate" || stage === "result" ? result(a) : null), [stage, a]);

  // Analytics: only how far people get (question position). Never answers, score, band or age.
  const furthest = useRef(-1);
  useEffect(() => {
    if (stage !== "test" || at <= furthest.current) return;
    furthest.current = at;
    if (at === 0) track("health_check_started", { source });
    else track("health_check_question_answered", { source, step: at });
  }, [stage, at, source]);
  useEffect(() => () => clearTimeout(timer.current), []);

  function show(next: Stage, position = at) {
    clearTimeout(timer.current);
    timer.current = undefined;
    setStage(next);
    setAt(position);
    requestAnimationFrame(() => {
      const el = top.current;
      (el?.querySelector<HTMLElement>("[data-focus]") ?? el)?.focus({ preventScroll: true });
      if (el && (el.getBoundingClientRect().top < 0 || next === "result")) el.scrollIntoView({ behavior: "instant" });
    });
  }
  function advance(answers: Answers) {
    const n = visible(answers).length;
    if (at + 1 < n) show("test", at + 1);
    else if (joined) show("result");
    else {
      track("health_check_completed", { source, questions: n });
      show("gate");
    }
  }
  function choose(id: string) {
    if (timer.current) return;
    const next = { ...a, [q.id]: id };
    setA(next);
    // A short pause, so people see what they picked before the next question.
    timer.current = setTimeout(() => advance(next), 260);
  }
  const back = () => (at === 0 ? show("intro", 0) : show("test", at - 1));

  if (stage === "intro") {
    return (
      <div className="hc" ref={top} tabIndex={-1}>
        <Side photo="teal-smile" />
        <div className="hc-main hc-intro">
          <h2 className="d2">How old is your body, really?</h2>
          <p className="body">Stairs, traffic, late nights, bad days. Answer a few questions about ordinary life, and we&apos;ll read the pattern behind them.</p>
          <p className="body">You&apos;ll get your <strong>body age</strong> and your <strong>Healthy Years Score</strong>.</p>
          <div className="hc-nav"><button type="button" className="btn" onClick={() => show("test", 0)}>Start</button></div>
          <p className="fine">About five minutes. To see your result, you&apos;ll need to leave your email and phone number, which also puts you on our waitlist. For adults, and not suited to pregnancy.</p>
        </div>
      </div>
    );
  }

  if (stage === "test") {
    return (
      <div className="hc" ref={top} tabIndex={-1}>
        <Side photo={q.photo} />
        <div className="hc-main">
          <div className="hc-prog">
            <div role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={at + 1}><i style={{ width: `${((at + 1) / total) * 100}%` }} /></div>
            <button type="button" className="hc-back" onClick={back}>Back</button>
            <span className="fine">{at + 1} of {total}</span>
          </div>
          <div className="hc-qn" key={q.id}>
            <h2 className="d2" id="hc-ask" tabIndex={-1} data-focus>{q.ask}</h2>
            {q.help ? <p className="body">{q.help}</p> : null}
            {q.kind === "age" ? <Age value={(a.age as string) ?? ""} set={(age) => setA({ ...a, age })} next={() => advance(a)} /> : null}
            {q.kind === "balance" ? <Timer /> : null}
            {q.kind === "scale" ? <Scale q={q} value={a[q.id] as string} choose={choose} /> : null}
            {q.kind === "pick" || q.kind === "balance" ? (
              <div className="hc-picks" role="group" aria-labelledby="hc-ask">
                {q.options.map((o) => <button key={o.id} type="button" className={o.id === "skip" ? "hc-skip" : undefined} aria-pressed={a[q.id] === o.id} onClick={() => choose(o.id)}>{o.label}</button>)}
              </div>
            ) : null}
            {q.kind === "many" ? <Many q={q} value={(a[q.id] as string[]) ?? []} set={(v) => setA({ ...a, [q.id]: v })} next={() => advance(a)} /> : null}
          </div>
        </div>
      </div>
    );
  }

  if (stage === "gate" && r) {
    return (
      <div className="hc" ref={top} tabIndex={-1}>
        <Side photo="group-hug" />
        <Gate source={source} r={r} back={() => show("test", list.length - 1)} open={(how) => { setJoined(how); show("result"); }} />
      </div>
    );
  }

  return r ? (
    <div className="hc hc-result" ref={top} tabIndex={-1}>
      <Outcome r={r} a={a} joined={joined} again={() => { setA({}); show("intro", 0); }} />
    </div>
  ) : null;
}

/** Where the people are in the wide photos, so a tall crop keeps their faces. */
const FACES: Record<string, string> = { "morning-light": "18% 50%", "teal-smile": "62% 50%", "friends-beach": "8% 50%", cooking: "35% 50%", swimmers: "46% 50%", "older-couple": "56% 50%", consultation: "33% 50%" };

function Side({ photo }: { photo: string }) {
  return <div className="hc-side" aria-hidden="true"><Photo name={photo} alt="" position={FACES[photo]} sizes="(min-width: 900px) 460px, 1px" /></div>;
}

function Age({ value, set, next }: { value: string; set: (v: string) => void; next: () => void }) {
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    const n = Number(value);
    if (n >= 18 && n <= 100) next();
    else setError(value && n < 18 ? "This one is for adults, 18 and over." : "Please check your age.");
  }
  return (
    <form className="hc-age" onSubmit={submit} noValidate>
      <label htmlFor="hc-age" className="sr-only">Your age in years</label>
      <input id="hc-age" className="field" inputMode="numeric" autoComplete="off" value={value} aria-invalid={Boolean(error)} aria-describedby={error ? "hc-age-e" : undefined} onChange={(e) => { setError(""); set(e.target.value.replace(/\D/g, "").slice(0, 3)); }} />
      <button type="submit" className="btn">Next</button>
      {error ? <p id="hc-age-e" className="hc-err" role="alert">{error}</p> : null}
    </form>
  );
}

function Scale({ q, value, choose }: { q: Question; value?: string; choose: (id: string) => void }) {
  return (
    <div className="hc-scale" role="group" aria-labelledby="hc-ask">
      <div>{q.options.map((o) => <button key={o.id} type="button" aria-label={o.label} aria-pressed={value === o.id} onClick={() => choose(o.id)} />)}</div>
      <p aria-hidden="true"><span>{q.options[0].label}</span><span>{q.options[q.options.length - 1].label}</span></p>
    </div>
  );
}

function Many({ q, value, set, next }: { q: Question; value: string[]; set: (v: string[]) => void; next: () => void }) {
  function toggle(id: string) {
    if (value.includes(id)) set(value.filter((x) => x !== id));
    else set(id === "none" ? ["none"] : [...value.filter((x) => x !== "none"), id]);
  }
  return (
    <>
      <div className="hc-picks" role="group" aria-labelledby="hc-ask">
        {q.options.map((o) => <button key={o.id} type="button" aria-pressed={value.includes(o.id)} onClick={() => toggle(o.id)}>{o.label}</button>)}
      </div>
      <div className="hc-nav"><button type="button" className="btn" disabled={!value.length} onClick={next}>Next</button></div>
    </>
  );
}

function Timer() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!left) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return (
    <div className="hc-timer">
      <button type="button" className="btn btn-line" disabled={Boolean(left)} onClick={() => setLeft(10)}>{left === null ? "Start ten seconds" : left ? `${left}` : "Time’s up. Go again?"}</button>
      <span className="sr-only" role="status">{left === 0 ? "Ten seconds are up" : left === 10 ? "Ten seconds started" : ""}</span>
    </div>
  );
}

function Gate({ source, r, back, open }: { source: string; r: Result; back: () => void; open: (how: "confirm" | "on" | "failed") => void }) {
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = toPhone(String(data.get("phone") ?? ""));
    const found: typeof errors = {};
    if (!name) found.name = "What should we call you?";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) found.email = "Please check your email address.";
    if (!phone) found.phone = "Please check your number. Outside Nigeria, start with your country code, like +44.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();

    setBusy(true);
    const details: Record<string, string> = { name, phone };
    if (data.get("share")) {
      details.score = String(r.score);
      details.band = r.band;
    }
    try {
      const res = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, company: data.get("company"), source: "health-check", details, ...utm() }) });
      const body = await res.json().catch(() => ({}));
      if (res.status === 400) return setErrors({ form: body.error || "Please check your details." });
      if (!res.ok) throw new Error(`Waitlist responded ${res.status}`);
      track("lead_form_submitted", { source });
      open(body.confirm ? "confirm" : "on");
    } catch {
      // Our side failed, not theirs: they still get the result, and are told their place wasn't saved.
      open("failed");
    } finally {
      setBusy(false);
    }
  }

  const field = (name: "name" | "email" | "phone", label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="hc-field">
      <label htmlFor={`hc-${name}`}>{label}</label>
      <input id={`hc-${name}`} name={name} className="field" aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `hc-${name}-e` : undefined} {...props} />
      {errors[name] ? <p id={`hc-${name}-e`} className="hc-err" role="alert">{errors[name]}</p> : null}
    </div>
  );

  return (
    <div className="hc-main hc-intro">
      <h2 className="d2" tabIndex={-1} data-focus>Your result is ready.</h2>
      <p className="body">Tell us where to reach you, and it opens straight away. You&apos;ll also join the Aurea waitlist, which is free.</p>
      <form className="hc-gate" onSubmit={submit} noValidate>
        {field("name", "First name", { autoComplete: "given-name", maxLength: 80 })}
        {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", maxLength: 254 })}
        {field("phone", "Phone number", { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 24, placeholder: "0803 123 4567" })}
        <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
        <label className="hc-tick"><input type="checkbox" name="share" /><span>Send Aurea my score too, so the team can talk it through with me. Optional.</span></label>
        {errors.form ? <p className="hc-err" role="alert">{errors.form}</p> : null}
        <div className="hc-nav">
          <button type="submit" className="btn" disabled={busy}>{busy ? "Opening…" : "Join and see my result"}</button>
          <button type="button" className="btn btn-line" onClick={back}>Back</button>
        </div>
        <p className="fine">By joining, you agree that Aurea can email, call or message you about your place and our membership. You can stop at any time. Your answers stay on this page and aren&apos;t sent to us. <a className="link" href="/privacy" target="_blank">Privacy Notice</a></p>
      </form>
    </div>
  );
}

/** What each area sounds like when it helps, when it doesn't, and one place to start. */
const SAYS: Record<Area, { good: string; low: string; start: string }> = {
  movement: { good: "Stairs, pace and balance all say your body gets used.", low: "Stairs, pace and balance say your body is asked to do very little.", start: "Take one fast walk a day, long enough to lose your breath" },
  sleep: { good: "Your nights are steady, and your mornings show it.", low: "Your nights and mornings don't add up to real rest.", start: "Pick one wake-up time and keep it for two weeks, weekends too" },
  food: { good: "What you reach for without thinking is mostly good for you.", low: "What you reach for without thinking is mostly sugar and starch.", start: "Fill half of one plate a day with vegetables, and make water your first drink" },
  calm: { good: "Bad days happen to you, and then they end.", low: "Bad days stay with you long after they're over.", start: "Write down tomorrow's worry before bed, then close the book" },
  people: { good: "You have people to call and reasons to get up. Both matter more than most think.", low: "You may be carrying more on your own than you need to.", start: "Make one standing plan a week with someone who makes you laugh" },
  waist: { good: "Your shape has held steady, which is a quiet good sign.", low: "Your waist has been growing, and that's where weight matters most.", start: "Watch your waist, not the scale. Check it with the string once a month" },
  habits: { good: "Smoke and drink aren't taking years from you.", low: "Nothing else you told us weighs as much as this.", start: "Ask a doctor or pharmacist for help to stop smoking. It works better than willpower alone" },
  history: { good: "Nothing in your history is pulling you back.", low: "You already have something that needs looking after.", start: "Keep every follow-up for the condition you know about" },
  feel: { good: "You feel well, and that tends to be worth listening to.", low: "You don't feel as well as you'd like. That's worth taking seriously.", start: "Tell a doctor what \"not quite right\" feels like, even if it sounds small" },
};

function headline(r: Result) {
  const d = r.bodyAge - r.age;
  if (d <= -2) return ["Younger than your birthday says.", `The pattern in your answers looks more like someone ${-d} years younger. Keep doing what you're doing, and find out if the inside agrees.`];
  if (d < 2) return ["Right around your real age.", "You're holding steady. A few small shifts would start to turn the clock in your favour."];
  if (d < 6) return ["A little ahead of your birthday.", `The pattern in your answers looks more like someone ${d} years older. Some of what's behind it can move.`];
  return ["Your body is working hard.", "Several things are adding up at once. This isn't a diagnosis, but it's a good reason to see a doctor soon and start with one change below."];
}

function Outcome({ r, a, joined, again }: { r: Result; a: Answers; joined: string; again: () => void }) {
  const [title, text] = headline(r);
  const good = r.areas.filter((x) => x.level >= 75).sort((x, y) => x.years - y.years).slice(0, 2);
  const low = r.areas.filter((x) => x.years > 0.3).sort((x, y) => y.years - x.years);
  const habit = ["some", "daily"].includes(a.smoke as string) ? SAYS.habits.start : a.smoke === "recent" ? "Stay stopped. The longer you leave smoking behind, the more you get back" : a.drinks !== "0" ? "Keep a few more nights a week free of alcohol, and stop at two on the others" : "";
  const moves = r.areas.filter((x) => x.level < 80 && x.key !== "history" && x.key !== "feel" && (x.key !== "habits" || habit)).sort((x, y) => scoreIf(r, y.key) - scoreIf(r, x.key)).slice(0, 3);
  const level = (k: Area) => r.areas.find((x) => x.key === k)!.level;
  const told = (a.told as string[]) ?? [];
  const known = told.some((t) => !["none", "unseen"].includes(t));

  const ask: string[] = [];
  if (a.clothes === "loose") ask.push("See a doctor soon about your clothes getting looser. Losing weight without trying should always be looked at.");
  if (level("calm") < 30 && level("people") < 40) ask.push("If most days feel heavy, please tell someone you trust, or a doctor. You don't have to wait until it's worse.");
  if (known) ask.push("Keep to the plan your doctor has given you. Take this along as something to talk through.");
  if (a.balance === "c") ask.push("Mention your balance to a doctor, especially if you've had a fall.");
  if (a.blood !== "year") ask.push(a.blood === "never" ? "Have your blood tested. You've never had it done while well, so there's nothing yet to compare against." : "Have your blood tested again. It's been a while, and most early changes can't be felt.");
  if (told.includes("unseen")) ask.push("Book a check-up, even though nothing is wrong. That's the best time for one.");
  if (!told.includes("bp")) ask.push("Have your blood pressure measured this month. Many pharmacies do it in minutes.");

  return (
    <>
      <div className="hc-hero">
        <div>
          <p className="fine">Your body age</p>
          <p className="hc-num">{r.bodyAge}</p>
          <p className="fine">Likely between {r.range[0]} and {r.range[1]}. You&apos;re {r.age}.</p>
        </div>
        <div className="hc-say">
          <h2 className="d2" tabIndex={-1} data-focus>{title}</h2>
          <p className="body">{text}</p>
        </div>
        <div className="hc-dial" role="img" aria-label={`Healthy Years Score, ${r.score} out of 100`}>
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53" /><circle cx="60" cy="60" r="53" strokeDasharray={`${(r.score / 100) * 333} 333`} transform="rotate(-90 60 60)" /></svg>
          <p>{r.score}<small>Healthy Years Score</small></p>
        </div>
      </div>

      {joined === "confirm" ? <p className="hc-note hc-noprint" role="status">You&apos;re almost on the waitlist. Open the email we&apos;ve just sent you and tap the button to keep your place.</p> : null}
      {joined === "failed" ? <p className="hc-note hc-noprint" role="alert"><span>Here&apos;s your result, but we couldn&apos;t save your place on the waitlist. <a className="link" href="#join">Please join again below.</a></span></p> : null}

      <div className="hc-cols">
        <section aria-labelledby="hc-read">
          <h3 id="hc-read" className="d3">What we noticed</h3>
          <ul className="hc-lines">
            {good.map((x) => <li key={x.key}><strong>{AREAS[x.key].name}</strong>{SAYS[x.key].good}</li>)}
            {low.slice(0, 2).map((x) => <li key={x.key} className="is-low"><strong>{AREAS[x.key].name}</strong>{SAYS[x.key].low}</li>)}
          </ul>
        </section>
        <section aria-labelledby="hc-parts">
          <h3 id="hc-parts" className="d3">Your pattern</h3>
          <ul className="hc-parts">
            {r.areas.map((x) => (
              <li key={x.key} className={x.level < 40 ? "low" : x.level < 70 ? "fair" : undefined}>
                <span>{AREAS[x.key].name}</span><b aria-hidden="true"><i style={{ width: `${Math.max(4, x.level)}%` }} /></b><span className="sr-only">{x.level} out of 100</span>
              </li>
            ))}
          </ul>
        </section>
        {moves.length ? (
          <section aria-labelledby="hc-move">
            <h3 id="hc-move" className="d3">Where to start</h3>
            <ul className="hc-lines">
              {moves.map((x) => { const to = scoreIf(r, x.key); return <li key={x.key}>{x.key === "habits" ? habit : SAYS[x.key].start}.{to > r.score ? <em>Score {r.score} to {to}</em> : null}</li>; })}
            </ul>
          </section>
        ) : null}
        <section aria-labelledby="hc-next">
          <h3 id="hc-next" className="d3">Worth checking properly</h3>
          <ul className="hc-lines">{ask.slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>

      <Method r={r} />

      <div className="hc-nav hc-noprint">
        <a href="/membership" className="btn">See what Aurea can measure</a>
        <button type="button" className="btn btn-line" onClick={() => window.print()}>Print or save</button>
        <button type="button" className="btn btn-line" onClick={again}>Take it again</button>
      </div>
      <p className="fine">A guide, not a diagnosis. A good result is never a reason to skip a check or ignore a symptom.</p>
    </>
  );
}

const years = (n: number) => { const v = Math.abs(n).toFixed(1); return v === "0.0" ? "0" : `${n > 0 ? "+" : "−"}${v}`; };

/** How the score and body age are worked out, using the visitor's own numbers. Only ever shown with a result. */
function Method({ r }: { r: Result }) {
  const sum = r.areas.reduce((s, x) => s + x.years, 0);
  const trimmed = Math.round(r.age + sum) !== r.bodyAge;
  const weights = r.areas.map((x) => ({ key: x.key, w: AREAS[x.key].worst - AREAS[x.key].best }));
  const all = weights.reduce((s, x) => s + x.w, 0);
  return (
    <section className="hc-method hc-noprint" aria-labelledby="hc-how">
      <h3 id="hc-how" className="d2">How we measure it</h3>
      <div className="faq">
        <details>
          <summary>We read patterns, not answers</summary>
          <div><p>No single answer decides anything. The third floor, where you walk among friends, and the last time you lost your breath all say something about how your body moves. Put together, they say more than &ldquo;do you exercise?&rdquo; ever could.</p></div>
        </details>
        <details>
          <summary>Some things count more than others</summary>
          <div>
            <p>The more years something tends to add or take away, the more it counts towards your score.</p>
            <ul className="hc-parts">{[...weights].sort((x, y) => y.w - x.w).map((x) => <li key={x.key}><span>{AREAS[x.key].name}</span><b aria-hidden="true"><i style={{ width: `${(x.w / weights[6].w) * 100}%` }} /></b><span className="hc-pts">{Math.round((x.w / all) * 100)}%</span></li>)}</ul>
            {r.held ? <p>One heavy weight can hold the whole score down, however good the rest is. It&apos;s holding yours at {r.score}.</p> : null}
          </div>
        </details>
        <details>
          <summary>Your answers check each other</summary>
          <div><p>We ask about the same thing from different sides, sometimes the other way round. When the answers agree, we&apos;re surer and the range is narrow. When they don&apos;t, we widen it.</p><p>{r.agreement === "close" ? "Yours told the same story almost every time." : r.agreement === "mixed" ? "Yours mostly agreed, with a few surprises." : "Yours pulled in different directions, so your range is wider."}</p></div>
        </details>
        <details>
          <summary>How {r.age} became {r.bodyAge}</summary>
          <div>
            <p>We start with your real age. Each part of your life then adds a little time, or takes some off.</p>
            <ul className="hc-sum">
              <li><span>Your real age</span><b>{r.age}</b></li>
              {r.areas.map((x) => <li key={x.key}><span>{AREAS[x.key].name}</span><b>{years(x.years)}</b></li>)}
              <li><span>Your body age</span><b>{r.bodyAge}</b></li>
            </ul>
            {trimmed ? <p>We limit how far the total can move. A few questions can&apos;t support a bigger claim than that.</p> : null}
          </div>
        </details>
        <details>
          <summary>What it can&apos;t see</summary>
          <div><p>Anything inside you. The weights draw on large, long-running health studies, mostly from Europe and the United States, but the way we combine them is our own and hasn&apos;t been tested as a medical tool. Think of it as an informed guess. Your biomarkers are how you find out.</p></div>
        </details>
      </div>
    </section>
  );
}
