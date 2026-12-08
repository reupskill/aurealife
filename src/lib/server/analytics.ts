import { after } from "next/server";

/**
 * Server-side PostHog events (e.g. a confirmed waitlist sign-up), sent after the
 * response so visitors never wait on analytics.
 *
 * If the visitor accepted cookies, the event joins their browser session (so funnels
 * work); otherwise it is sent with a throwaway ID and no person profile.
 * Never pass emails, names or quiz answers in props.
 */
const TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const HOST = "https://eu.i.posthog.com";

function distinctIdFrom(request: Request): string | null {
  if (!TOKEN) return null;
  const cookie = request.headers.get("cookie") ?? "";
  const name = `ph_${TOKEN}_posthog=`;
  const part = cookie.split(/;\s*/).find((c) => c.startsWith(name));
  if (!part) return null;
  try {
    const id = JSON.parse(decodeURIComponent(part.slice(name.length)))?.distinct_id;
    return typeof id === "string" && id ? id : null;
  } catch {
    return null;
  }
}

export function captureServerEvent(
  request: Request,
  event: string,
  props: Record<string, string | number | boolean | undefined>,
) {
  if (!TOKEN) return;
  const known = distinctIdFrom(request);
  const body = {
    api_key: TOKEN,
    event,
    distinct_id: known ?? crypto.randomUUID(),
    properties: {
      ...props,
      $process_person_profile: false,
      $lib: "aurea-server",
      $current_url: request.headers.get("referer")?.split("?")[0],
    },
    timestamp: new Date().toISOString(),
  };
  after(async () => {
    try {
      await fetch(`${HOST}/i/v0/e/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch (err) {
      console.error("PostHog server event failed:", err);
    }
  });
}
