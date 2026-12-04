import Image from "next/image";
import { Eyebrow } from "@/components/ui/primitives";

const cards = [
  { src: "/images/runner-avenue.jpg", alt: "A man running along a tree-lined avenue", pos: "object-[center_40%]", title: "Known, not numbered", body: "Care that remembers who you are and what you're working towards." },
  { src: "/images/smile.jpg", alt: "A smiling woman in activewear with her hands together", pos: "object-[center_20%]", title: "Built around your life", body: "Effortless, private and on your terms. No waiting rooms." },
  { src: "/images/hands.jpg", alt: "Two older hands holding each other, in black and white", pos: "object-center", title: "For the people you love", body: "Because the best years are the ones you share." },
];

export function Membership() {
  return (
    <section id="membership" className="border-y border-edge bg-paper">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-14 px-6 py-24 md:px-10 md:py-[120px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[760px] flex-col gap-4">
            <Eyebrow>The membership</Eyebrow>
            <h2 className="m-0 font-serif text-[clamp(40px,4.6vw,68px)] leading-[1.02] font-normal tracking-[-0.015em]">
              Attention, <em>not appointments.</em>
            </h2>
          </div>
          <a href="#join" className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-ink px-[26px] text-[15px] font-medium text-ivory no-underline">
            Join the waitlist <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {cards.map((c) => (
            <div key={c.title} className="flex flex-col overflow-hidden rounded-3xl border border-edge bg-white">
              <div className="relative h-[300px]">
                <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1000px) 33vw, 100vw" className={`object-cover ${c.pos}`} />
              </div>
              <div className="flex flex-col gap-2 p-7">
                <span className="font-serif text-[30px] leading-[1.05]">{c.title}</span>
                <span className="text-base leading-[1.55] text-body">{c.body}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
