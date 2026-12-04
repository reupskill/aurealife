import Image from "next/image";
import { Eyebrow, Heading } from "@/components/ui/primitives";

const steps = [
  { n: "01", title: "See clearly", body: "A picture of your health more complete than you've ever had." },
  { n: "02", title: "Act early", body: "Know what matters for you, and what to do about it, before it becomes a problem." },
  { n: "03", title: "Live fully", body: "Feel the difference, and watch it show, year after year." },
];

export function Approach() {
  return (
    <section id="approach" className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-[72px] px-6 py-24 md:px-10 md:py-[120px]">
      <div className="relative h-[420px] min-w-0 flex-[1_1_480px] overflow-hidden rounded-[28px] md:h-[600px]">
        <Image src="/images/runner-park.jpg" alt="A man in his fifties running through a green park" fill sizes="(min-width: 1100px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-10">
        <div className="flex flex-col gap-4">
          <Eyebrow>The Aurea way</Eyebrow>
          <Heading>
            A clearer view of you. <em>Simpler than you&apos;d think.</em>
          </Heading>
        </div>
        <ol className="m-0 flex list-none flex-col border-b border-rule p-0">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-7 border-t border-rule py-7">
              <span className="w-12 flex-none font-serif text-[32px] text-teal">{s.n}</span>
              <div className="flex flex-col gap-1.5">
                <span className="text-xl font-medium">{s.title}</span>
                <span className="text-base leading-[1.55] text-body">{s.body}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
