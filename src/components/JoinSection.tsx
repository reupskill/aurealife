"use client";
import { site } from "@/lib/site";
import { useWaitlist } from "@/lib/canvas";
import { Photo } from "./Photo";
import { WaitlistForm } from "./WaitlistForm";

/** Closing waitlist section, shared by every page. */
export function JoinSection({ source, title = "Start before you need to", cta, relation }: { source: string; title?: string; cta?: string; relation?: string }) {
  const { joined, join, error } = useWaitlist(source);
  return (
    <section id="join" className="join no-reveal" aria-labelledby="join-h">
      <Photo name="swimmers" alt="" position="50% 100%" />
      <div className="wrap join-in">
        <div className="stack">
          <h2 id="join-h" className="d2">{title}</h2>
          <p className="lede" style={{ color: "rgba(255,255,255,.9)" }}>{site.waitlistCount[0].toUpperCase() + site.waitlistCount.slice(1)} people are already on the waitlist, so expect to wait {site.freeWait}.{site.earlyPlace ? " Once you've joined, you can choose to start sooner." : ""}</p>
        </div>
        <div className="join-card">
          {joined ? (
            <p role="status" className="d3">Almost there. Check your inbox to confirm your place on the waitlist.{site.earlyPlace ? " Then you can choose to start sooner." : ""}</p>
          ) : (
            <WaitlistForm id={`wl-${source}`} onSubmit={join} cta={cta} relation={relation} />
          )}
          {error ? <p role="alert" style={{ margin: 0, color: "#B3261E" }}>{error}</p> : null}
          <p className="fine">Free to join. No card needed. {site.priceLine}</p>
        </div>
      </div>
    </section>
  );
}
