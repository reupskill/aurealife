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
    flex: "1 1 200px",
    minWidth: 0,
    minHeight: 50,
    padding: "0 18px",
    borderRadius: 999,
    border: dark ? "1px solid rgba(255,255,255,0.0)" : "1px solid #E3DDD2",
    background: "#FFFFFF",
    color: "#0E1E22",
    fontSize: 16,
    fontFamily: "inherit",
    outline: "none",
  } as const;
  const select = { ...field, paddingRight: 12, cursor: "pointer", appearance: "auto" } as const;

  async function submit(e: FormEvent<HTMLFormElement>) {
    setBusy(true);
    try {
      await onSubmit(e);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form id={id} onSubmit={submit} className="au-wl" style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 560, width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <label htmlFor={`${id}-name`} style={hidden}>First name</label>
        <input id={`${id}-name`} name="name" required maxLength={80} autoComplete="given-name" placeholder="First name" style={field} />
        <label htmlFor={`${id}-email`} style={hidden}>Email address</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder="Email address" style={{ ...field, flex: "2 1 240px" }} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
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
        <div style={{ display: "flex" }}>
          <label htmlFor={`${id}-heard-detail`} style={hidden}>Which one?</label>
          <input id={`${id}-heard-detail`} name="heardAboutDetail" maxLength={120} placeholder="Which one? (optional)" style={field} />
        </div>
      ) : null}
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <button
        type="submit"
        disabled={busy}
        style={{ minHeight: 52, padding: "0 26px", border: 0, borderRadius: 999, background: dark ? "#0E1E22" : "#0B5D55", color: "#FFFFFF", fontSize: 15, fontWeight: 600, cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1, fontFamily: "inherit" }}
      >
        {busy ? "Joining…" : "Join the waitlist"}
      </button>
      <p className="au-consent" style={{ margin: 0 }}>
        We&apos;ll only email you about Aurea, and you can unsubscribe any time. Read our <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>privacy policy</a>.
      </p>
    </form>
  );
}
