"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
/* The optional deposit offered once someone has confirmed they're on the free waitlist.
   Nobody pays on the site: the team talks to each person and sends the company's account details themselves. */

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { site } from "@/lib/site";
import { NAIRA, PRICE_NUM, formatPrice } from "@/lib/canvas";

const SIZES = "(max-width: 860px) 100vw, 50vw";
const DEPOSIT = 50000;
const deposit = formatPrice("NGN", DEPOSIT);
const balance = formatPrice("NGN", PRICE_NUM.NGN - DEPOSIT);

type Step = "choose" | "free" | "concierge";

const { whatsapp, phone, email } = site.concierge;
const HELLO = "Hello, I'm on the Aurea waitlist and I'd like to hold an early place.";
const WAYS = [
  { label: "WhatsApp us", href: whatsapp && `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(HELLO)}`, main: true },
  { label: "Call us", href: phone && `tel:${phone.replace(/[^+\d]/g, "")}` },
  { label: "Email us", href: `mailto:${email}?subject=${encodeURIComponent("I'd like an early place")}&body=${encodeURIComponent(HELLO)}` },
];

/** The yearly price as one bar: the part paid today and the part paid later. */
function Split() {
  return (
    <div className="pri-split">
      <div><strong>{deposit}</strong><span>First</span></div>
      <div><strong>{balance}</strong><span>When your place opens</span></div>
    </div>
  );
}

/** Six months drawn as six blocks, with the months someone would wait filled in. */
function Wait({ months }: { months: number }) {
  return (
    <span className="pri-wait" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => <i key={i} className={i < months ? "on" : undefined} />)}
    </span>
  );
}

export function PriorityView() {
  const [step, setStep] = useState<Step>("choose");
  const [early, setEarly] = useState(true);
  const card = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    card.current?.focus({ preventScroll: true });
    card.current?.scrollIntoView({ block: "nearest" });
  }, [step]);

  function go(next: Step) {
    moved.current = true;
    setStep(next);
  }

  return (
    <main className="pri">
      <div className="pri-photo">
        {step === "concierge"
          ? <Photo key="call" name="away-call" alt="Someone smiling on a video call" priority sizes={SIZES} />
          : <Photo key="morning" name="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" position="24% 40%" priority sizes={SIZES} />}
        <a href="/" aria-label="Aurea home" className="logo"><Logo /></a>
        <div>
          <h1 className="d1">{step === "concierge" ? "Someone from our team will look after you" : "You\u2019re on the waitlist. Want to start sooner?"}</h1>
          <p className="lede">{step === "concierge" ? "From your first question to the day your place opens." : "Every member gets a full team, so we open places a few at a time."}</p>
        </div>
      </div>
      <div className="pri-side">
        <div className="pri-card" ref={card} tabIndex={-1} aria-live="polite">
          {step === "choose" ? (
            <>
              <fieldset className="pri-pick">
                <legend className="d2">Choose how you&apos;d like to wait</legend>
                <label>
                  <input type="radio" name="wait" checked={early} onChange={() => setEarly(true)} />
                  <span><strong>Hold an early place</strong><span>Start in {site.earlyWait}</span></span>
                  <b>{deposit}</b>
                  <Wait months={3} />
                </label>
                <label>
                  <input type="radio" name="wait" checked={!early} onChange={() => setEarly(false)} />
                  <span><strong>Stay on the free list</strong><span>Start in {site.freeWait}</span></span>
                  <b>Free</b>
                  <Wait months={6} />
                </label>
              </fieldset>
              {early ? (
                <>
                  <Split />
                  <p className="body">Your {deposit} tells us you&apos;re ready, so we set your team&apos;s time aside now. It isn&apos;t an extra cost: it comes off your {NAIRA.price} membership.</p>
                </>
              ) : (
                <p className="body">Nothing to pay. We keep places in every group for people on the free list.</p>
              )}
              <button type="button" className="btn" onClick={() => go(early ? "concierge" : "free")}>{early ? "Talk to our concierge" : "Stay on the free list"}</button>
              <p className="fine">Paying never changes medical care. If you feel unwell, please see a doctor now.</p>
            </>
          ) : null}

          {step === "concierge" ? (
            <>
              <h2 className="d2">Talk to a person, not a payment page</h2>
              <ul className="pri-chat">
                <li>Hello. I&apos;ll be looking after your early place. Any questions first?</li>
                <li className="me">What if I change my mind?</li>
                <li>You get all {deposit} back. When you&apos;re ready, I&apos;ll send Aurea&apos;s account details and your refund terms.</li>
              </ul>
              <div className="pri-ways">
                {WAYS.map((w) => w.href ? (
                  <a key={w.label} href={w.href} className={w.main ? "btn" : "btn btn-line"}>{w.label}</a>
                ) : (
                  <span key={w.label} className={w.main ? "btn" : "btn btn-line"}>{w.label} <mark>number to add</mark></span>
                ))}
              </div>
              <p className="body">{deposit} by bank transfer, then {balance} when your place opens. If that takes more than 3 months, we send your {deposit} back.</p>
              <p className="fine">Only pay into Aurea&apos;s company account, never a person&apos;s. A deposit doesn&apos;t give medical priority.</p>
              <button type="button" className="link pri-back" onClick={() => go("choose")}>Go back</button>
            </>
          ) : null}

          {step === "free" ? (
            <>
              <h2 className="d2">You&apos;re all set</h2>
              <p className="body">Your free place on the waitlist is safe. Expect to hear from us in {site.freeWait}.</p>
              <a href="/" className="btn">Back to Aurea</a>
              <button type="button" className="link pri-back" onClick={() => go("choose")}>See my options again</button>
            </>
          ) : null}
        </div>
        <p className="fine pri-note">Preview only. This page isn&apos;t on the live site yet.</p>
      </div>
    </main>
  );
}
