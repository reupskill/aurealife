"use client";
import type { ReactNode } from "react";
import type { usePricing } from "@/lib/canvas";

export function CurrencyPicker({ currencies }: { currencies: ReturnType<typeof usePricing>["currencies"] }) {
  return (
    <div role="group" aria-label="Choose your currency" className="seg">
      {currencies.map((c) => (
        <button key={c.code} type="button" aria-pressed={c.pressed} onClick={c.pick}>{c.code}</button>
      ))}
    </div>
  );
}

/** The daily figure, always with the yearly price beside it. */
export function PriceBlock({ pricing, children }: { pricing: ReturnType<typeof usePricing>; children?: ReactNode }) {
  const { price, perDay, currencies } = pricing;
  return (
    <div className="stack">
      <p className="lede">Membership from about</p>
      <p className="price">{perDay} <small>a day</small></p>
      <p className="d3">{price} for the whole year, paid once.</p>
      <CurrencyPicker currencies={currencies} />
      {children}
    </div>
  );
}
