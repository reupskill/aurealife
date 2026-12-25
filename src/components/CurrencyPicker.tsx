"use client";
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
