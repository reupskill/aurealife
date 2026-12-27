"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
/* The optional deposit offered once someone has confirmed they're on the free waitlist. Payment isn't connected. */

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { site } from "@/lib/site";
import { NAIRA, PRICE_NUM, formatPrice } from "@/lib/canvas";

const DEPOSIT = 50000;
const deposit = formatPrice("NGN", DEPOSIT);
const balance = formatPrice("NGN", PRICE_NUM.NGN - DEPOSIT);

type Step = "choose" | "free" | "review" | "held" | "refunded";

/** The yearly price as one bar: the part paid today and the part paid later. */
function Split({ paid = false }: { paid?: boolean }) {
  return (
    <div className="pri-split">
      <div><strong>{deposit}</strong><span>{paid ? "Paid" : "Today"}</span></div>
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
        <Photo name="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" position="24% 40%" priority sizes="(max-width: 860px) 100vw, 50vw" />
        <a href="/" aria-label="Aurea home" className="logo"><Logo /></a>
        <div>
          <h1 className="d1">You&apos;re on the waitlist. Want to start sooner?</h1>
          <p className="lede">Every member gets a full team, so we open places a few at a time.</p>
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
              <button type="button" className="btn" onClick={() => go(early ? "review" : "free")}>{early ? "Start sooner" : "Stay on the free list"}</button>
              <p className="fine">Paying never changes medical care. If you feel unwell, please see a doctor now.</p>
            </>
          ) : null}

          {step === "review" ? (
            <>
              <h2 className="d2">Before you pay {deposit}</h2>
              <Split />
              <ul className="pri-terms">
                <li>We open your place within 3 months. If we don&apos;t, you get all {deposit} back automatically, unless you ask to keep waiting.</li>
                <li>This is part of your {NAIRA.price} yearly membership. You pay the other {balance} when your place opens.</li>
                <li>Change your mind before then? Email <a href="mailto:hello@aurealife.co" className="link">hello@aurealife.co</a> and we&apos;ll send back the full {deposit} within two working days, and your bank may take up to ten to show it.</li>
              </ul>
              <button type="button" className="btn" onClick={() => go("held")}>Pay {deposit}</button>
              <p className="fine">By card or bank transfer. A deposit doesn&apos;t give medical priority.</p>
              <button type="button" className="link pri-back" onClick={() => go("choose")}>Go back</button>
            </>
          ) : null}

          {step === "held" ? (
            <>
              <h2 className="d2">Your early place is held</h2>
              <Split paid />
              <p className="body">Your receipt and refund terms are in your inbox. Expect to hear from us in {site.earlyWait}.</p>
              <a href="/" className="btn">Back to Aurea</a>
              <button type="button" className="link pri-back" onClick={() => go("refunded")}>Changed your mind? Get your {deposit} back</button>
            </>
          ) : null}

          {step === "refunded" ? (
            <>
              <h2 className="d2">Your {deposit} is on its way back</h2>
              <p className="body">Your bank may take up to ten working days to show it. You&apos;re still on the free list.</p>
              <button type="button" className="btn" onClick={() => go("choose")}>See my options again</button>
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
        <p className="fine pri-note">Preview only. Payment is switched off, so no money moves.</p>
      </div>
    </main>
  );
}
