"use client";

import { site } from "@/lib/site";
import { useWaitlist } from "@/lib/canvas";

/* Generated from the Aurea design canvas. Edit the canvas, then regenerate. */
/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
export function BiologyView() {
  const { joined, join, error } = useWaitlist("biology");
  const waitlistCount = site.waitlistCount;
  return (
<>


<nav aria-label="Main" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "24px 40px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px"}}>
  <a href="/" aria-label="Aurea home" style={{"display": "flex", "alignItems": "center", "gap": "10px", "textDecoration": "none", "color": "#0E1E22"}}>
    <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round"></path><path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="20" cy="4.2" r="2.8" fill="#12A28F"></circle></svg>
    <span style={{"fontFamily": "var(--font-sora), var(--font-hanken), sans-serif", "fontWeight": "600", "fontSize": "22px", "letterSpacing": "-0.02em"}}>aurea</span>
  </a>
  <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 32px"}}>
    <a href="/approach" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Our approach</a><a href="/biology" aria-current="page" style={{"color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500", "borderBottom": "1px solid #0E1E22", "paddingBottom": "2px"}}>Your biology</a><a href="/membership" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Membership</a><a href="/#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>FAQ</a>
    <a href="#join" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>Join the waitlist</a>
  </div>
</nav>

<header id="top" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "32px 40px 104px", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch", "gap": "56px"}}>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "28px", "padding": "24px 0"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>YOUR BIOLOGY</span>
    <h1 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(52px, 6vw, 92px)", "lineHeight": "1", "letterSpacing": "-0.035em"}}>{"Nothing artificial. "}<em style={{"color": "#0B5D55"}}>Just you.</em></h1>
    <p style={{"margin": "0", "fontSize": "20px", "lineHeight": "1.55", "color": "#4A5856", "maxWidth": "500px"}}>Everything Aurea tells you begins inside your own body. No guesswork, no borrowed averages, no noise.</p>
  </div>
  <div role="img" aria-label="More than 120 data points, drawn as a field of dots" style={{"flex": "1 1 520px", "minWidth": "0", "borderRadius": "28px", "background": "#0E1E22", "color": "#F6F2EA", "padding": "clamp(36px, 4vw, 56px)", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "40px", "minHeight": "600px"}}>
    <div style={{"display": "flex", "alignItems": "baseline", "flexWrap": "wrap", "gap": "8px 18px"}}>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(110px, 12vw, 180px)", "lineHeight": "0.8", "letterSpacing": "-0.04em", "color": "#7FD8C8"}}>120+</span>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.1"}}>data points,<br /><em>all of them yours.</em></span>
    </div>
    <div aria-hidden="true" style={{"display": "grid", "gridTemplateColumns": "repeat(12, minmax(0, 1fr))", "gap": "16px", "justifyItems": "center"}}><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#F6F2EA"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#7FD8C8"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "12px", "height": "12px", "borderRadius": "999px", "background": "#2E5A5C"}}></span></div>
  </div>
</header>


<section style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1100px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "alignItems": "center", "textAlign": "center", "gap": "24px"}}>
    <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 5vw, 72px)", "lineHeight": "1.05", "letterSpacing": "-0.03em"}}>{"One signal tells you very little. "}<em style={{"color": "#0B5D55"}}>Read together, they tell your story.</em></p>
    <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "620px"}}>{"A single reading is a snapshot. Many readings, understood together, become a clear picture of how you're really doing, and where you're heading."}</p>
  </div>
</section>


<section style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
  <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "760px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>WHAT YOUR BODY KNOWS</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Eight parts of "}<em>one whole.</em></h2>
    </div>
    <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "400px"}}>Every part of you is connected. So is everything we look at.</p>
  </div>
  <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(280px, 1fr))", "borderTop": "1px solid #E3DDD2", "borderLeft": "1px solid #E3DDD2", "borderRadius": "24px", "overflow": "hidden"}}>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>01</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>{"Heart & circulation"}</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>How freely life moves through you.</span>
      </div>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>02</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Metabolism</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"How you turn food into energy, and how well it's working."}</span>
      </div>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>03</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Hormones</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>The quiet messengers behind mood, drive, sleep and strength.</span>
      </div>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>04</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Energy</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Why some days feel effortless and others don't."}</span>
      </div>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>05</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Immunity</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>How ready your body is to defend itself.</span>
      </div>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>06</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Organs</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>The hard-working systems that clean, filter and renew you.</span>
      </div>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>07</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Nutrition</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"What your body has plenty of, and what it's missing."}</span>
      </div>
      <div style={{"padding": "36px 32px", "borderRight": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "220px", "background": "#FFFFFF"}}>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#0B5D55"}}>08</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Ageing</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"How fast you're really ageing, beyond your birthday."}</span>
      </div>
  </div>
</section>


<section style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "0 40px 128px", "display": "flex", "flexWrap": "wrap", "gap": "72px", "alignItems": "center"}}>
  <div style={{"flex": "1 1 480px", "minWidth": "0", "position": "relative", "height": "600px", "borderRadius": "28px", "overflow": "hidden"}}>
    <img src="/img/smile.jpg" alt="A smiling woman in activewear with her hands together" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 20%"}} />
  </div>
  <div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>PERSONAL BY DESIGN</span>
    <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Read for you, "}<em>not for the average.</em></h2>
    <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "480px"}}>{"What's normal for someone else isn't always right for you. Aurea reads your biology in the context of your life, your history and your goals, so what you learn is truly yours."}</p>
    <a href="/approach" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "44px", "color": "#0B5D55", "textDecoration": "none", "fontSize": "16px", "fontWeight": "500", "borderBottom": "1px solid #0B5D55"}}>{"See how we work "}<span aria-hidden="true">→</span></a>
  </div>
</section>


<section style={{"background": "#0E1E22", "color": "#F6F2EA"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "gap": "64px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "820px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>YOUR PRIVACY</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Your biology "}<em style={{"color": "#7FD8C8"}}>belongs to you.</em></h2>
    </div>
    <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(280px, 1fr))", "gap": "40px"}}>
      
      <div style={{"paddingTop": "28px", "borderTop": "1px solid #2A3B3F", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Yours to share</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#B9C4C2", "maxWidth": "340px"}}>Nothing is shared with anyone without your clear permission.</span>
      </div>
      <div style={{"paddingTop": "28px", "borderTop": "1px solid #2A3B3F", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Private by design</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#B9C4C2", "maxWidth": "340px"}}>Protected with care at every step, from the day you join.</span>
      </div>
    </div>
  </div>
</section>
<div style={{"height": "120px"}}></div>


<section id="join" style={{"padding": "0 40px 120px"}}>
  <div style={{"maxWidth": "1240px", "margin": "0 auto", "borderRadius": "32px", "overflow": "hidden", "background": "#0B5D55", "color": "#F6F2EA", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch"}}>
    <div style={{"flex": "1 1 420px", "minWidth": "0", "minHeight": "460px", "position": "relative"}}>
      <img src="/img/stretch.jpg" alt="" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 25%"}} />
    </div>
    <div style={{"flex": "1 1 520px", "minWidth": "0", "padding": "clamp(40px, 6vw, 80px)", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "24px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#BFEBE2"}}>FOUNDING MEMBERS</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(44px, 5vw, 72px)", "lineHeight": "1"}}>{"Be among the "}<em>first.</em></h2>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.55", "color": "#D6ECE7", "maxWidth": "440px"}}>Join the waitlist for early access, founding-member benefits and first word when doors open.</p>
      {!joined && (<>
        <form onSubmit={join} style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "padding": "8px", "borderRadius": "999px", "background": "#FFFFFF", "maxWidth": "520px"}}>
          <label htmlFor="join-email" style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Email address</label>
          <input id="join-email" type="email" required placeholder="Your email address" style={{"flex": "1 1 220px", "minWidth": "0", "minHeight": "48px", "padding": "0 18px", "border": "0", "background": "transparent", "fontSize": "16px", "color": "#0E1E22", "outline": "none"}} name="email" autoComplete="email" /><input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
          <button type="submit" style={{"minHeight": "48px", "padding": "0 26px", "border": "0", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "15px", "fontWeight": "500", "cursor": "pointer"}}>Join the waitlist</button>
        </form>
      </>)}
      {joined && (<>
        <p role="status" style={{"margin": "0", "fontSize": "18px", "color": "#FFFFFF"}}>{"You're on the list. We'll be in touch before doors open."}</p>
      </>)}{error ? <p role="alert" style={{ margin: 0, fontSize: 14, color: "#B3261E" }}>{error}</p> : null}
      <div style={{"display": "flex", "alignItems": "center", "gap": "12px"}}><span aria-hidden="true" style={{"display": "inline-flex"}}><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#F6F2EA", "border": "2px solid #0B5D55", "marginLeft": "0px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#C98A2E", "border": "2px solid #0B5D55", "marginLeft": "-10px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#0E1E22", "border": "2px solid #0B5D55", "marginLeft": "-10px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#7FCFC2", "border": "2px solid #0B5D55", "marginLeft": "-10px"}}></span></span><span style={{"fontSize": "14px", "color": "#D6ECE7"}}>{"Join "}<strong style={{"fontWeight": "600"}}>{waitlistCount}</strong>{" people already on the list"}</span></div>
      <span style={{"fontSize": "13px", "color": "#BFEBE2"}}>Membership from $250 a year.</span>
    </div>
  </div>
</section>


<footer style={{"borderTop": "1px solid #DDD6CA", "background": "#FBF9F5"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "72px 40px 32px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "48px"}}>
      <div style={{"flex": "1 1 340px", "maxWidth": "420px", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
        <div style={{"display": "flex", "alignItems": "center", "gap": "10px", "color": "#0E1E22"}}>
          <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round"></path><path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="20" cy="4.2" r="2.8" fill="#12A28F"></circle></svg>
          <span style={{"fontFamily": "var(--font-sora), var(--font-hanken), sans-serif", "fontWeight": "600", "fontSize": "22px", "letterSpacing": "-0.02em"}}>aurea</span>
        </div>
        <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.25", "letterSpacing": "-0.02em"}}>More healthy years of life.</p>
        <a href="#join" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a>
      </div>
      <div style={{"display": "flex", "flexWrap": "wrap", "gap": "48px 88px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>EXPLORE</span><a href="/approach" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Our approach</a><a href="/biology" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Your biology</a><a href="/membership" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Membership</a><a href="#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Questions</a></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>WHO IT&#39;S FOR</span><a href="/for-you" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>For you</a><a href="/for-family" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>For your family</a><a href="/for-employers" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>For employers</a><a href="/health-check" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Healthy Years Check</a></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>FOLLOW</span><div style={{"display": "flex", "gap": "10px"}}><a href="https://instagram.com/aurealife" aria-label="Aurea on Instagram" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg></a><a href="https://x.com/aurealife" aria-label="Aurea on X" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.33l4.38 5.79L17.75 3zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47z"></path></svg></a><a href="https://facebook.com/aurealife" aria-label="Aurea on Facebook" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9V7.5c0-.83.67-1.5 1.5-1.5H17V3h-2.5A4.5 4.5 0 0 0 10 7.5V9H8v3h2v9h4v-9h2.6l.4-3z"></path></svg></a></div></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>COMPANY</span><a href="mailto:hello@aurealife.co" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>hello@aurealife.co</a></div>
      </div>
    </div>
    <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "paddingTop": "24px", "borderTop": "1px solid #DDD6CA", "fontSize": "13px", "color": "#6B7674"}}>
      <span>© 2026 Aurea Life Science Limited. All rights reserved.</span>
      <span>Aurea does not replace emergency care.</span>
    </div>
  </div>
</footer>

</>
  );
}
