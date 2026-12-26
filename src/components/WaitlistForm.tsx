"use client";
/* The one waitlist form used across the site. */

import { useState, type FormEvent } from "react";
import { HEARD_OPTIONS } from "./HeardAbout";

export const JOINING_FOR = [
  "Myself",
  "A parent",
  "My partner",
  "My child",
  "Another family member",
  "A friend",
  "My team or company",
];
const NEEDS_DETAIL = new Set(["A podcast", "A creator I follow", "An event", "Other"]);


/** Name, email, who it's for and (optionally) how they heard about us. Posts through useWaitlist's join. */
export function WaitlistForm({
  id,
  onSubmit,
  cta = "Request your place",
  relation = "",
}: {
  id: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void | Promise<void>;
  cta?: string;
  relation?: string;
}) {
  const [heard, setHeard] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    setBusy(true);
    try {
      await onSubmit(e);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form id={id} onSubmit={submit} className="au-wl">
      <div className="au-wl-row">
        <label htmlFor={`${id}-name`} className="sr-only">First name</label>
        <input id={`${id}-name`} name="name" required maxLength={80} autoComplete="given-name" placeholder="First name" className="field" />
        <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder="Email address" className="field" />
      </div>
      <div className="au-wl-row">
        <label htmlFor={`${id}-for`} className="sr-only">Who is it for?</label>
        <select id={`${id}-for`} name="relation" required defaultValue={relation} className="field">
          <option value="" disabled>This is for…</option>
          {JOINING_FOR.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <label htmlFor={`${id}-heard`} className="sr-only">How did you hear about us? (optional)</label>
        <select id={`${id}-heard`} name="heardAbout" value={heard} onChange={(e) => setHeard(e.target.value)} className="field">
          <option value="">How did you find us?</option>
          {HEARD_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      {NEEDS_DETAIL.has(heard) ? (
        <div className="au-wl-row au-wl-one">
          <label htmlFor={`${id}-heard-detail`} className="sr-only">Which one?</label>
          <input id={`${id}-heard-detail`} name="heardAboutDetail" maxLength={120} placeholder="Which one? (optional)" className="field" />
        </div>
      ) : null}
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <button
        type="submit"
        disabled={busy}
        className="btn"
        style={{ width: "100%", opacity: busy ? 0.7 : 1 }}
      >
        {busy ? "Sending…" : cta}
      </button>
      <p className="au-consent" style={{ margin: 0 }}>
        We&apos;ll only email you about Aurea, and you can unsubscribe any time. See our <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>Privacy Notice</a>.
      </p>
    </form>
  );
}
