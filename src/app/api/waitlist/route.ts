import { brevoConfigured, saveHeardAbout, saveLead } from "@/lib/server/brevo";
import { HEARD_OPTIONS } from "@/lib/heard";
import { captureServerEvent } from "@/lib/server/analytics";

/**
 * Waitlist sign-up.
 *
 * Saves each sign-up to Brevo when BREVO_API_KEY is set (see src/lib/server/brevo.ts):
 * new people get a confirmation email and join the "Aurea Waitlist" list once they
 * confirm. Otherwise it forwards the sign-up as JSON to WAITLIST_WEBHOOK_URL, if set.
 *
 * If neither is set, or saving fails, this returns an error so the form never tells
 * a visitor they joined when nothing was saved.
 *
 * The Healthy Years Check signs people up through /api/report instead.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Optional extra fields from lead forms. Only short strings with these keys are kept;
// anything else (e.g. individual quiz answers) is dropped.
const DETAIL_KEYS = [
  "name",
  "organisation",
  "teamSize",
  "orgType",
  "role",
  "audience",
  "relation",
  "heardAbout",
  "heardAboutDetail",
  "utm_source",
  "utm_medium",
  "utm_campaign",
];

export async function POST(request: Request) {
  let email = "";
  let source = "";
  let company = "";
  const details: Record<string, string> = {};
  try {
    const body = await request.json();
    email = String(body.email ?? "").trim().toLowerCase();
    source = String(body.source ?? "").slice(0, 40);
    company = String(body.company ?? "");
    if (body.details && typeof body.details === "object") {
      for (const key of DETAIL_KEYS) {
        const v = (body.details as Record<string, unknown>)[key];
        if (v != null && String(v).trim()) details[key] = String(v).trim().slice(0, 120);
      }
    }
    // UTM tags are sent at the top level of the body.
    for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = body[key];
      if (v != null && String(v).trim()) details[key] = String(v).trim().slice(0, 120);
    }
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (company) return Response.json({ ok: true });

  if (!EMAIL.test(email) || email.length > 254) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (brevoConfigured()) {
    try {
      const country = request.headers.get("x-vercel-ip-country") ?? undefined;
      const result = await saveLead({ email, source, details, country });
      signupEvent(request, source, details, country);
      return Response.json({ ok: true, confirm: result === "confirmation_sent" });
    } catch (err) {
      console.error("Brevo waitlist sign-up failed:", err);
      return Response.json({ error: "Something went wrong. Please try again." }, { status: 502 });
    }
  }

  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhook) {
    console.error("Neither BREVO_API_KEY nor WAITLIST_WEBHOOK_URL is set; waitlist sign-up was not saved.");
    return Response.json({ error: "The waitlist isn't open just yet. Please try again soon." }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source, ...details, joinedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("Waitlist webhook failed:", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }

  signupEvent(request, source, details);
  return Response.json({ ok: true });
}

/** "How did you hear about us?", asked once someone has joined. */
export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase();
  const heard = String(body?.heardAbout ?? "").trim();
  if (!EMAIL.test(email) || email.length > 254 || !HEARD_OPTIONS.includes(heard)) return Response.json({ error: "Invalid request." }, { status: 400 });
  captureServerEvent(request, "waitlist_heard_about", { heard_about: heard });
  if (brevoConfigured()) {
    try {
      await saveHeardAbout(email, heard);
    } catch (err) {
      console.error(err instanceof Error ? err.message : "Brevo update failed");
    }
  }
  return Response.json({ ok: true });
}

// Analytics: who signed up from where. No email, phone, name, organisation or quiz answers.
function signupEvent(request: Request, source: string, details: Record<string, string>, country?: string) {
  captureServerEvent(request, "waitlist_signup", {
    source: source || "unknown",
    audience: details.audience,
    heard_about: details.heardAbout,
    org_type: details.orgType,
    team_size: details.teamSize,
    country,
    utm_source: details.utm_source,
    utm_medium: details.utm_medium,
    utm_campaign: details.utm_campaign,
  });
}
