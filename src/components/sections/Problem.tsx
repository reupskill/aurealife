import { Eyebrow } from "@/components/ui/primitives";

const points = [
  { n: "i.", title: "Built for sickness", body: "Most healthcare waits until you're unwell, then races to catch up." },
  { n: "ii.", title: "Seen in fragments", body: "A rushed appointment here, a single test there. No one ever sees the whole picture of you." },
  { n: "iii.", title: "Silent until it isn't", body: "What shortens lives rarely announces itself. You feel fine, until one day you don't." },
];

export function Problem() {
  return (
    <section className="border-y border-edge bg-paper">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-16 px-6 py-24 md:px-10 md:py-[120px]">
        <div className="flex max-w-[900px] flex-col gap-[18px]">
          <Eyebrow tone="amber">The problem</Eyebrow>
          <h2 className="m-0 font-serif text-[clamp(44px,5.4vw,80px)] leading-none font-normal tracking-[-0.02em]">
            We only look when something feels wrong. <em className="text-amber">By then, years have passed.</em>
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-10">
          {points.map((p) => (
            <div key={p.n} className="flex flex-col gap-3.5 border-t border-rule pt-9 pr-8 pb-8">
              <span className="font-serif text-[22px] text-amber">{p.n}</span>
              <span className="font-serif text-[34px] leading-[1.05]">{p.title}</span>
              <span className="max-w-[340px] text-base leading-[1.6] text-body">{p.body}</span>
            </div>
          ))}
        </div>
        <p className="m-0 font-serif text-[clamp(30px,3.2vw,44px)] leading-[1.1]">
          Aurea was created to change that. <em className="text-teal">Quietly, and for good.</em>
        </p>
      </div>
    </section>
  );
}
