import Image from "next/image";
import { Eyebrow } from "@/components/ui/primitives";

export function Purpose() {
  return (
    <section className="flex flex-wrap items-stretch bg-ink text-ivory">
      <div className="flex min-w-0 flex-[1_1_560px] flex-col justify-center gap-7 px-[clamp(24px,6vw,96px)] py-[clamp(64px,9vw,140px)]">
        <Eyebrow tone="mint">Why we exist</Eyebrow>
        <p className="m-0 font-serif text-[clamp(44px,5vw,76px)] leading-[1.02] tracking-[-0.015em]">
          We exist to give humanity <em className="text-mint">more healthy years</em> of life.
        </p>
        <p className="m-0 max-w-[460px] text-lg leading-[1.55] text-[#B9C4C2]">
          Not just a longer life. A fuller one: strong, sharp and present for the people and moments that matter.
        </p>
      </div>
      <div className="relative min-h-[480px] min-w-0 flex-[1_1_480px] md:min-h-[620px]">
        <Image
          src="/images/portrait.jpg"
          alt="Portrait of a smiling older woman in a patterned headscarf, in black and white"
          fill
          sizes="(min-width: 1100px) 50vw, 100vw"
          className="object-cover object-[center_25%]"
        />
      </div>
    </section>
  );
}
