import { site, talkHref } from "@/lib/site";
import { HURT_YOURSELF, type Report } from "@/lib/check";

/* The email that carries the report. No results in the email itself: they are only in the attached PDF. */

const esc = (t: string) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const FONT = "font-family:'Host Grotesk',-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
const BASE = `https://www.${site.domain}`;

const button = (href: string, label: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="#ffc247" style="border-radius:10px"><a href="${esc(href)}" style="display:block;padding:14px 20px;${FONT}font-size:15px;font-weight:500;color:#14211f;text-decoration:none">${label}</a></td></tr></table>`;

export function reportEmail(r: Report) {
  const name = esc(r.name);
  const talk = talkHref();
  const about = "It explains what each reading means, how we worked out your body age, and where to start. Give it ten quiet minutes.";
  // Low mood: support comes first and nothing is sold.
  const support = r.mode === "support";
  const wait = support
    ? `<p style="margin:0 0 6px;font-weight:500">You don&#39;t have to carry this alone</p><p style="margin:0 0 14px;color:#46544f;font-size:14px">A doctor or a counsellor can help, and so can a free support line near you.</p>${button("https://findahelpline.com", "Find a support line")}<p style="margin:14px 0 0;color:#46544f;font-size:13px">${esc(HURT_YOURSELF)}</p>`
    : `<p style="margin:0 0 6px;font-weight:500">You&#39;re on the waitlist too</p><p style="margin:0 0 14px;color:#46544f;font-size:14px">We&#39;ll let you know when it&#39;s your turn.${site.earlyPlace ? " Would you like to start sooner?" : ""}</p>${
        site.earlyPlace
          ? `${button(`${BASE}/priority`, "Move up the waitlist")}<p style="margin:14px 0 0;text-align:center"><a href="${esc(talk)}" style="color:#0b5d55;font-weight:500;text-decoration:none">Talk to us to find out more</a></p>`
          : button(talk, "Talk to us to find out more")
      }`;
  // The promise card, on the loved ones page. Not offered when someone is low.
  const pledge = support ? "" : `<p style="margin:18px 0 0;text-align:center;font-size:14px;color:#46544f">Then make a promise, to yourself or someone you love. <a href="${BASE}/loved-ones#promise" style="color:#0b5d55;font-weight:500;text-decoration:none">Make your promise</a></p>`;
  const leave = `mailto:${site.concierge.email}?subject=${encodeURIComponent("Please take me off the waitlist")}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body style="margin:0;background:#ffffff;color:#14211f;${FONT}font-size:15px;line-height:1.55">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td><img src="${BASE}/email/report-${r.sex}.jpg" width="600" alt="aurea" style="display:block;width:100%;height:auto;border:0"></td></tr>
<tr><td style="padding:28px 24px 32px">
<h1 style="margin:0 0 12px;font-size:25px;line-height:1.2;font-weight:400;letter-spacing:-.02em">Your report is here, ${name}.</h1>
<p style="margin:0 0 20px;color:#33413d">${about}</p>
<div style="background:#edf2f1;border-radius:12px;padding:18px 20px">${wait}</div>${pledge}
<p style="margin:24px 0 0;font-size:12.5px;color:#62706d">The report is based only on what you told us. It isn&#39;t a diagnosis. If you feel unwell, see a doctor.</p>
<p style="margin:10px 0 0;font-size:12.5px;color:#62706d">Aurea Life Science Limited. <a href="${BASE}/privacy" style="color:#62706d">Privacy Notice</a>. <a href="${esc(leave)}" style="color:#62706d">Leave the waitlist</a></p>
</td></tr></table></td></tr></table></body></html>`;
  const text = [
    `Your report is here, ${r.name}.`,
    `${about} It's attached.`,
    support
      ? `You don't have to carry this alone. A doctor or a counsellor can help, and so can a free support line near you: https://findahelpline.com\n${HURT_YOURSELF}`
      : `You're on the waitlist too. We'll let you know when it's your turn.${site.earlyPlace ? ` Would you like to start sooner? ${BASE}/priority` : ""}\nTalk to us to find out more: ${site.concierge.email}`,
    ...(support ? [] : [`Then make a promise, to yourself or someone you love: ${BASE}/loved-ones#promise`]),
    "The report is based only on what you told us. It isn't a diagnosis. If you feel unwell, see a doctor.",
    `To leave the waitlist, write to ${site.concierge.email}.`,
  ].join("\n\n");
  return { subject: `${r.name}, here's how you are today`, html, text };
}
