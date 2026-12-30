"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
/* The early place, for people already on the free waitlist. It leads with what they gain, not the money.
   Nobody pays on the site: their care manager talks to them and explains the rest in a private chat. */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CHECK_KEY } from "@/components/HealthCheck";
import { Logo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { formatPrice, PRICE_NUM } from "@/lib/canvas";
import { site, talkHref } from "@/lib/site";

const deposit = formatPrice("NGN", 50000);
const HELLO = "Hello, I'm on the Aurea waitlist and I'd like to know more about an early place.";

const GAINS = [
  ["Your own care manager, from today", "One person who gets to know you. Message them whenever something's on your mind."],
  ["Your doctors will already know you", "So you won't have to tell your story twice."],
  ["You find out sooner", "What's going well inside, and what could use some care."],
];
const CHAT: [string, boolean][] = [
  ["Hi! I'm your care manager. So glad you're here. What made you sign up?", false],
  ["Honestly? I'm tired all the time.", true],
  ["Oh, that's no fun. How long has it been like that?", false],
  ["Since about September.", true],
  ["That's a long time. Let me tell your doctors, so they're already thinking about it when you meet.", false],
];

/** Their first name, if they have just done the check in this tab. */
function readName() {
  try { return String(JSON.parse(sessionStorage.getItem(CHECK_KEY) ?? "{}").a?.name ?? ""); } catch { return ""; }
}
const noop = () => () => {};

export function PriorityView() {
  const [step, setStep] = useState<"gain" | "meet" | "wait">("gain");
  const name = useSyncExternalStore(noop, readName, () => "");
  const moved = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, [step]);
  const go = (s: typeof step) => { moved.current = true; setStep(s); };

  const head = {
    gain: { photo: "morning-light", at: "18% 50%", h: name ? `You're in, ${name}. Would you like to know sooner?` : "You're in. Would you like to know sooner?", p: `An early place means you start in ${site.earlyWait}.` },
    meet: { photo: "away-call", at: "42% 40%", h: "Meet your care manager", p: "One person who remembers what you tell them, and speaks to your doctors for you." },
    wait: { photo: "floral", at: "50% 20%", h: name ? `Your place is safe, ${name}.` : "Your place is safe.", p: "We'll let you know when it's your turn." },
  }[step];

  return (
    <main className="ep">
      <div className="ep-head">
        <Photo key={head.photo} name={head.photo} alt="" position={head.at} sizes="(max-width: 860px) 100vw, 50vw" priority />
        <a href="/" className="logo logo-light" aria-label="Aurea home"><Logo /></a>
        <div data-ph-mask><h1 ref={title} tabIndex={-1}>{head.h}</h1><p>{head.p}</p></div>
      </div>
      <div className="ep-side">
        {step === "gain" ? (
          <div className="ep-in">
            <dl>{GAINS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
            <button type="button" className="btn" data-track="early_meet" onClick={() => go("meet")}>Meet your care manager</button>
            <button type="button" className="ck-plain" data-track="early_wait" onClick={() => go("wait")}>I&apos;m happy to wait, {site.freeWait}</button>
            <p className="fine">Waiting is free. An early place is held with {deposit}, which is part of your membership and fully refundable until you pay the rest.</p>
          </div>
        ) : step === "meet" ? (
          <div className="ep-in">
            <ul className="ep-chat" aria-label="A chat with a care manager">{CHAT.map(([t, me]) => <li key={t} className={me ? "me" : undefined}>{t}</li>)}</ul>
            {site.concierge.whatsapp ? <a className="btn" data-track="early_whatsapp" href={talkHref(HELLO)}>Say hello on WhatsApp</a> : null}
            <a className={site.concierge.whatsapp ? "btn btn-line" : "btn"} data-track="early_email" href={talkHref(HELLO, "I'd like an early place", "email")}>Email us</a>
            {site.concierge.whatsapp ? null : <p className="fine ep-mid">{site.concierge.email}</p>}
            <p className="fine">{deposit} holds your place and comes off your {formatPrice("NGN", PRICE_NUM.NGN)} membership. Not started in 3 months? You get it back. Please only pay Aurea&apos;s company account, never a person. And if you feel unwell now, don&apos;t wait for us. See a doctor.</p>
            <button type="button" className="ck-plain" onClick={() => go("gain")}>Back</button>
          </div>
        ) : (
          <div className="ep-in">
            <a className="btn" href="/">Back to aurea</a>
            <button type="button" className="ck-plain" onClick={() => go("gain")}>See the early place again</button>
          </div>
        )}
      </div>
    </main>
  );
}
