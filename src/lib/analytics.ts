import posthog from "posthog-js";

/**
 * Product analytics (PostHog). Safe to call anywhere on the client: it does
 * nothing until NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is set and PostHog has loaded.
 *
 * Privacy rules for event properties:
 * - never send an email, name, phone number or free text a visitor typed;
 * - never send Healthy Years Check answers, the score, the body age or anything in the report,
 *   not even which options were skipped. Question numbers are fine.
 * Any key in BLOCKED_KEYS is dropped before sending, as a safety net.
 */
export const POSTHOG_TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ?? "";

const BLOCKED_KEYS = /email|name|phone|answer|detail|message|organisation|company/i;

export type AnalyticsEvent =
  | "cta_clicked"
  | "health_check_started"
  | "health_check_question_answered"
  | "health_check_completed"
  | "lead_form_submitted"
  | "guide_requested"
  | "employer_brief_requested";

type Props = Record<string, string | number | boolean | null | undefined>;

export function clean(props: Props = {}): Props {
  const out: Props = {};
  for (const [k, v] of Object.entries(props)) {
    if (BLOCKED_KEYS.test(k)) continue;
    if (typeof v === "string" && v.includes("@")) continue;
    out[k] = typeof v === "string" ? v.slice(0, 80) : v;
  }
  return out;
}

export function track(event: AnalyticsEvent, props?: Props) {
  if (!POSTHOG_TOKEN || typeof window === "undefined") return;
  try {
    posthog.capture(event, clean(props));
  } catch {
    // Analytics must never break the page.
  }
}
