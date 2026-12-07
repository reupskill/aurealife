/**
 * Waitlist sign-up.
 *
 * Forwards each sign-up as JSON to WAITLIST_WEBHOOK_URL (set in Vercel →
 * Settings → Environment Variables). Any endpoint that accepts a JSON POST
 * works: a Google Apps Script web app that appends to a Sheet, Zapier, Make,
 * a CRM webhook, etc.
 *
 * If the variable is not set, or the endpoint fails, this returns an error so
 * the form never tells a visitor they joined when nothing was saved.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
    // Optional extra fields from lead forms (quiz score, organisation, team size...).
    // Only short strings with known keys are kept.
    if (body.details && typeof body.details === "object") {
      for (const key of ["name", "organisation", "teamSize", "orgType", "role", "audience", "score", "band", "relation"]) {
        const v = (body.details as Record<string, unknown>)[key];
        if (v != null && String(v).trim()) details[key] = String(v).trim().slice(0, 120);
      }
    }
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (company) return Response.json({ ok: true });

  if (!EMAIL.test(email) || email.length > 254) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhook) {
    console.error("WAITLIST_WEBHOOK_URL is not set; waitlist sign-up was not saved.");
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

  return Response.json({ ok: true });
}
