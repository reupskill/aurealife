"use client";

import { useState, type CSSProperties, type FormEvent } from "react";

/** Campaign tags from the page address, kept with each sign-up. */
function utm() {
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
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setJoined(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return { joined, join, error };
}

const PRICES = { USD: "$250", GBP: "£195", NGN: "₦346,000" } as const;
const PER_DAY = {
  USD: "Less than a dollar a day.",
  GBP: "Less than 55p a day.",
  NGN: "Under ₦950 a day.",
} as const;
export type Currency = keyof typeof PRICES;
export const PRICE_NUM: Record<Currency, number> = { USD: 250, GBP: 195, NGN: 346000 };

const base: CSSProperties = {
  minHeight: 44,
  minWidth: 64,
  padding: "0 18px",
  border: 0,
  borderRadius: 999,
  fontSize: 14,
  cursor: "pointer",
};

/** Membership price in the visitor's chosen currency (straight conversion of $250/yr at 5 Dec 2026 rates). */
export function usePricing(tone: "light" | "dark" = "light") {
  const [cur, setCur] = useState<Currency>("USD");
  const currencies = (Object.keys(PRICES) as Currency[]).map((code) => ({
    code,
    pressed: code === cur,
    style:
      code === cur
        ? tone === "dark"
          ? { ...base, background: "#F6F2EA", color: "#0E1E22", fontWeight: 600 }
          : { ...base, background: "#0E1E22", color: "#F6F2EA", fontWeight: 600 }
        : { ...base, background: "transparent", color: tone === "dark" ? "#F6F2EA" : "#3E4C4A", fontWeight: 500 },
    pick: () => setCur(code),
  }));
  return { price: PRICES[cur], perDay: PER_DAY[cur], currencies, code: cur };
}
