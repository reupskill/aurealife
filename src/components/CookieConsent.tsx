"use client";

import posthog from "posthog-js";
import { useEffect, useState } from "react";
import { POSTHOG_TOKEN } from "@/lib/analytics";

/**
 * Small cookie banner for analytics consent. Shown only when PostHog is set up and
 * the visitor hasn't chosen yet. "Accept" lets PostHog use cookies and session
 * replay; "Decline" keeps it cookieless and anonymous (see instrumentation-client.ts).
 *
 * Any element with data-cookie-settings (e.g. a footer link) reopens it.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!POSTHOG_TOKEN) return;
    // Check after PostHog has initialised (it runs before hydration, but stay safe).
    const t = window.setTimeout(() => {
      try {
        if (posthog.get_explicit_consent_status() === "pending") setOpen(true);
      } catch {}
    }, 0);
    const reopen = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("[data-cookie-settings]")) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", reopen);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("click", reopen);
    };
  }, []);

  if (!open) return null;

  const choose = (accept: boolean) => {
    try {
      if (accept) posthog.opt_in_capturing();
      else posthog.opt_out_capturing();
    } catch {}
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      style={{
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 60,
        maxWidth: 520,
        margin: "0 auto",
        background: "#0E1E22",
        color: "#F6F2EA",
        borderRadius: 16,
        padding: "18px 20px",
        boxShadow: "0 12px 40px rgba(14,30,34,0.25)",
        fontSize: 14,
        lineHeight: 1.5,
      }}
    >
      <p style={{ margin: 0 }}>
        We use cookies to understand how people use this site and to make it better. We never record what you type.
        Decline and we&rsquo;ll only count visits anonymously, without cookies.
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => choose(true)}
          style={{ background: "#F6F2EA", color: "#0E1E22", border: 0, borderRadius: 999, padding: "9px 18px", fontWeight: 600, cursor: "pointer" }}
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          style={{ background: "transparent", color: "#F6F2EA", border: "1px solid rgba(246,242,234,0.4)", borderRadius: 999, padding: "9px 18px", fontWeight: 600, cursor: "pointer" }}
        >
          Decline
        </button>
      </div>
    </div>
  );
}
