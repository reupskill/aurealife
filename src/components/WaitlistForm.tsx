"use client";
/* Custom, not from the canvas: keep when regenerating. The one waitlist form used across the site. */

import { useState, type FormEvent } from "react";
import { HEARD_OPTIONS } from "./HeardAbout";

export const JOINING_FOR = [
  "Myself",
  "A parent",
  "My partner",
  "Another family member",
  "My team or company",
];
const NEEDS_DETAIL = new Set(["A podcast", "A creator I follow", "An event", "Other"]);

const CHEVRON = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%230E1E22' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" } as const;

/** Name, email, who it's for and (optionally) how they heard about us. Posts through useWaitlist's join. */
export function WaitlistForm({
  id,
  onSubmit,
  dark = false,
}: {
  id: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void | Promise<void>;
  dark?: boolean;
}) {
  const [heard, setHeard] = useState("");
  const [busy, setBusy] = useState(false);
  const field = {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    minHeight: 50,
    padding: "0 18px",
    borderRadius: 999,
    border: dark ? "1px solid rgba(255,255,255,0.0)" : "1px solid #E3DDD2",
    backgroundColor: "#FFFFFF",
    color: "#0E1E22",
    fontSize: 16,
    fontFamily: "inherit",
    outline: "none",
  } as const;
  const select = { ...field, paddingRight: 44, cursor: "pointer", appearance: "none", backgroundImage: CHEVRON, backgroundRepeat: "no-repeat", backgroundPosition: "right 18px center", backgroundSize: "12px", textOverflow: "ellipsis" } as const;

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
        <label htmlFor={`${id}-name`} style={hidden}>First name</label>
        <input id={`${id}-name`} name="name" required maxLength={80} autoComplete="given-name" placeholder="First name" style={field} />
        <label htmlFor={`${id}-email`} style={hidden}>Email address</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder="Email address" style={field} />
      </div>
      <div className="au-wl-row">
        <label htmlFor={`${id}-for`} style={hidden}>Who are you joining for?</label>
        <select id={`${id}-for`} name="relation" required defaultValue="" style={select}>
          <option value="" disabled>I&apos;m joining for…</option>
          {JOINING_FOR.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <label htmlFor={`${id}-heard`} style={hidden}>How did you hear about us? (optional)</label>
        <select id={`${id}-heard`} name="heardAbout" value={heard} onChange={(e) => setHeard(e.target.value)} style={select}>
          <option value="">How did you find us?</option>
          {HEARD_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      {NEEDS_DETAIL.has(heard) ? (
        <div className="au-wl-row au-wl-one">
          <label htmlFor={`${id}-heard-detail`} style={hidden}>Which one?</label>
          <input id={`${id}-heard-detail`} name="heardAboutDetail" maxLength={120} placeholder="Which one? (optional)" style={field} />
        </div>
      ) : null}
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <button
        type="submit"
        disabled={busy}
        style={{ width: "100%", minHeight: 52, padding: "0 26px", border: 0, borderRadius: 999, background: dark ? "#0E1E22" : "#0B5D55", color: "#FFFFFF", fontSize: 15, fontWeight: 600, cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1, fontFamily: "inherit" }}
      >
        {busy ? "Joining…" : "Join the waitlist"}
      </button>
      <p className="au-consent" style={{ margin: 0 }}>
        We&apos;ll only email you about Aurea, and you can unsubscribe any time. See our <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>Privacy Notice</a>.
      </p>
    </form>
  );
}
