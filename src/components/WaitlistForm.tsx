"use client";

import { useId, useState } from "react";
import { site } from "@/lib/site";

type Props = {
  /** "light" sits on ivory; "teal" sits on the teal closing panel. */
  tone?: "light" | "teal";
  source: string;
};

const avatarColors = {
  light: ["bg-teal", "bg-[#C98A2E]", "bg-ink", "bg-[#7FCFC2]"],
  teal: ["bg-ivory", "bg-[#C98A2E]", "bg-ink", "bg-[#7FCFC2]"],
};

export function WaitlistForm({ tone = "light", source }: Props) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const teal = tone === "teal";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), company: data.get("company"), source }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {status === "done" ? (
        <div
          role="status"
          className={`flex max-w-[520px] items-center gap-3 rounded-full px-5 py-4 ${teal ? "bg-white text-ink" : "border border-edge bg-white"}`}
        >
          <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <span className="text-[15px]">You&apos;re on the list. We&apos;ll be in touch before doors open.</span>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className={`flex max-w-[520px] flex-wrap gap-2 rounded-[28px] bg-white p-2 sm:rounded-full ${teal ? "" : "border border-edge shadow-[0_10px_30px_rgba(14,30,34,0.06)]"}`}
        >
          <label htmlFor={id} className="sr-only">
            Email address
          </label>
          <input
            id={id}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Your email address"
            className="min-h-12 min-w-0 flex-[1_1_220px] rounded-full bg-transparent px-[18px] text-base text-ink placeholder:text-[#7A8583]"
          />
          {/* Honeypot for bots; hidden from people and assistive tech. */}
          <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button
            type="submit"
            disabled={status === "sending"}
            className={`min-h-12 flex-[1_1_auto] cursor-pointer rounded-full px-[26px] text-[15px] font-medium disabled:opacity-60 sm:flex-none ${teal ? "bg-ink text-ivory" : "bg-teal text-white"}`}
          >
            {status === "sending" ? "Joining…" : "Join the waitlist"}
          </button>
        </form>
      )}
      {error ? (
        <p role="alert" className={`m-0 text-sm ${teal ? "text-white" : "text-[#B3261E]"}`}>
          {error}
        </p>
      ) : null}

      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="inline-flex">
          {avatarColors[tone].map((c, i) => (
            <span key={c} className={`h-7 w-7 rounded-full border-2 ${teal ? "border-teal" : "border-ivory"} ${c} ${i ? "-ml-2.5" : ""}`} />
          ))}
        </span>
        <span className={`text-sm ${teal ? "text-[#D6ECE7]" : "text-soft"}`}>
          Join <strong className="font-semibold">{site.waitlistCount}</strong> people already on the list
        </span>
      </div>
      <span className={`text-[13px] ${teal ? "text-mint-soft" : "text-dim"}`}>{site.priceLine}</span>
    </div>
  );
}
