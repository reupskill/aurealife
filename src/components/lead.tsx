"use client";

import { HeardAbout } from "@/components/HeardAbout";
import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";

/* Shared look and helpers for the lead pages (for-you, for-family, for-employers, health-check). */

export const ink = "#0E1E22";
export const teal = "#0B5D55";
export const muted = "#4A5856";
export const cream = "#F6F2EA";
export const paper = "#FBF9F5";
export const line = "#DDD6CA";
export const serif = "var(--font-fraunces), Georgia, serif";

export const wrap: CSSProperties = { maxWidth: 1320, margin: "0 auto", padding: "0 40px" };
export const eyebrow: CSSProperties = { fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: teal, textTransform: "uppercase" };
export const h1: CSSProperties = { margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(44px, 6vw, 84px)", lineHeight: 1.02, letterSpacing: "-0.035em", color: ink };
export const h2: CSSProperties = { margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.03em" };
export const lede: CSSProperties = { margin: 0, fontSize: 19, lineHeight: 1.6, color: muted, maxWidth: 620 };
export const card: CSSProperties = { background: "#FFFFFF", border: "1px solid #ECE7DE", borderRadius: 24, padding: 32 };
export const input: CSSProperties = { flex: "1 1 240px", minWidth: 0, minHeight: 52, padding: "0 22px", borderRadius: 999, border: "1px solid #E3DDD2", background: "#FFFFFF", fontSize: 16, color: ink, outline: "none" };
export const button: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 52, padding: "0 26px", borderRadius: 999, border: 0, background: ink, color: cream, fontSize: 15, fontWeight: 500, cursor: "pointer", textDecoration: "none" };
export const ghost: CSSProperties = { ...button, background: "transparent", color: ink, border: `1px solid ${ink}` };

export function Em({ children }: { children: ReactNode }) {
  return <em style={{ fontStyle: "italic", color: teal }}>{children}</em>;
}

/** Posts a lead to /api/waitlist with a source tag and optional details. */
/** Campaign tags from the page address, kept with each sign-up. */
function utm() {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
    const v = q.get(k);
    if (v) out[k] = v.slice(0, 100);
  }
  return out;
}

export function useLead(source: string) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>, details: Record<string, string> = {}): Promise<boolean> {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const fromForm: Record<string, string> = {};
    for (const [k, v] of data.entries()) if (k !== "email" && k !== "company") fromForm[k] = String(v);
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), company: data.get("company"), source, details: { ...fromForm, ...details }, ...utm() }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setDone(true);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return { done, error, busy, submit };
}

/** Hidden honeypot field: real visitors never fill it. */
export function Honeypot() {
  return (
    <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
  );
}

/** Simple email capture used by the gated guides. */
export function EmailGate({
  source,
  cta,
  note,
  details,
  onDone,
  extra,
  consent,
  dark = false,
  doneText = "Almost there. Check your inbox to confirm, and we'll be in touch soon.",
}: {
  source: string;
  cta: string;
  note?: string;
  details?: Record<string, string>;
  onDone?: () => void;
  extra?: ReactNode;
  /** When set, a required opt-in checkbox with this label. Sent as details.consent = "yes". */
  consent?: string;
  dark?: boolean;
  doneText?: string;
}) {
  const { done, error, busy, submit } = useLead(source);
  const id = `email-${source}`;
  if (done) {
    return (
      <p role="status" style={{ margin: 0, fontSize: 17, color: dark ? cream : ink }}>
        {doneText}
      </p>
    );
  }
  return (
    <form
      onSubmit={async (e) => {
        if (await submit(e, details)) onDone?.();
      }}
      style={{ display: "flex", flexDirection: "column", gap: 12, position: "relative" }}
    >
      <Honeypot />
      {extra}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <label htmlFor={id} style={srOnly}>
          Email address
        </label>
        <input id={id} name="email" type="email" required autoComplete="email" placeholder="Your email address" style={input} />
        <button type="submit" disabled={busy} style={dark ? { ...button, background: cream, color: ink } : button}>
          {busy ? "Sending…" : cta}
        </button>
      </div>
      <HeardAbout dark={dark} />
      {consent ? (
        <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, lineHeight: 1.5, color: dark ? "#D6E2E0" : "#3E4C4A", cursor: "pointer" }}>
          <input type="checkbox" name="consent" value="yes" required style={{ marginTop: 3, width: 18, height: 18, accentColor: "#0B5D55", flex: "0 0 auto" }} />
          <span>{consent}</span>
        </label>
      ) : null}
      {error ? (
        <p role="alert" style={{ margin: 0, fontSize: 14, color: dark ? "#F2B8A9" : "#9A3B2A" }}>
          {error}
        </p>
      ) : null}
      {note ? <p style={{ margin: 0, fontSize: 13, color: dark ? "#A9B7B4" : "#6B7674" }}>{note}</p> : null}
    </form>
  );
}

export const srOnly: CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

/** True anywhere except the live site, so reviewers can open gated content before sign-ups are connected. */
export function isPreviewHost() {
  if (typeof window === "undefined") return false;
  return !/(^|\.)aurealife\.co$/.test(window.location.hostname);
}
