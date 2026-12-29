/**
 * Brevo (formerly Sendinblue) client for waitlist sign-ups. Server-only.
 *
 * Env vars (Vercel → Settings → Environment Variables):
 *   BREVO_API_KEY          API key from Brevo → Settings → SMTP & API (secret)
 *   BREVO_LIST_ID          "Aurea Waitlist" list ID (3)
 *   BREVO_DOI_TEMPLATE_ID  double opt-in confirmation template ID (1)
 *   WAITLIST_CONFIRM_URL   where the confirm button lands (default https://aurealife.co/?confirmed=1)
 *
 * New contacts get a confirmation email and only join the list once they click it
 * (double opt-in, the consent record for NDPA/GDPR). Contacts already on the list
 * just have their fields updated, with no second email.
 */
const API = "https://api.brevo.com/v3";

export type Lead = {
  email: string;
  source: string;
  details: Record<string, string>;
  country?: string;
};

export type BrevoAttributes = Record<string, string | number>;

/** Consent wording version shown on the forms when this was written. Bump when the wording changes. */
export const CONSENT_VERSION = "waitlist-2026-12";
/** The Healthy Years Check form also covers calls and messages, so its wording has its own version. */
export const CHECK_CONSENT_VERSION = "health-check-2026-12";

const FAMILY = new Set(["for-family", "family-guide"]);
const EMPLOYER = new Set(["employers", "employer-brief", "for-employers"]);

export function audienceFor(source: string): "Individual" | "Family" | "Employer" {
  if (FAMILY.has(source)) return "Family";
  if (EMPLOYER.has(source)) return "Employer";
  return "Individual";
}

/** Maps a website lead to Brevo contact attributes. Empty values are left out. */
export function toAttributes(lead: Lead, now = new Date()): BrevoAttributes {
  const d = lead.details;
  const today = now.toISOString().slice(0, 10);
  const attrs: BrevoAttributes = {
    SIGNUP_SOURCE: lead.source || "unknown",
    AUDIENCE: audienceFor(lead.source),
    SIGNUP_DATE: today,
    CONSENT_DATE: today,
    CONSENT_VERSION: lead.source === "health-check" ? CHECK_CONSENT_VERSION : CONSENT_VERSION,
  };

  if (d.name) {
    const [first, ...rest] = d.name.trim().split(/\s+/);
    attrs.FIRSTNAME = first;
    if (rest.length) attrs.LASTNAME = rest.join(" ");
  }
  const text: Record<string, string> = {
    phone: "PHONE",
    relation: "BUYING_FOR",
    organisation: "ORGANISATION",
    orgType: "ORG_TYPE",
    teamSize: "TEAM_SIZE",
    role: "JOB_TITLE",
    band: "CHECK_BAND",
    heardAbout: "HEARD_ABOUT",
    heardAboutDetail: "HEARD_ABOUT_DETAIL",
    utm_source: "UTM_SOURCE",
    utm_medium: "UTM_MEDIUM",
    utm_campaign: "UTM_CAMPAIGN",
  };
  for (const [key, attr] of Object.entries(text)) if (d[key]) attrs[attr] = d[key];

  if (d.score) {
    const n = Number(d.score);
    if (Number.isFinite(n)) attrs.CHECK_SCORE = n;
  }
  if (lead.country && /^[A-Z]{2}$/.test(lead.country)) attrs.SIGNUP_COUNTRY = lead.country;
  return attrs;
}

export function brevoConfigured(): boolean {
  return Boolean(process.env.BREVO_API_KEY);
}

async function brevo(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${API}${path}`, {
    ...init,
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": process.env.BREVO_API_KEY ?? "",
      ...init.headers,
    },
    cache: "no-store",
  });
}

/**
 * Creates the PHONE text field in Brevo the first time it's needed. A plain text field, because Brevo's own SMS
 * field refuses a number that two people share. Brevo answers with an error if the field is already there, which is fine.
 */
let phoneField = false;
async function ensurePhoneField() {
  if (phoneField) return;
  try {
    const res = await brevo("/contacts/attributes/normal/PHONE", { method: "POST", body: JSON.stringify({ type: "text" }) });
    phoneField = res.ok || res.status === 400;
  } catch (err) {
    console.error("Brevo PHONE field check failed:", err);
  }
}

/** Adds or updates a waitlist contact. Throws if Brevo did not save it. */
export async function saveLead(lead: Lead): Promise<"confirmation_sent" | "updated"> {
  const listId = Number(process.env.BREVO_LIST_ID ?? 3);
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID ?? 1);
  const redirectionUrl = process.env.WAITLIST_CONFIRM_URL || "https://aurealife.co/?confirmed=1";
  const attributes = toAttributes(lead);
  if (attributes.PHONE) await ensurePhoneField();
  const id = encodeURIComponent(lead.email);

  // Already confirmed and on the list: update fields only, don't send another confirmation.
  const existing = await brevo(`/contacts/${id}`);
  if (existing.ok) {
    const contact = (await existing.json()) as { listIds?: number[] };
    if (contact.listIds?.includes(listId)) {
      // Keep the original sign-up and consent dates.
      const update = { ...attributes };
      delete update.SIGNUP_DATE;
      // A phone number comes with new consent wording, so that consent is recorded.
      if (!attributes.PHONE) {
        delete update.CONSENT_DATE;
        delete update.CONSENT_VERSION;
      }
      const res = await brevo(`/contacts/${id}`, { method: "PUT", body: JSON.stringify({ attributes: update }) });
      if (!res.ok) throw new Error(`Brevo update failed: ${res.status} ${await res.text()}`);
      return "updated";
    }
  } else if (existing.status !== 404) {
    throw new Error(`Brevo lookup failed: ${existing.status} ${await existing.text()}`);
  }

  const res = await brevo("/contacts/doubleOptinConfirmation", {
    method: "POST",
    body: JSON.stringify({ email: lead.email, attributes, includeListIds: [listId], templateId, redirectionUrl }),
  });
  if (!res.ok) throw new Error(`Brevo double opt-in failed: ${res.status} ${await res.text()}`);
  return "confirmation_sent";
}
