import posthog from "posthog-js";
import { POSTHOG_TOKEN, track } from "@/lib/analytics";

/**
 * PostHog: product analytics, funnels, heatmaps and session replay.
 *
 * Consent (NDPA / UK & EU GDPR):
 * - Nothing is stored on the device until the visitor accepts the cookie banner.
 * - If they decline, PostHog still counts visits in cookieless mode (anonymous,
 *   server-side hash, no cookies or local storage, no session replay).
 * - Session replay masks every input and never records the Healthy Years Check.
 *
 * Requests go through /ingest on our own domain (see next.config.ts) so ad
 * blockers don't drop them, and data is stored in PostHog's EU region.
 */
/** Pages where people talk about their health. "/check" is where a shared link lands. */
const PRIVATE = /^\/(health-check|check)(\/|$)/;

if (POSTHOG_TOKEN) {
  try {
    posthog.init(POSTHOG_TOKEN, {
      api_host: "/ingest",
      ui_host: "https://eu.posthog.com",
      defaults: "2026-08-30",
      cookieless_mode: "on_reject",
      person_profiles: "identified_only",
      enable_heatmaps: true,
      capture_dead_clicks: true,
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: "[data-ph-mask]",
        blockSelector: "[data-ph-block]",
      },
      before_send: (event) => {
        if (!event) return null;
        const path = window.location.pathname;
        // On the health quiz, send only page views and our own named events. Replays, heatmaps and
        // autocaptured clicks would carry the text of the answer someone picked.
        if (PRIVATE.test(path) && event.event.startsWith("$") && !["$pageview", "$pageleave"].includes(event.event)) return null;
        // Strip query strings that could carry an email (e.g. confirmation links).
        const props = event.properties ?? {};
        for (const key of ["$current_url", "$referrer"]) {
          const v = props[key];
          if (typeof v === "string" && /email=|%40|@/i.test(v)) props[key] = v.split("?")[0];
        }
        return event;
      },
    });

    // Any element with data-track="name" sends cta_clicked {cta: name, page}.
    document.addEventListener(
      "click",
      (e) => {
        const el = (e.target as Element | null)?.closest?.("[data-track]");
        if (!el) return;
        track("cta_clicked", {
          cta: el.getAttribute("data-track") ?? "",
          page: window.location.pathname,
          href: el.getAttribute("href") ?? undefined,
        });
      },
      { capture: true },
    );
  } catch {
    // Analytics must never break the page.
  }
}
