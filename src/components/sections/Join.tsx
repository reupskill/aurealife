import Image from "next/image";
import { LogoMark } from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/primitives";
import { WaitlistForm } from "@/components/WaitlistForm";
import { site } from "@/lib/site";

export function Join() {
  return (
    <>
      <section id="join" className="px-6 pb-24 md:px-10 md:pb-[120px]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-stretch overflow-hidden rounded-[32px] bg-teal text-ivory">
          <div className="relative min-h-[320px] min-w-0 flex-[1_1_420px] md:min-h-[460px]">
            <Image src="/images/hero.jpg" alt="" fill sizes="(min-width: 1000px) 40vw, 100vw" className="object-cover object-[center_25%]" />
          </div>
          <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center gap-6 p-[clamp(32px,6vw,80px)]">
            <Eyebrow tone="mintSoft">Founding members</Eyebrow>
            <h2 className="m-0 font-serif text-[clamp(44px,5vw,72px)] leading-none font-normal">
              Be among the <em>first.</em>
            </h2>
            <p className="m-0 max-w-[440px] text-lg leading-[1.55] text-[#D6ECE7]">
              Join the waitlist for early access, founding-member benefits and first word when doors open.
            </p>
            <WaitlistForm tone="teal" source="closing" />
          </div>
        </div>
      </section>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-5 px-6 py-10 text-sm text-muted md:px-10">
          <div className="flex items-center gap-2.5 text-ink">
            <LogoMark size={24} />
            <span className="font-brand text-lg font-semibold tracking-[-0.02em]">aurea</span>
          </div>
          <span>
            {site.domain} · {site.handle}
          </span>
          <span>© 2026 Aurea Life Science Limited. Aurea does not replace emergency care.</span>
        </div>
      </footer>
    </>
  );
}
