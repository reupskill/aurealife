"use client";
/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
/* The Healthy Years Check: a conversation, one question at a time, then the report.
   Questions, replies and findings are in src/lib/check.ts. The answers stay in this tab (session storage) until the
   person asks for their report, which /api/report works out again and emails. Nothing here sends an answer to analytics. */

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import { utm } from "@/lib/canvas";
import { answered, BODY, CARE, chestLine, chestTight, cleanAnswers, FIRST_NIGHT, group, heard, HURT_YOURSELF, nameOf, ONLY, report, STEPS, validAge, validName, visible, type Answers, type Step } from "@/lib/check";
import { site, talkHref } from "@/lib/site";
import { BodyMap } from "./BodyMap";
import { Logo } from "./Logo";
import { Photo } from "./Photo";

type Screen = "start" | "ask" | "pause" | "stop" | "back" | "gate" | "report" | "share";
type Sent = { email: string; phone: string; token: string; ok: boolean; at: number };
type Saved = { a: Answers; at: string; screen: Screen; paused: boolean; editing: boolean; sent: Sent | null };
const EMPTY: Saved = { a: {}, at: "name", screen: "start", paused: false, editing: false, sent: null };
export const CHECK_KEY = "aurea-check";

const PART_PHOTO: Record<string, { name: string; position: string }> = {
  Hello: { name: "headscarf", position: "50% 50%" },
  "Your days": { name: "breakfast", position: "50% 50%" },
  "Your nights": { name: "morning-light", position: "24% 50%" },
  "Your people": { name: "group-hug", position: "45% 50%" },
  "Your story": { name: "away-call", position: "42% 40%" },
};

const arr = (v: string | string[] | undefined) => (Array.isArray(v) ? v : []);
const labels = (s: Step, a: Answers): string => {
  const v = a[s.id];
  if (s.kind === "text") return nameOf(a);
  if (s.kind === "number") return String(v);
  if (s.kind === "care") return CARE.feel.concat(CARE.long).filter((x) => arr(v).includes(x.id)).map((x) => x.label).join(". ");
  if (s.kind === "body" && arr(v)[0] === "none") return "All good";
  const ids = Array.isArray(v) ? v : [v];
  const names = s.options.filter((x) => ids.includes(x.id)).map((x) => x.label);
  return names.length > 3 ? `${names.slice(0, 2).join(", ")} and ${names.length - 2} more` : names.join(", ");
};

export function HealthCheck({ friend = false }: { friend?: boolean }) {
  const [s, setS] = useState<Saved>(EMPTY);
  const [ready, setReady] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const { a, screen } = s;
  const set = (p: Partial<Saved>) => setS((x) => ({ ...x, ...p }));

  // Pick up where they left off in this tab.
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        const raw = sessionStorage.getItem(CHECK_KEY);
        if (raw) setS({ ...EMPTY, ...JSON.parse(raw) });
      } catch {}
      setReady(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(CHECK_KEY, JSON.stringify(s)); } catch {}
  }, [s, ready]);
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo(0, 0);
    top.current?.querySelector<HTMLElement>("h1, h2")?.focus({ preventScroll: true });
  }, [screen, s.at]);

  const steps = visible(a);
  const i = Math.max(0, steps.findIndex((x) => x.id === s.at));
  const step = steps[i];

  function begin() {
    moved.current = true;
    track("health_check_started", { from: friend ? "shared" : "site" });
    set({ screen: "ask", at: "name" });
  }
  /** Saves an answer and moves on. */
  function answer(v: string | string[]) {
    moved.current = true;
    const next: Answers = { ...a, [step.id]: v };
    const list = visible(next);
    const here = list.findIndex((x) => x.id === step.id);
    // Only the questions everyone gets. A follow-up would give away the answer that called for it.
    const main = STEPS.filter((x) => !x.when).findIndex((x) => x.id === step.id);
    if (main >= 0 && !s.editing) track("health_check_question_answered", { question: main + 1, part: step.part });
    if (step.id === "pregnant" && v === "yes") return set({ a: next, screen: "stop" });
    if (s.editing) {
      const gap = list.find((x) => !answered(x, next));
      return set({ a: next, ...(gap ? { at: gap.id } : { screen: "back", editing: false }) });
    }
    const to = list[here + 1];
    if (!to) return set({ a: next, screen: "back" });
    set({ a: next, at: to.id, ...(to.id === FIRST_NIGHT && !s.paused ? { screen: "pause", paused: true } : {}) });
  }
  function back() {
    moved.current = true;
    if (screen === "pause") return set({ screen: "ask", at: steps[Math.max(0, i - 1)].id });
    if (screen === "stop") return set({ screen: "ask", at: "pregnant" });
    if (screen === "back") return set({ screen: "ask", at: steps[steps.length - 1].id });
    if (screen === "gate") return set({ screen: "back" });
    if (s.editing) return set({ screen: "back", editing: false });
    if (i === 0) return set({ screen: "start" });
    set({ at: steps[i - 1].id });
  }
  const go = (p: Partial<Saved>) => { moved.current = true; set(p); };

  let body: ReactNode;
  if (screen === "start") body = <Start friend={friend} onStart={begin} />;
  else if (screen === "pause") body = (
    <Cover photo="morning-light" position="20% 50%" title={`You're doing great, ${nameOf(a)}. Breathe in, and out.`} text="We're halfway. Now, tell us about your nights." breathe>
      <button type="button" className="btn" onClick={() => go({ screen: "ask", at: FIRST_NIGHT })}>I&apos;m ready</button>
      <button type="button" className="ck-plain" onClick={back}>Back</button>
    </Cover>
  );
  else if (screen === "stop") body = (
    <Cover photo="away-call" position="42% 40%" title={`Let's stop here for now, ${nameOf(a)}.`} text="This check isn't made for pregnancy or the first few months after it. Your doctor or midwife is the best person to talk to. We'd love to see you after.">
      <a href="/" className="btn">Back to aurea</a>
      <button type="button" className="ck-plain" onClick={back}>That&apos;s not right</button>
    </Cover>
  );
  else if (screen === "report" || screen === "share") {
    const clean = cleanAnswers(a);
    body = !clean || !s.sent ? <Start friend={friend} onStart={begin} /> : screen === "share"
      ? <Share sex={clean.sex === "m" ? "m" : "f"} close={() => go({ screen: "report" })} />
      : <ReportView a={clean} sent={s.sent} setSent={(sent) => set({ sent })} share={() => go({ screen: "share" })} />;
  } else {
    const photo = PART_PHOTO[screen === "ask" ? step.part : "Your story"];
    const done = screen === "ask" ? i / steps.length : screen === "back" ? 0.96 : 1;
    body = (
      <div className="ck">
        <div className="ck-side" aria-hidden="true"><Photo name={photo.name} alt="" position={photo.position} sizes="50vw" /></div>
        <div className="ck-main">
          <div className="ck-top"><a href="/" className="logo" aria-label="Aurea home"><Logo /></a><button type="button" className="ck-plain" onClick={back}>Back</button></div>
          <div className="ck-bar" role="progressbar" aria-label="How far you've got" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(done * 100)}><i style={{ width: `${Math.max(4, done * 100)}%` }} /></div>
          {screen === "ask" ? <Ask key={step.id} step={step} a={a} prev={s.editing ? undefined : steps[i - 1]} onAnswer={answer} /> : null}
          {screen === "back" ? <ReadBack a={a} change={(id) => go({ screen: "ask", at: id, editing: true })} ok={() => go({ screen: "gate" })} /> : null}
          {screen === "gate" ? <Gate a={a} sent={s.sent} onDone={(sent) => { track("health_check_completed"); go({ sent, screen: "report" }); }} /> : null}
        </div>
      </div>
    );
  }
  // data-ph-block keeps the whole conversation out of session replays, on top of the rules in instrumentation-client.ts.
  return <div ref={top} data-ph-block>{body}</div>;
}

function Cover({ photo, position, title, text, children, breathe, label }: { label?: string; photo: string; position: string; title: string; text: string; children: ReactNode; breathe?: boolean }) {
  return (
    <div className={breathe ? "ck-cover ck-breathe" : "ck-cover"}>
      <Photo name={photo} alt="" position={position} priority />
      <a href="/" className="logo logo-light" aria-label="Aurea home"><Logo /></a>
      <div className="ck-cover-in">{label ? <p className="ck-tag">{label}</p> : null}<h1 tabIndex={-1}>{title}</h1><p>{text}</p>{children}</div>
    </div>
  );
}

function Start({ friend, onStart }: { friend: boolean; onStart: () => void }) {
  return (
    <Cover
      photo={friend ? "group-hug" : "away-call"} position={friend ? "45% 60%" : "42% 40%"}
      label="The free Healthy Years Check · 3 minutes"
      title={friend ? "Someone wants more healthy years for you." : "Hi. How are you, really?"}
      text={friend ? "They've just checked theirs. Now it's your turn. Answer a few questions and get your score and body age." : "Answer a few questions, the way friends talk, and get your Healthy Years Score and body age."}
    >
      <button type="button" className="btn" onClick={onStart}>Start my free check</button>
      <p className="fine">Not suited to pregnancy.</p>
    </Cover>
  );
}

function Ask({ step, a, prev, onAnswer }: { step: Step; a: Answers; prev?: Step; onAnswer: (v: string | string[]) => void }) {
  const [val, setVal] = useState<string | string[] | undefined>(a[step.id]);
  const [err, setErr] = useState("");
  const list = arr(val);
  const photo = step.photo;

  // The first answer that mentions a tight chest gets one calm line, in place of the usual reply.
  const tight = Boolean(prev && chestTight(a) && !chestTight({ ...a, [prev.id]: undefined }));
  const reply = prev?.reply?.(a) ?? "";

  function pick(id: string) {
    setVal(id);
    window.setTimeout(() => onAnswer(id), 160);
  }
  function toggle(id: string) {
    setErr("");
    setVal(() => {
      const now = list.filter((x) => x !== "none");
      if (ONLY.has(id)) return list.includes(id) ? [] : [id];
      const rest = now.filter((x) => !ONLY.has(x));
      return rest.includes(id) ? rest.filter((x) => x !== id) : [...rest, id];
    });
  }
  function typed(e: FormEvent) {
    e.preventDefault();
    if (step.kind === "text") {
      const n = validName(String(val ?? ""));
      return n ? onAnswer(n) : setErr("Just your first name, in letters.");
    }
    const n = String(val ?? "").trim();
    if (validAge(n)) return onAnswer(n);
    setErr(Number(n) > 0 && Number(n) < 18 ? "This check is for people aged 18 and over." : "Could you check that number?");
  }

  const care = (at: 0 | 1, id: string) => {
    const next = [at === 0 ? id : list[0] ?? "", at === 1 ? id : list[1] ?? ""];
    setVal(next);
    setErr("");
  };

  return (
    <div className="ck-ask">
      {photo ? <div className="ck-photo"><Photo name={photo.name} alt="" position={photo.position} sizes="390px" /></div> : null}
      {prev ? <p className="ck-said"><span className="sr-only">You said: </span>{labels(prev, a)}</p> : null}
      {tight ? <p className="ck-tight">{chestLine(a)}</p> : reply ? <p className="ck-reply">{reply}</p> : null}
      <h2 tabIndex={-1}>{step.ask}</h2>
      {step.help ? <p className="ck-help">{step.help}</p> : null}

      {step.kind === "pick" ? (
        <div className="ck-opts" role="group" aria-label={step.ask}>
          {step.options.map((x) => <button key={x.id} type="button" aria-pressed={val === x.id} onClick={() => pick(x.id)}>{x.label}</button>)}
        </div>
      ) : null}

      {step.kind === "text" || step.kind === "number" ? (
        <form className="ck-type" onSubmit={typed}>
          <input className="field" aria-label={step.ask} value={String(val ?? "")} onChange={(e) => { setVal(e.target.value); setErr(""); }}
            {...(step.kind === "text" ? { autoComplete: "given-name", maxLength: 30 } : { inputMode: "numeric" as const, pattern: "[0-9]*", maxLength: 3 })} />
          {err ? <p role="alert" className="ck-err">{err}</p> : null}
          <button type="submit" className="btn">Next</button>
        </form>
      ) : null}

      {step.kind === "many" ? (
        <>
          <div className="ck-opts" role="group" aria-label={step.ask}>
            {step.options.map((x) => <button key={x.id} type="button" aria-pressed={list.includes(x.id)} onClick={() => toggle(x.id)}>{x.label}</button>)}
          </div>
          <button type="button" className="btn ck-next" disabled={!list.length} onClick={() => onAnswer(list)}>Next</button>
        </>
      ) : null}

      {step.kind === "body" ? (
        <>
          <BodyMap value={list} toggle={toggle} />
          <div className="ck-chips">
            {BODY.slice(10).map((x) => <button key={x.id} type="button" aria-pressed={list.includes(x.id)} onClick={() => toggle(x.id)}>{x.label}</button>)}
          </div>
          <div className="ck-two">
            {list.some((x) => x !== "none") ? <button type="button" className="btn" onClick={() => onAnswer(list.filter((x) => x !== "none"))}>Next, with {list.length} chosen</button> : null}
            <button type="button" className="btn btn-line" onClick={() => onAnswer(["none"])}>All good</button>
          </div>
        </>
      ) : null}

      {step.kind === "care" ? (
        <>
          <div className="ck-chips" role="group" aria-label={step.ask}>
            {CARE.feel.map((x) => <button key={x.id} type="button" aria-pressed={list[0] === x.id} onClick={() => care(0, x.id)}>{x.label}</button>)}
          </div>
          <p className="ck-sub">How long has it been there?</p>
          <div className="ck-chips" role="group" aria-label="How long has it been there?">
            {CARE.long.map((x) => <button key={x.id} type="button" aria-pressed={list[1] === x.id} onClick={() => care(1, x.id)}>{x.label}</button>)}
          </div>
          <button type="button" className="btn ck-next" disabled={!list[0] || !list[1]} onClick={() => onAnswer(list)}>Next</button>
        </>
      ) : null}
    </div>
  );
}

function ReadBack({ a, change, ok }: { a: Answers; change: (id: string) => void; ok: () => void }) {
  return (
    <div className="ck-ask">
      <h2 tabIndex={-1}>Thank you for being so open, {nameOf(a)}. Did we hear you right?</h2>
      <ul className="ck-lines">
        {heard(a).map((x) => <li key={x.id}><span>{x.text}</span><button type="button" onClick={() => change(x.id)} aria-label={`Change: ${x.text}`}>Change</button></li>)}
      </ul>
      <button type="button" className="btn ck-next" onClick={ok}>Yes, that&apos;s me</button>
    </div>
  );
}

type Reply = { ok?: boolean; sent?: boolean; token?: string; error?: string };
/** Returns what the server said, or null when we couldn't reach it or it couldn't help. */
async function send(a: Answers, email: string, phone: string, token: string, company = ""): Promise<{ status: number; body: Reply }> {
  try {
    const res = await fetch("/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, phone, answers: a, company, ...(token ? { token } : {}), ...utm() }) });
    return { status: res.status, body: await res.json().catch(() => ({})) };
  } catch {
    return { status: 0, body: {} };
  }
}

function Gate({ a, sent, onDone }: { a: Answers; sent: Sent | null; onDone: (s: Sent) => void }) {
  const [email, setEmail] = useState(sent?.email ?? "");
  const [phone, setPhone] = useState(sent?.phone ?? "");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const company = String(new FormData(e.currentTarget).get("company") ?? "");
    const { status, body } = await send(a, email, phone, sent?.token ?? "", company);
    setBusy(false);
    if (status === 400) return setErr(body.error ?? "Could you check those details?");
    // If our side fails, they still get to read their report, and can try the email again from there.
    onDone({ email: email.trim(), phone, token: body.token ?? sent?.token ?? "", ok: status === 200 && Boolean(body.sent), at: Date.now() });
  }
  return (
    <form className="ck-ask ck-gate" onSubmit={submit}>
      <p className="ck-reply">That&apos;s everything. Thank you for talking to us, {nameOf(a)}.</p>
      <h2 tabIndex={-1}>Where should we send your report, {nameOf(a)}?</h2>
      <p className="ck-help">You&apos;ll join our free waitlist too.</p>
      <label>Email address<input className="field" type="email" required autoComplete="email" autoCapitalize="none" maxLength={254} value={email} onChange={(e) => { setEmail(e.target.value); setErr(""); }} /></label>
      <label>Phone number<input className="field" type="tel" required autoComplete="tel" maxLength={24} value={phone} onChange={(e) => { setPhone(e.target.value); setErr(""); }} /></label>
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      {err ? <p role="alert" className="ck-err">{err}</p> : null}
      <button type="submit" className="btn ck-next" disabled={busy}>{busy ? "Getting your report ready…" : "Agree and send my report"}</button>
      <p className="fine ck-agree">By tapping, you agree to <a href="/privacy#s4" target="_blank" rel="noreferrer">how we use your answers</a>.</p>
    </form>
  );
}

function ReportView({ a, sent, setSent, share }: { a: Answers; sent: Sent; setSent: (s: Sent) => void; share: () => void }) {
  const r = report(a);
  const [sheet, setSheet] = useState<"" | "change" | "done">("");
  const [email, setEmail] = useState(sent.email);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const look = group(r, "look"), eye = group(r, "eye"), well = group(r, "well");
  const kind = r.sex === "m" ? { cover: "man-window", at: "50% 34%", next: "man-phone", nextAt: "50% 16%" } : { cover: "floral", at: "50% 14%", next: "video-call", nextAt: "50% 30%" };

  useEffect(() => {
    const d = box.current;
    if (!d) return;
    if (sheet && !d.open) d.showModal();
    if (!sheet && d.open) d.close();
  }, [sheet]);

  async function resend(to: string) {
    setBusy(true);
    setErr("");
    const { status, body } = await send(a, to, sent.phone, sent.token);
    setBusy(false);
    if (status !== 200 || !body.sent) return setErr(body.error ?? "We couldn't send it just now. Please try again in a moment.");
    setSent({ ...sent, email: to, token: body.token ?? sent.token, ok: true, at: Date.now() });
    setSheet("done");
  }
  function change(e: FormEvent) {
    e.preventDefault();
    const to = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) return setErr("That email doesn't look right. Could you check it?");
    resend(to);
  }

  return (
    <div className="rp">
      <header className="rp-head">
        <Photo name={kind.cover} alt="" position={kind.at} priority />
        <a href="/" className="logo logo-light" aria-label="Aurea home"><Logo /></a>
        <div><h1 tabIndex={-1}>{r.title}</h1><p>{r.summary}</p></div>
      </header>
      <main className="rp-body">
        <div className="rp-sent" role="status">
          <span>{sent.ok ? <>Your report is on its way to {sent.email}</> : <>We couldn&apos;t send your report to {sent.email} yet</>}</span>
          <button type="button" onClick={() => { setEmail(sent.email); setErr(""); setSheet("change"); }}>{sent.ok ? "Change" : "Try again"}</button>
        </div>

        {r.mode === "doctor" ? <p className="ck-tight">{r.doctor}</p> : null}
        {r.mode === "support" ? <Support text={r.doctor} /> : null}

        {well.length ? (
          <section><h2>Looking well</h2><p className="rp-well">{well.map((x) => `${x.line}.`).join(" ")}</p></section>
        ) : null}
        {look.length ? (
          <section><h2>Worth a closer look</h2><dl>{look.map((x) => <div key={x.title}><dt>{x.title}</dt><dd>{x.line}</dd></div>)}</dl></section>
        ) : null}
        {eye.length ? (
          <section><h2>Keep an eye on</h2><dl>{eye.map((x) => <div key={x.title}><dt>{x.title}</dt><dd>{x.line}</dd></div>)}</dl></section>
        ) : null}
        {r.mode === "calm" && r.doctor ? <p className="rp-doc">{r.doctor}</p> : null}

        {r.mode === "support" ? null : (
          <div className="rp-ours">
            <div><Photo name={kind.next} alt="" position={kind.nextAt} sizes="560px" /></div>
            <h2>You won&apos;t have to work it out alone</h2>
            <p>We check more than 150 biomarkers to help find what&apos;s behind how you&apos;re feeling. Our team of scientists, specialists and medical experts then makes a plan with you, and stays with you all year.</p>
            {sent.ok ? <p className="rp-on">You&apos;re on the waitlist. We&apos;ll let you know when it&apos;s your turn.</p> : null}
            <a href={talkHref()} className="btn" data-track="report_talk">Talk to us to find out more</a>
            {site.concierge.whatsapp ? null : <p className="fine">{site.concierge.email}</p>}
          </div>
        )}

        {r.mode === "calm" || r.mode === "well" ? (
          <div className="rp-share">
            <h2>Who else would you want to check?</h2>
            <p>Send it to someone you love. They won&apos;t see anything about you.</p>
            <button type="button" className="btn btn-line" data-track="report_share" onClick={share}>Send it to someone</button>
          </div>
        ) : null}

        <p className="fine">This is based only on what you told us. It isn&apos;t a diagnosis. Joining Aurea gives us a proper view of what&apos;s happening inside.</p>
        <details className="rp-how">
          <summary>How we worked it out</summary>
          <p>We look at what you told us together, not one answer at a time. Some answers matter more than others, and we let you know when we&apos;re unsure. It can&apos;t see inside you. Your biomarkers can.</p>
        </details>
      </main>

      <dialog ref={box} className="rp-sheet" onClose={() => setSheet("")} aria-labelledby="sheet-h">
        {sheet === "done" ? (
          <div>
            <h2 id="sheet-h">Done. It&apos;s going to {sent.email}</h2>
            <p>Give it a few minutes. If you can&apos;t see it, look in your spam folder.</p>
            {err ? <p role="alert" className="ck-err">{err}</p> : null}
            <button type="button" className="btn" onClick={() => setSheet("")}>Back to my report</button>
            <button type="button" className="ck-plain" disabled={busy} onClick={() => resend(sent.email)}>{busy ? "Sending…" : "Send it again"}</button>
          </div>
        ) : (
          <form onSubmit={change} noValidate>
            <h2 id="sheet-h">Where should it go instead?</h2>
            <label>Email address<input className="field" type="email" autoComplete="email" autoCapitalize="none" maxLength={254} value={email} onChange={(e) => { setEmail(e.target.value); setErr(""); }} /></label>
            {err ? <p role="alert" className="ck-err">{err}</p> : null}
            <button type="submit" className="btn" disabled={busy}>{busy ? "Sending…" : "Send it here"}</button>
            <button type="button" className="ck-plain" onClick={() => setSheet("")}>Keep {sent.email}</button>
          </form>
        )}
      </dialog>
    </div>
  );
}

function Support({ text }: { text: string }) {
  return (
    <div className="rp-support">
      <h2>You don&apos;t have to carry this alone</h2>
      <p>{text}</p>
      <a href="https://findahelpline.com" target="_blank" rel="noreferrer" className="btn">Find a free support line</a>
      <p className="fine">{HURT_YOURSELF}</p>
    </div>
  );
}

const MESSAGE = `I just checked my healthy years, because I want more of them. I want that for you too. It takes three minutes: ${site.domain}/check`;

function Share({ sex, close }: { sex: "f" | "m"; close: () => void }) {
  const [text, setText] = useState(MESSAGE);
  const [note, setNote] = useState("");
  const file = useRef<File | null>(null);
  const src = `/share/check-${sex}.jpg`;
  // Fetched early: phones only allow sharing straight after a tap.
  useEffect(() => {
    fetch(src).then((r) => r.blob()).then((b) => { file.current = new File([b], "aurea-check.jpg", { type: "image/jpeg" }); }).catch(() => {});
  }, [src]);
  /** Sends the picture with the message as its caption. Where a browser can't attach pictures, WhatsApp opens with the
      message, and its link shows the same design (public/share/check.jpg). */
  async function send() {
    const data = file.current ? { files: [file.current], text } : null;
    if (data && navigator.canShare?.(data)) {
      try { await navigator.share(data); return; } catch (e) { if ((e as Error).name === "AbortError") return; }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
  async function status() {
    const data = file.current ? { files: [file.current] } : null;
    if (data && navigator.canShare?.(data)) {
      try { await navigator.share(data); } catch {}
      return;
    }
    const link = document.createElement("a");
    link.href = src;
    link.download = "aurea-check.jpg";
    link.click();
    setNote("We've saved the picture. Add it to your status from your photos.");
  }
  async function copy() {
    try { await navigator.clipboard.writeText(`https://${site.domain}/check`); setNote("Link copied."); }
    catch { setNote(`The link is ${site.domain}/check`); }
  }
  return (
    <div className="ck ck-one">
      <div className="ck-main">
        <div className="ck-top"><a href="/" className="logo" aria-label="Aurea home"><Logo /></a><button type="button" className="ck-plain" onClick={close}>Close</button></div>
        <h2 tabIndex={-1}>Who do you want to check next?</h2>
        <p className="ck-help">They&apos;ll get this picture with your message and a link to start their own.</p>
        <img className="ck-card" src={src} width="1080" height="1350" alt="A card that says: I want more healthy years, so I just checked mine. I want them for you too." />
        <label className="ck-msg">Your message<textarea rows={4} maxLength={400} value={text} onChange={(e) => setText(e.target.value)} /></label>
        <button type="button" className="btn" data-track="share_whatsapp" onClick={send}>Send on WhatsApp</button>
        <div className="ck-two">
          <button type="button" className="btn btn-line" data-track="share_status" onClick={status}>Post to status</button>
          <button type="button" className="btn btn-line" data-track="share_copy" onClick={copy}>Copy link</button>
        </div>
        <p className="fine" role="status">{note}</p>
      </div>
    </div>
  );
}
