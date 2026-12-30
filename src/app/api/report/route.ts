import { createHmac, timingSafeEqual } from "node:crypto";
import { cleanAnswers, report } from "@/lib/check";
import { toPhone } from "@/lib/phone";
import { addToWaitlist, brevoConfigured, cancelEmail, removeContact, sendEmail } from "@/lib/server/brevo";
import { captureServerEvent } from "@/lib/server/analytics";
import { reportEmail } from "@/lib/server/reportEmail";
import { reportPdf } from "@/lib/server/reportPdf";

/**
 * The end of the Healthy Years Check: joins the waitlist and emails the report.
 *
 * - The report is worked out again here from the answers. Nothing the browser says about the result is trusted.
 * - The person goes straight onto the waitlist: finishing the check is the sign-up, so there is no confirmation email.
 * - The email is held for HOLD minutes, so a mistyped address can be changed before anything is sent.
 * - `token` proves that this browser made the first request. It is needed to change the address or send again.
 * - Answers are health data. They are never logged, never sent to analytics and never saved on the contact in Brevo:
 *   they exist only in the attached PDF and its hidden copy to the team.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HOLD = 2;
const MAX_SENDS = 4;

type Ticket = { email: string; isNew: boolean; id: string; n: number };

const sign = (s: string) => createHmac("sha256", `report:${process.env.BREVO_API_KEY}`).update(s).digest("base64url");
function seal(t: Ticket) {
  const body = Buffer.from(JSON.stringify(t)).toString("base64url");
  return `${body}.${sign(body)}`;
}
function open(token: unknown): Ticket | null {
  const [body, mac] = String(token).split(".");
  if (!body || !mac) return null;
  const a = Buffer.from(mac), b = Buffer.from(sign(body));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try { return JSON.parse(Buffer.from(body, "base64url").toString()); } catch { return null; }
}

// A light brake on repeated sends. Each server keeps its own count, so it slows abuse without being a guarantee.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 600_000);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > 12;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (body.company) return Response.json({ ok: true, sent: true });

  const email = String(body.email ?? "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return fail("That email doesn't look right. Could you check it?", 400);
  const phone = toPhone(String(body.phone ?? ""));
  if (!phone) return fail("That phone number doesn't look right. Could you check it?", 400);
  const answers = cleanAnswers(body.answers);
  if (!answers) return fail("Some answers are missing. Please go back and check them.", 400);

  if (!brevoConfigured()) {
    console.error("BREVO_API_KEY is not set; the report was not sent.");
    return fail("We can't send reports just yet. Please try again soon.", 503);
  }
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return fail("Please wait a few minutes and try again.", 429);

  const before = body.token ? open(body.token) : null;
  if (body.token && !before) return fail("Something went wrong. Please try again.", 400);
  if (before && before.n >= MAX_SENDS) return fail("We've sent it a few times now. Write to hello@aurealife.co and we'll help.", 429);

  const r = report(answers);
  const country = request.headers.get("x-vercel-ip-country") ?? undefined;
  const utm: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign"]) if (body[k]) utm[k] = String(body[k]).trim().slice(0, 120);

  let isNew = before?.isNew ?? false;
  const moved = !before || before.email !== email;
  try {
    if (moved) isNew = await addToWaitlist({ email, source: "health-check", details: { name: r.name, phone, ...utm }, country });
  } catch (err) {
    console.error("Brevo sign-up from the check failed:", err instanceof Error ? err.message : "unknown");
    return fail("Something went wrong. Please try again.", 502);
  }
  if (!before) captureServerEvent(request, "waitlist_signup", { source: "health-check", country, ...utm });

  try {
    const pdf = await reportPdf(r, answers);
    const id = await sendEmail({
      to: email,
      name: r.name,
      ...reportEmail(r),
      attachment: { name: "aurea-health-today.pdf", content: pdf.toString("base64") },
      // "Send it again" goes now. A first send, or a new address, is held so it can still be changed.
      at: moved ? new Date(Date.now() + HOLD * 60_000) : undefined,
    });
    // Only now is it safe to stop the old one: the new report is on its way.
    if (before && moved) {
      if (before.id) await cancelEmail(before.id);
      if (before.isNew) await removeContact(before.email);
    }
    captureServerEvent(request, "health_report_sent", { again: Boolean(before) });
    return Response.json({ ok: true, sent: true, token: seal({ email, isNew, id, n: (before?.n ?? 0) + 1 }) });
  } catch (err) {
    console.error("The health report could not be sent:", err instanceof Error ? err.message : "unknown");
    return Response.json({ ok: true, sent: false, token: seal(before ?? { email, isNew, id: "", n: 0 }) });
  }
}
