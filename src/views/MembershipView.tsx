"use client";

import { Fragment } from "react";
import { site } from "@/lib/site";
import { useWaitlist, usePricing } from "@/lib/canvas";

/* Generated from the Aurea design canvas. Edit the canvas, then regenerate. */
/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
export function MembershipView() {
  const { joined, join, error } = useWaitlist("membership");
  const waitlistCount = site.waitlistCount;
  const { price, perDay, currencies } = usePricing("dark");
  return (
<>


<nav aria-label="Main" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "24px 40px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px"}}>
  <a href="/" aria-label="Aurea home" style={{"display": "flex", "alignItems": "center", "gap": "10px", "textDecoration": "none", "color": "#0E1E22"}}>
    <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round"></path><path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="20" cy="4.2" r="2.8" fill="#12A28F"></circle></svg>
    <span style={{"fontFamily": "var(--font-sora), var(--font-hanken), sans-serif", "fontWeight": "600", "fontSize": "22px", "letterSpacing": "-0.02em"}}>aurea</span>
  </a>
  <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 32px"}}>
    <a href="/approach" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Our approach</a><a href="/biology" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Your biology</a><a href="/membership" aria-current="page" style={{"color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500", "borderBottom": "1px solid #0E1E22", "paddingBottom": "2px"}}>Membership</a><a href="/#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>FAQ</a>
    <a href="#join" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>Join the waitlist</a>
  </div>
</nav>

<header id="top" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "32px 40px 104px", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch", "gap": "56px"}}>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "28px", "padding": "24px 0"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE MEMBERSHIP</span>
    <h1 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(52px, 6vw, 92px)", "lineHeight": "1", "letterSpacing": "-0.035em"}}>{"Attention, "}<em style={{"color": "#0B5D55"}}>not appointments.</em></h1>
    <p style={{"margin": "0", "fontSize": "20px", "lineHeight": "1.55", "color": "#4A5856", "maxWidth": "500px"}}>A private membership built around one person: you. Unhurried, personal, and quietly with you all year.</p>
    <span style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "padding": "10px 18px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "fontSize": "15px"}}><span style={{"width": "8px", "height": "8px", "borderRadius": "999px", "background": "#12A28F"}}></span>{"From "}{price}{" a year · Founding places limited"}</span>
  </div>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "position": "relative", "minHeight": "600px"}}>
    <img src="/img/runner-avenue.jpg" alt="A man running along a tree-lined avenue" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 40%", "borderRadius": "28px"}} />
  </div>
</header>


<section style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "820px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>BEING A MEMBER</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"What it feels like to be "}<em>a member.</em></h2>
    </div>
    <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(260px, 1fr))", "gap": "40px"}}>
      <div style={{"paddingTop": "28px", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px", "color": "#0B5D55"}}>01</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Known, not numbered</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Care that remembers who you are and what you're working towards."}</span>
      </div>
      <div style={{"paddingTop": "28px", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px", "color": "#0B5D55"}}>02</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Clarity, all year</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Not a single moment, but a picture of you that grows clearer with time.</span>
      </div>
      <div style={{"paddingTop": "28px", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px", "color": "#0B5D55"}}>03</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Built around your life</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Effortless, private and on your terms. No waiting rooms.</span>
      </div>
      <div style={{"paddingTop": "28px", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px", "color": "#0B5D55"}}>04</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Guidance you can act on</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Simple, specific next steps, never a pile of numbers.</span>
      </div>
    </div>
  </div>
</section>


<section style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px"}}>
  <div style={{"borderRadius": "32px", "background": "#0E1E22", "color": "#F6F2EA", "padding": "clamp(40px, 6vw, 88px)", "display": "flex", "flexWrap": "wrap", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "48px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "20px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>MEMBERSHIP</span>
      <div role="group" aria-label="Choose your currency" style={{"display": "inline-flex", "alignSelf": "flex-start", "padding": "4px", "borderRadius": "999px", "background": "rgba(246,242,234,0.08)", "border": "1px solid rgba(246,242,234,0.2)", "gap": "4px"}}>
        {currencies.map((c) => (<Fragment key={c.code}>
          <button type="button" onClick={c.pick} aria-pressed={c.pressed} style={c.style}>{c.code}</button>
        </Fragment>))}
      </div>
      <div style={{"display": "flex", "alignItems": "baseline", "gap": "16px", "flexWrap": "wrap"}}>
        <span style={{"fontSize": "20px", "color": "#B9C4C2"}}>From</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(110px, 13vw, 200px)", "lineHeight": "0.8", "letterSpacing": "-0.05em", "color": "#F6F2EA"}}>{price}</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "color": "#7FD8C8"}}>a year.</span>
      </div>
    </div>
    <div style={{"flex": "0 1 420px", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
      <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(26px, 2.4vw, 34px)", "lineHeight": "1.2", "letterSpacing": "-0.02em"}}>{perDay}{" For the clearest view of your health you've ever had."}</p>
      <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "1.6", "color": "#B9C4C2"}}>Founding members hear the full details, and their benefits, first.</p>
      <a href="#join" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "background": "#F6F2EA", "color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>


<section style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "0 40px 128px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
  <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "760px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>FOUNDING MEMBERS</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Privileges for "}<em>the first.</em></h2>
    </div>
    <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "400px"}}>For those who join us at the beginning, and help us build what comes next.</p>
  </div>
  <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(300px, 1fr))", "gap": "20px"}}>
      <div style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "36px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span aria-hidden="true" style={{"width": "40px", "height": "40px", "borderRadius": "999px", "background": "#E6F0EE", "display": "flex", "alignItems": "center", "justifyContent": "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"></path></svg></span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>First invitation</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Waitlist members are invited before anyone else, as places open.</span>
      </div>
      <div style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "36px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span aria-hidden="true" style={{"width": "40px", "height": "40px", "borderRadius": "999px", "background": "#E6F0EE", "display": "flex", "alignItems": "center", "justifyContent": "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"></path></svg></span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>Founding benefits</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Benefits reserved only for those who join us at the very beginning.</span>
      </div>
      <div style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "36px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span aria-hidden="true" style={{"width": "40px", "height": "40px", "borderRadius": "999px", "background": "#E6F0EE", "display": "flex", "alignItems": "center", "justifyContent": "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"></path></svg></span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "30px", "lineHeight": "1.05", "letterSpacing": "-0.02em"}}>A voice in what we build</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Help shape Aurea, with a direct line to the founding team.</span>
      </div>
  </div>
</section>


<section style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexWrap": "wrap", "gap": "72px", "alignItems": "center"}}>
    <div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>FOR THE PEOPLE YOU LOVE</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"The best years are "}<em>the ones you share.</em></h2>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "480px"}}>Founding members will be able to bring a partner, parents or family, wherever they live, and share the journey with their permission.</p>
    </div>
    <div style={{"flex": "1 1 480px", "minWidth": "0", "position": "relative", "height": "560px", "borderRadius": "28px", "overflow": "hidden"}}>
      <img src="/img/hands.jpg" alt="Two older hands holding each other, in black and white" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover"}} />
    </div>
  </div>
</section>


<section style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
  <div style={{"display": "flex", "flexDirection": "column", "gap": "16px"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>QUESTIONS</span>
    <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>About membership.</h2>
  </div>
  <div style={{"columns": "2 420px", "columnGap": "72px"}}>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>How much does membership cost?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Membership starts at "}{price}{" a year. Founding members hear the full details, and their benefits, first."}</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Who is Aurea for?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Adults who want to stay ahead of their health, especially if something runs in the family or a reading has ever worried you.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>When does Aurea open?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Soon. People on the waitlist will be invited first, as founding members.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>What happens after I join the waitlist?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"You'll receive a confirmation, then a personal invitation when a founding place opens for you."}</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Can I join with my family?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Yes. Founding members will be able to bring the people they love.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Does Aurea replace my doctor?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>No. Aurea works alongside the care you already have, and gives you far better information to bring to it.</p>
    </details>
  </div>
</section>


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
      <span style={{"fontSize": "13px", "color": "#BFEBE2"}}>{"Membership from "}{price}{" a year."}</span>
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
