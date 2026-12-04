import type { ReactNode } from "react";

const tones = { teal: "text-teal", amber: "text-amber", mint: "text-mint", mintSoft: "text-mint-soft" };

export function Eyebrow({ children, tone = "teal" }: { children: ReactNode; tone?: keyof typeof tones }) {
  return <span className={`text-xs font-semibold tracking-[0.18em] uppercase ${tones[tone]}`}>{children}</span>;
}

export function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`m-0 font-serif text-[clamp(40px,4.4vw,64px)] leading-[1.02] font-normal tracking-[-0.015em] ${className}`}>
      {children}
    </h2>
  );
}
