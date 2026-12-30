"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
/* The early place, for people already on the free waitlist. It leads with what they gain, not the money.
   The WhatsApp chat is on the first screen, so they can see what having a care manager is like.
   Nobody pays on the site: their care manager talks to them and explains the rest in a private chat. */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CHECK_KEY } from "@/components/HealthCheck";
import { Logo, Mark } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { formatPrice, PRICE_NUM } from "@/lib/canvas";
import { site, talkHref } from "@/lib/site";

const deposit = formatPrice("NGN", 50000);
const HELLO = "Hello, I'm on the Aurea waitlist and I'd like to move up the waitlist. How does it work?";

const GAINS = [
  ["Your care team will already know you", "So you won't have to tell your story twice."],
  ["You find out sooner", "What's going well inside, and what could use some care."],
];
const CHAT: [string, string, boolean][] = [
  ["Hi! I'm your care manager. So glad you're here. What made you sign up?", "09:12", false],
  ["Honestly? I'm tired all the time.", "09:14", true],
  ["Oh, that's no fun. How long has it been like that?", "09:14", false],
  ["Since about September.", "09:15", true],
  ["That's a long time. Let me tell your care team, so they're already thinking about it when you meet.", "09:16", false],
];

/** Their first name, if they have just done the check in this tab. */
function readName() {
  try { return String(JSON.parse(sessionStorage.getItem(CHECK_KEY) ?? "{}").a?.name ?? ""); } catch { return ""; }
}
const noop = () => () => {};

export function PriorityView() {
  const [step, setStep] = useState<"gain" | "wait">("gain");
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
            <div className="ep-meet">
              <h2>Meet your care manager on WhatsApp</h2>
              <p>One person who gets to know you, remembers what you tell them, and speaks to your care team for you.</p>
            </div>
            <figure className="wa" aria-label="A WhatsApp chat with a care manager">
              <figcaption><span className="wa-face"><Mark /></span><span><b>Your care manager</b>online</span></figcaption>
              <ul>
                {CHAT.map(([t, at, me]) => (
                  <li key={t} className={me ? "me" : undefined}>{t}<small>{at}{me ? <svg viewBox="0 0 18 11" width="16" height="10" aria-hidden="true"><path d="M1 6l3.4 3.5L11 1.5M7.6 8.6l.9.9L15.5 1.5" /></svg> : null}</small></li>
                ))}
              </ul>
            </figure>
            {site.concierge.whatsapp ? <a className="btn" data-track="early_whatsapp" href={talkHref(HELLO)} target="_blank" rel="noreferrer">Say hello on WhatsApp</a> : null}
            <a className={site.concierge.whatsapp ? "btn btn-line" : "btn"} data-track="early_email" href={talkHref(HELLO, "I'd like to move up the waitlist", "email")}>Email us</a>
            {site.concierge.whatsapp ? null : <p className="fine ep-mid">{site.concierge.email}</p>}
            <button type="button" className="ck-plain" data-track="early_wait" onClick={() => go("wait")}>I&apos;m happy to wait, {site.freeWait}</button>
            <dl>{GAINS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
            <p className="fine">Waiting is free. {deposit} holds an early place and comes off your {formatPrice("NGN", PRICE_NUM.NGN)} membership. It&apos;s fully refundable until you pay the rest, and you get it back if you haven&apos;t started in 3 months. Please only pay Aurea&apos;s company account, never a person. And if you feel unwell now, don&apos;t wait for us. See a doctor.</p>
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
