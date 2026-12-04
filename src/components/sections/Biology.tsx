import { Eyebrow } from "@/components/ui/primitives";

const tints = ["#0B5D55", "#0B5D55", "#12A28F", "#7FCFC2", "#BFE3DC"];
// Deterministic pseudo-random pattern, so the field renders identically on server and client.
const dots = Array.from({ length: 120 }, (_, i) => tints[((i + 1) * 2654435761) % 4294967296 % 97 % tints.length]);

export function Biology() {
  return (
    <section id="biology" className="border-t border-edge">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-[72px] px-6 py-24 md:px-10 md:py-[120px]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
          <Eyebrow>Nothing artificial</Eyebrow>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="font-serif text-[clamp(120px,15vw,220px)] leading-[0.8] tracking-[-0.03em] text-teal">120+</span>
            <span className="font-serif text-[clamp(32px,3.4vw,48px)] leading-[1.05]">
              data points.
              <br />
              <em>All of them yours.</em>
            </span>
          </div>
          <p className="m-0 mt-2 font-serif text-[clamp(28px,2.8vw,40px)] leading-[1.1]">Just biology. Just what&apos;s already in your body.</p>
          <p className="m-0 max-w-[500px] text-lg leading-[1.6] text-body">
            No guesswork. No averages borrowed from other people. Everything Aurea tells you begins with what is truly happening inside you.
          </p>
        </div>
        <div
          role="img"
          aria-label="A field of 120 dots, one for each data point Aurea reads from your body"
          className="flex min-w-0 flex-[1_1_420px] flex-col gap-7 rounded-[28px] border border-edge bg-white p-[clamp(28px,4vw,48px)]"
        >
          <div aria-hidden="true" className="grid grid-cols-12 justify-items-center gap-2 sm:gap-3.5">
            {dots.map((c, i) => (
              <span key={i} className="h-2.5 w-2.5 rounded-full sm:h-3.5 sm:w-3.5" style={{ background: c }} />
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-hair pt-5 text-sm text-muted">
            <span>Each dot, one signal from you</span>
            <span className="font-medium text-teal">Read together, one clear picture</span>
          </div>
        </div>
      </div>
    </section>
  );
}
