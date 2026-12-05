import Image from "next/image";
import { LogoMark } from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/primitives";
import { WaitlistForm } from "@/components/WaitlistForm";

const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Our approach", href: "#approach" },
      { label: "Your biology", href: "#biology" },
      { label: "Membership", href: "#membership" },
      { label: "Questions", href: "#faq" },
    ],
  },
  {
    heading: "Follow",
    links: [
      { label: "Instagram", href: "https://instagram.com/aurealife" },
      { label: "X", href: "https://x.com/aurealife" },
      { label: "Facebook", href: "https://facebook.com/aurealife" },
    ],
  },
  // TODO: add Privacy and Terms here once those pages exist.
  { heading: "Company", links: [{ label: "Contact", href: "#join" }] },
];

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
            <h2 className="m-0 font-serif text-[clamp(44px,5vw,72px)] leading-none">
              Be among the <em>first.</em>
            </h2>
            <p className="m-0 max-w-[440px] text-lg leading-[1.55] text-[#D6ECE7]">
              Join the waitlist for early access, founding-member benefits and first word when doors open.
            </p>
            <WaitlistForm tone="teal" source="closing" />
          </div>
        </div>
      </section>

      <footer className="border-t border-rule bg-paper">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-14 px-6 pt-[72px] pb-8 md:px-10">
          <div className="flex flex-wrap justify-between gap-12">
            <div className="flex max-w-[420px] flex-[1_1_340px] flex-col gap-5">
              <div className="flex items-center gap-2.5 text-ink">
                <LogoMark size={30} />
                <span className="font-brand text-[22px] font-semibold tracking-[-0.02em]">aurea</span>
              </div>
              <p className="m-0 font-serif text-2xl leading-tight">More healthy years of life.</p>
              <a href="#join" className="inline-flex min-h-[46px] items-center gap-2.5 self-start rounded-full bg-ink px-[22px] text-sm font-medium text-ivory no-underline">
                Join the waitlist <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="flex flex-wrap gap-x-[88px] gap-y-12">
              {footerColumns.map((col) => (
                <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-3.5">
                  <span className="text-xs font-semibold tracking-[0.18em] text-ink uppercase">{col.heading}</span>
                  {col.links.map((l) => (
                    <a key={l.label} href={l.href} className="text-[15px] text-soft no-underline hover:text-ink">
                      {l.label}
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-3 border-t border-rule pt-6 text-[13px] text-dim">
            <span>© 2026 Aurea Life Science Limited. All rights reserved.</span>
            <span>Aurea does not replace emergency care.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
