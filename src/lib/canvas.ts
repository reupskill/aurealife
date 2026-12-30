"use client";

import { useState, type FormEvent } from "react";
import { track } from "./analytics";

/** Campaign tags from the page address, kept with each sign-up. */
export function utm() {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
    const v = q.get(k);
    if (v) out[k] = v.slice(0, 100);
  }
  return out;
}

/** Name, who they are joining for and how they heard about us, if given. */
function heard(data: FormData) {
  const out: Record<string, string> = {};
  for (const k of ["name", "relation", "heardAbout", "heardAboutDetail"]) {
    const v = String(data.get(k) || "").trim();
    if (v) out[k] = v.slice(0, 120);
  }
  return out;
}

/** Waitlist sign-up shared by every form on the site. Posts to /api/waitlist. */
export function useWaitlist(source: string) {
  const [joined, setJoined] = useState(false);
  const [confirm, setConfirm] = useState(true);
  const [error, setError] = useState("");

  async function join(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), company: data.get("company"), source, details: heard(data), ...utm() }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      // False when they were already on the list, so there's nothing new to confirm.
      setConfirm(body.confirm !== false);
      track("lead_form_submitted", { form: "waitlist", source, new: body.confirm !== false });
      setJoined(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return { joined, confirm, join, error };
}

const PRICES = { NGN: "₦300,000", USD: "$215", GBP: "£170" } as const;
/** The yearly price divided by 365. Always show it with the yearly price and "paid once a year" close by. */
const PER_DAY = {
  NGN: "₦822",
  USD: "$0.59",
  GBP: "£0.47",
} as const;
/** One private consultation, before tests. General consultations at three leading Lagos hospitals were reported at
 *  ₦20,000 to ₦25,000 in late 2025; dollars and pounds use the same rates as the membership price. */
export const VISIT_NUM: Record<"NGN" | "USD" | "GBP", number> = { NGN: 25000, USD: 18, GBP: 14 };
const VISIT = { NGN: "₦25,000", USD: "$18", GBP: "£14" } as const;
/** For answers that always speak in naira. */
export const NAIRA = { price: PRICES.NGN, perDay: PER_DAY.NGN, visit: VISIT.NGN } as const;
export type Currency = keyof typeof PRICES;
export const PRICE_NUM: Record<Currency, number> = { NGN: 300000, USD: 215, GBP: 170 };

/** Whole units, except small dollar and pound amounts, which keep their pence and cents. */
export function formatPrice(cur: Currency, n: number) {
  const digits = cur !== "NGN" && n < 10 ? 2 : 0;
  return new Intl.NumberFormat(cur === "NGN" ? "en-NG" : cur === "GBP" ? "en-GB" : "en-US", { style: "currency", currency: cur, currencyDisplay: "narrowSymbol", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
}

/** Membership price in the visitor's chosen currency (set in naira at ₦300,000 a year; dollars and pounds are rounded conversions at December 2026 rates, about ₦1,397 to $1). */
export function usePricing() {
  const [cur, setCur] = useState<Currency>("NGN");
  const currencies = (Object.keys(PRICES) as Currency[]).map((code) => ({
    code,
    pressed: code === cur,
    pick: () => setCur(code),
  }));
  return { price: PRICES[cur], perDay: PER_DAY[cur], visit: VISIT[cur], currencies, code: cur };
}
