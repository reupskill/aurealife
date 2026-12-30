/** Site-wide facts shown in more than one place. Keep these true. */
export const site = {
  /** Shown as "Join {waitlistCount} people already on the list". */
  waitlistCount: "over 2,000",
  /** How long the team expects people to wait. A forecast, never an average of past waits: nobody has been admitted yet. */
  freeWait: "about 6 months",
  earlyWait: "3 months or less",
  /** The optional ₦50,000 early place. Off on the live site (see next.config.ts). */
  earlyPlace: process.env.NEXT_PUBLIC_EARLY_PLACE === "on",
  /** Who people talk to about their report or an early place: a care manager, on WhatsApp or by email. Leave the number empty until the team gives one, for example "+234 800 000 0000". */
  concierge: { whatsapp: "", email: "hello@aurealife.co" },
  priceLine: "From about ₦822 a day. ₦300,000, paid once a year.",
  /** Distinct markers on the list sent to partner labs (v4.0, Dec 2026): about 147 lab markers and 13 measurements. */
  markerCount: "150+",
  domain: "aurealife.co",
  handle: "@aurealife",
};

/** Opens a WhatsApp chat with the team, or an email until there is a number. */
export function talkHref(hello = "Hello, I've just done the Healthy Years Check and I'd like to find out more.", subject = "I'd like to find out more", by?: "whatsapp" | "email") {
  const { whatsapp, email } = site.concierge;
  if (whatsapp && by !== "email") return `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(hello)}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(hello)}`;
}
