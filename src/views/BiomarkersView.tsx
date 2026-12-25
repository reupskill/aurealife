"use client";
/* eslint-disable @next/next/no-html-link-for-pages */

import { useMemo, useState } from "react";
import { AREAS, BIOMARKERS, type Area, type Biomarker } from "@/lib/biomarkers";
import { site } from "@/lib/site";

const serif = "var(--font-fraunces), Georgia, serif";
const LETTERS = ["0–9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

function letterOf(b: Biomarker) {
  const c = b.name.trim()[0].toUpperCase();
  return /[A-Z]/.test(c) ? c : "0–9";
}

function slug(l: string) {
  return l === "0–9" ? "num" : l.toLowerCase();
}

export function BiomarkersView() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<Area | "All">("All");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BIOMARKERS.filter(
      (b) =>
        (area === "All" || b.area === area) &&
        (!q || [b.name, b.aka ?? "", b.what, b.why, b.area].join(" ").toLowerCase().includes(q)),
    ).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
    const map = new Map<string, Biomarker[]>();
    for (const b of list) {
      const l = letterOf(b);
      map.set(l, [...(map.get(l) ?? []), b]);
    }
    return LETTERS.filter((l) => map.has(l)).map((l) => ({ letter: l, items: map.get(l)! }));
  }, [query, area]);

  const present = new Set(groups.map((g) => g.letter));
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const chip = (active: boolean) => ({
    minHeight: 40,
    padding: "0 16px",
    borderRadius: 999,
    border: active ? "1px solid #0E1E22" : "1px solid #DDD6CA",
    background: active ? "#0E1E22" : "transparent",
    color: active ? "#F6F2EA" : "#3E4C4A",
    fontSize: 14,
    fontWeight: active ? 600 : 500,
    cursor: "pointer",
  });

  return (
    <div style={{ width: "100%", background: "#F6F2EA", color: "#0E1E22" }}>
<nav aria-label="Main" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "24px 40px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px"}}>
  <a href="/" aria-label="Aurea home" style={{"display": "flex", "alignItems": "center", "gap": "10px", "textDecoration": "none", "color": "#0E1E22"}}>
    <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round"></path><path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="20" cy="4.2" r="2.8" fill="#12A28F"></circle></svg>
    <span style={{"fontFamily": "var(--font-sora), var(--font-hanken), sans-serif", "fontWeight": "600", "fontSize": "22px", "letterSpacing": "-0.02em"}}>aurea</span>
  </a>
  <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 32px"}}>
    <a href="/approach" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Our approach</a><a href="/biology" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Your biology</a><a href="/membership" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Membership</a><a href="/#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>FAQ</a>
    <a href="/#join" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>Join the waitlist</a>
  </div>
</nav>

      <header id="top" style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 40px 56px", display: "flex", flexDirection: "column", gap: 24 }}>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>BIOMARKERS A–Z</span>
        <h1 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(38.4px, 4.8vw, 73.6px)", lineHeight: 1, letterSpacing: "-0.035em", maxWidth: 980 }}>
          Every number in your body, <em style={{ color: "#0B5D55" }}>in plain language.</em>
        </h1>
        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#4A5856", maxWidth: 680 }}>
          Aurea tracks more than 150 markers across 16 areas of your body, from your heart and hormones to your genes. Yours are chosen for your age,
          sex, history and membership. Here is what each one tells you, and why it matters.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px", paddingTop: 8 }}>
          {[
            [site.markerCount, "markers we track"],
            ["16", "areas of your body"],
            ["1", "complete picture of you"],
          ].map(([n, l]) => (
            <div key={l} style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontFamily: serif, fontSize: 34, letterSpacing: "-0.03em" }}>{n}</span>
              <span style={{ fontSize: 15, color: "#5A6866" }}>{l}</span>
            </div>
          ))}
        </div>
      </header>

      <section aria-label="Find a biomarker" style={{ position: "sticky", top: 0, zIndex: 5, background: "rgba(246,242,234,0.96)", backdropFilter: "blur(8px)", borderTop: "1px solid #DDD6CA", borderBottom: "1px solid #DDD6CA" }}>
        <div className="bm-bar" style={{ maxWidth: 1320, margin: "0 auto", padding: "18px 40px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
            <label htmlFor="bm-search" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
              Search biomarkers
            </label>
            <input
              id="bm-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, e.g. ApoB, iron, thyroid"
              style={{ flex: "1 1 280px", minWidth: 0, minHeight: 48, padding: "0 20px", borderRadius: 999, border: "1px solid #E3DDD2", background: "#FFFFFF", fontSize: 16, color: "#0E1E22", outline: "none" }}
            />
            <label htmlFor="bm-area" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
              Area of the body
            </label>
            <select
              id="bm-area"
              className="bm-area"
              value={area}
              onChange={(e) => setArea(e.target.value as Area | "All")}
              style={{ flex: "0 1 280px", minHeight: 48, padding: "0 16px", borderRadius: 999, border: "1px solid #E3DDD2", background: "#FFFFFF", fontSize: 15, color: "#0E1E22" }}
            >
              <option value="All">All areas</option>
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
          <nav aria-label="Jump to letter" className="bm-letters" style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {LETTERS.map((l) =>
              present.has(l) ? (
                <a key={l} href={`#letter-${slug(l)}`} style={{ minWidth: 32, height: 32, display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 8, color: "#0E1E22", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>
                  {l}
                </a>
              ) : (
                <span key={l} aria-hidden="true" style={{ minWidth: 32, height: 32, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#C9C2B6", fontSize: 14 }}>
                  {l}
                </span>
              ),
            )}
          </nav>
        </div>
      </section>

      <section style={{ background: "#FBF9F5" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "56px 40px 96px", display: "flex", flexDirection: "column", gap: 64 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="group" aria-label="Filter by area">
            {(["All", ...AREAS] as const).map((a) => (
              <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)} style={chip(area === a)}>
                {a === "All" ? "All areas" : a}
              </button>
            ))}
          </div>
          <p role="status" style={{ margin: 0, fontSize: 14, color: "#5A6866" }}>
            Showing {total} {total === 1 ? "entry" : "entries"}
          </p>
          {groups.length === 0 ? (
            <p style={{ margin: 0, fontSize: 18, color: "#4A5856" }}>Nothing matches that search yet. Try another name or area.</p>
          ) : null}
          {groups.map((g) => (
            <div key={g.letter} id={`letter-${slug(g.letter)}`} style={{ display: "flex", flexWrap: "wrap", gap: "24px 56px", scrollMarginTop: 180 }}>
              <h2 style={{ flex: "0 0 96px", margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 61, lineHeight: 0.9, color: "#0B5D55", whiteSpace: "nowrap" }}>{g.letter}</h2>
              <div style={{ flex: "1 1 600px", minWidth: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
                {g.items.map((b) => (
                  <article key={b.name} style={{ background: "#FFFFFF", border: "1px solid #ECE7DE", borderRadius: 20, padding: 26, display: "flex", flexDirection: "column", gap: 12 }}>
                    <span style={{ alignSelf: "flex-start", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0B5D55" }}>{b.area}</span>
                    <div>
                      <h3 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 24, lineHeight: 1.15, letterSpacing: "-0.02em" }}>{b.name}</h3>
                      {b.aka ? <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6B7674" }}>{b.aka}</p> : null}
                    </div>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#3E4C4A" }}>{b.what}</p>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#4A5856", borderTop: "1px solid #ECE7DE", paddingTop: 12 }}>
                      <strong style={{ fontWeight: 600, color: "#0E1E22" }}>Why it matters. </strong>
                      {b.why}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="join" style={{ background: "#0E1E22", color: "#F6F2EA" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "96px 40px", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 560px", display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#7FD8C8" }}>ALL OF YOU, IN ONE PLACE</span>
            <h2 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: "clamp(32px, 3.7vw, 54.4px)", lineHeight: 1.02, letterSpacing: "-0.03em" }}>
              One number tells you little. <em style={{ color: "#7FD8C8" }}>Read together, they tell your story.</em>
            </h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "#B9C4C2", maxWidth: 620 }}>
              Aurea brings your biomarkers, genes and daily signals into one view, explains what they mean for you, and shows you what to do next.
            </p>
          </div>
          <a href="/#join" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 28px", borderRadius: 999, background: "#F6F2EA", color: "#0E1E22", textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
            Join the waitlist
          </a>
        </div>
        <p style={{ maxWidth: 1320, margin: "0 auto", padding: "0 40px 48px", fontSize: 13, lineHeight: 1.6, color: "#8A9694" }}>
          This library is for general education and is not medical advice. Reference ranges and what counts as healthy depend on the person.
          Talk to your own doctor about your results.
        </p>
      </section>

<footer style={{"borderTop": "1px solid #DDD6CA", "background": "#FBF9F5"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "72px 40px 32px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "48px"}}>
      <div style={{"flex": "1 1 340px", "maxWidth": "420px", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
        <div style={{"display": "flex", "alignItems": "center", "gap": "10px", "color": "#0E1E22"}}>
          <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round"></path><path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="20" cy="4.2" r="2.8" fill="#12A28F"></circle></svg>
          <span style={{"fontFamily": "var(--font-sora), var(--font-hanken), sans-serif", "fontWeight": "600", "fontSize": "22px", "letterSpacing": "-0.02em"}}>aurea</span>
        </div>
        <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.25", "letterSpacing": "-0.02em"}}>More healthy years of life.</p>
        <a href="/#join" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a>
      </div>
      <div style={{"display": "flex", "flexWrap": "wrap", "gap": "40px 64px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>EXPLORE</span><a href="/approach" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Our approach</a><a href="/biology" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Your biology</a><a href="/membership" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Membership</a><a href="/biomarkers" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Biomarkers A–Z</a><a href="/#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Questions</a></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>FOLLOW</span><div style={{"display": "flex", "gap": "10px"}}><a href="https://instagram.com/aurealifehq" aria-label="Aurea on Instagram" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg></a><a href="https://x.com/aurealifehq" aria-label="Aurea on X" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.33l4.38 5.79L17.75 3zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47z"></path></svg></a><a href="https://facebook.com/aurealifehq" aria-label="Aurea on Facebook" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9V7.5c0-.83.67-1.5 1.5-1.5H17V3h-2.5A4.5 4.5 0 0 0 10 7.5V9H8v3h2v9h4v-9h2.6l.4-3z"></path></svg></a><a href="https://www.linkedin.com/company/aurealifehq" aria-label="Aurea on LinkedIn" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.88 2.5 4.88 5.9V21h-4v-5.05c0-1.3-.03-2.95-1.85-2.95-1.85 0-2.15 1.4-2.15 2.85V21h-4V9.75z"></path></svg></a></div></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>COMPANY</span><a href="mailto:hello@aurealife.co" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>hello@aurealife.co</a><a href="/privacy" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Privacy notice</a></div>
      </div>
    </div>
    <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "paddingTop": "24px", "borderTop": "1px solid #DDD6CA", "fontSize": "13px", "color": "#6B7674"}}>
      <span>© 2026 Aurea Life Science Limited. All rights reserved.</span>
      <span>Aurea does not replace emergency care.</span>
    </div>
  </div>
</footer>
    </div>
  );
}
