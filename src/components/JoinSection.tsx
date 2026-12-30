"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { useWaitlist } from "@/lib/canvas";
import { HEARD_OPTIONS } from "@/lib/heard";
import { Logo } from "./Logo";
import { Photo } from "./Photo";

const FOR = ["me", "someone I love", "both of us"];

/** A blank in the sentence that grows with what is typed in it. */
function Blank({ text, children }: { text: string; children: ReactNode }) {
  return <span className="inv-blank"><span aria-hidden="true">{text}</span>{children}</span>;
}

/** The waitlist invitation, shared by every page. Their name appears on the card as they type it. */
export function JoinSection({ source, relation = "me" }: { source: string; relation?: string }) {
  const { joined, confirm, join, error } = useWaitlist(source);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [who, setWho] = useState(relation);
  const [busy, setBusy] = useState(false);
  const [heard, setHeard] = useState("");
  const first = name.trim();

  async function submit(e: FormEvent<HTMLFormElement>) {
    setBusy(true);
    try { await join(e); } finally { setBusy(false); }
  }
  function tell(v: string) {
    setHeard(v);
    if (v) fetch("/api/waitlist", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, heardAbout: v }) }).catch(() => {});
  }

  return (
    <section id="join" className="inv no-reveal" aria-labelledby="join-h">
      <div className="wrap inv-in">
        <div className="inv-card ph-no-capture">
          <Photo name="floral" alt="A woman with her eyes closed, holding her face up to the light" sizes="(max-width: 860px) 100vw, 50vw" position="50% 24%" />
          <span className="logo logo-light"><Logo /></span>
          <p><span>A place on the waitlist for</span><strong>{first || "you"}</strong></p>
        </div>
        <div className="inv-side">
          <h2 id="join-h" className="sr-only">Join the waitlist</h2>
          {joined ? (
            <div role="status" className="inv-done">
              <p className="inv-say ph-no-capture">{confirm ? <>You&apos;re on the list, {first}. Check your email to confirm your place.</> : <>You&apos;re already on the list, {first}.</>}</p>
              {heard ? <p className="lede">Thank you.</p> : (
                <label>
                  <span className="lede">How did you hear about us?</span>
                  <select className="field" value={heard} onChange={(e) => tell(e.target.value)}>
                    <option value="">Choose one</option>
                    {HEARD_OPTIONS.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </label>
              )}
            </div>
          ) : (
            <form id={`wl-${source}`} onSubmit={submit}>
              <p className="inv-say">
                Hello, I&apos;m{" "}
                <Blank text={name || "first name"}><input name="name" size={1} required maxLength={40} autoComplete="given-name" aria-label="Your first name" placeholder="first name" value={name} onChange={(e) => setName(e.target.value)} /></Blank>.{" "}
                Keep a place for{" "}
                <Blank text={who}><select name="relation" aria-label="Who is the place for?" value={who} onChange={(e) => setWho(e.target.value)}>{FOR.map((x) => <option key={x}>{x}</option>)}</select></Blank>{" "}
                and write to me at{" "}
                <Blank text={email || "my email"}><input name="email" type="email" size={1} required maxLength={254} autoComplete="email" autoCapitalize="none" aria-label="Your email address" placeholder="my email" value={email} onChange={(e) => setEmail(e.target.value)} /></Blank>.
              </p>
              <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
              <button type="submit" className="btn" disabled={busy}>{busy ? "Sending…" : "Join the waitlist"}</button>
              {error ? <p role="alert" className="ck-err">{error}</p> : null}
              <p className="fine">Free to join. <a href="/privacy" className="inv-pn">Privacy Notice</a></p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
