import Image from "next/image";
import { Eyebrow } from "@/components/ui/primitives";

const areas = [
  { name: "Heart", good: true },
  { name: "Metabolism", good: false },
  { name: "Hormones", good: true },
  { name: "Energy", good: false },
  { name: "Immunity", good: true },
];

/** App dashboard mockup. All values are illustrative sample data. */
function Dashboard() {
  return (
    <div
      role="img"
      aria-label="The Aurea app dashboard: 124 data points read, with a summary for each area of the body. Sample data."
      className="absolute top-10 right-1/2 h-[520px] w-[260px] translate-x-1/2 rounded-[40px] bg-ink p-[9px] shadow-[0_40px_80px_rgba(0,0,0,0.4)] sm:right-12 sm:translate-x-0"
    >
      <div className="flex h-full flex-col gap-3 rounded-[32px] bg-paper px-[18px] pt-6 pb-[18px] text-ink">
        <div className="flex items-baseline justify-between">
          <span className="text-xs text-dim">Good morning, Amara</span>
          <span className="text-[10px] tracking-[0.1em] text-dim">SAMPLE</span>
        </div>
        <div className="flex items-center justify-between gap-2.5 rounded-[18px] bg-teal p-4 text-ivory">
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] text-mint-soft">Your biology</span>
            <span className="font-serif text-[46px] leading-[0.95]">124</span>
            <span className="text-[11px] text-mint-soft">data points read</span>
          </div>
          <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(246,242,234,0.25)" strokeWidth="6" />
            <circle cx="32" cy="32" r="26" fill="none" stroke="#F6F2EA" strokeWidth="6" strokeLinecap="round" strokeDasharray="140 164" transform="rotate(-90 32 32)" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col rounded-[14px] border border-hair bg-white px-3 py-2.5">
            <span className="font-serif text-2xl leading-none text-good">112</span>
            <span className="text-[11px] text-muted">In range</span>
          </div>
          <div className="flex flex-col rounded-[14px] border border-hair bg-white px-3 py-2.5">
            <span className="font-serif text-2xl leading-none text-watch">12</span>
            <span className="text-[11px] text-muted">To watch</span>
          </div>
        </div>
        <div className="flex flex-col rounded-2xl border border-hair bg-white px-3.5 py-0.5">
          {areas.map((a, i) => (
            <div key={a.name} className={`flex items-center justify-between py-[11px] text-[13px] ${i ? "border-t border-hair" : ""}`}>
              <span>{a.name}</span>
              <span className={`rounded-full px-2.5 py-[3px] text-[11px] font-medium ${a.good ? "bg-good-bg text-good" : "bg-watch-bg text-watch"}`}>
                {a.good ? "In range" : "Watch"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MemberApp() {
  return (
    <section className="bg-ink text-ivory">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-[72px] px-6 py-24 md:px-10 md:py-[120px]">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6">
          <Eyebrow tone="mint">For members</Eyebrow>
          <h2 className="m-0 font-serif text-[clamp(40px,4.6vw,68px)] leading-[1.02] font-normal tracking-[-0.015em]">
            Your health, in one <em className="text-mint">quiet</em> place.
          </h2>
          <p className="m-0 max-w-[440px] text-lg leading-[1.55] text-[#B9C4C2]">
            Everything your body is telling you, on one calm dashboard. Clear answers, gentle guidance and progress you can see.
          </p>
          <a href="#join" className="inline-flex min-h-[52px] items-center gap-2.5 self-start rounded-full bg-ivory px-[26px] text-[15px] font-medium text-ink no-underline">
            Request early access <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="relative h-[600px] min-w-0 flex-[1_1_520px] overflow-hidden rounded-[28px]">
          <Image src="/images/calm-home.jpg" alt="A woman resting at home in a calm, plant-filled room" fill sizes="(min-width: 1100px) 50vw, 100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,30,34,0.55),rgba(14,30,34,0.1))]" />
          <Dashboard />
        </div>
      </div>
    </section>
  );
}
