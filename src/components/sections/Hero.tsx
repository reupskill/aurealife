import Image from "next/image";
import { Logo } from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/primitives";
import { WaitlistForm } from "@/components/WaitlistForm";

const nav = [
  { href: "#approach", label: "Our approach" },
  { href: "#biology", label: "Your biology" },
  { href: "#membership", label: "Membership" },
  { href: "#faq", label: "FAQ" },
];

const pillars = [
  { label: "Personal to you", icon: <><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></> },
  { label: "Grounded in science", icon: <><path d="M9 3h6" /><path d="M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3L14 9V3" /></> },
  { label: "Private by design", icon: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></> },
];

export function Hero() {
  return (
    <>
      <nav aria-label="Main" className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-10">
        <Logo />
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hidden text-[15px] text-soft no-underline hover:text-ink md:inline">
              {n.label}
            </a>
          ))}
          <a href="#join" className="inline-flex min-h-[46px] items-center rounded-full bg-ink px-[22px] text-sm font-medium text-ivory no-underline">
            Join the waitlist
          </a>
        </div>
      </nav>

      <header id="top" className="mx-auto flex max-w-[1320px] flex-wrap items-stretch gap-14 px-6 pt-8 pb-24 md:px-10">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center gap-7 py-6">
          <Eyebrow>A private membership · By invitation</Eyebrow>
          <h1 className="m-0 font-serif text-[clamp(56px,6.6vw,96px)] leading-[0.98] font-normal tracking-[-0.02em]">
            Know what your body is <em className="text-teal">telling&nbsp;you.</em>
          </h1>
          <p className="m-0 max-w-[480px] text-[19px] leading-[1.55] text-body">
            A private health membership for people who intend to live long, and live well. Opening soon, by invitation.
          </p>
          <WaitlistForm source="hero" />
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-7 gap-y-3 border-t border-edge p-0 pt-6">
            {pillars.map((p) => (
              <li key={p.label} className="inline-flex items-center gap-2 text-sm text-soft">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {p.icon}
                </svg>
                {p.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[520px] min-w-0 flex-[1_1_520px] overflow-hidden rounded-[28px] md:min-h-[640px]">
          <Image
            src="/images/hero.jpg"
            alt="A woman in her sixties stretching outdoors in warm morning light"
            fill
            priority
            sizes="(min-width: 1100px) 50vw, 100vw"
            className="object-cover object-[center_30%]"
          />
          <div className="absolute bottom-6 left-6 flex w-[280px] max-w-[calc(100%-48px)] flex-col gap-2.5 rounded-[20px] bg-white/95 p-[22px] shadow-[0_20px_50px_rgba(14,30,34,0.18)] backdrop-blur-md">
            <Eyebrow>Founding membership</Eyebrow>
            <span className="font-serif text-[30px] leading-[1.05]">
              By invitation.
              <br />
              <em className="text-teal">Limited places.</em>
            </span>
          </div>
        </div>
      </header>
    </>
  );
}
