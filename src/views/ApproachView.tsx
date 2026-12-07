"use client";

import { site } from "@/lib/site";
import { useWaitlist } from "@/lib/canvas";

/* Generated from the Aurea design canvas. Edit the canvas, then regenerate. */
/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
export function ApproachView() {
  const { joined, join, error } = useWaitlist("approach");
  const waitlistCount = site.waitlistCount;
  return (
<>


<nav aria-label="Main" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "24px 40px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px"}}>
  <a href="/" aria-label="Aurea home" style={{"display": "flex", "alignItems": "center", "gap": "10px", "textDecoration": "none", "color": "#0E1E22"}}>
    <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round"></path><path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="20" cy="4.2" r="2.8" fill="#12A28F"></circle></svg>
    <span style={{"fontFamily": "var(--font-sora), var(--font-hanken), sans-serif", "fontWeight": "600", "fontSize": "22px", "letterSpacing": "-0.02em"}}>aurea</span>
  </a>
  <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 32px"}}>
    <a href="/approach" aria-current="page" style={{"color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500", "borderBottom": "1px solid #0E1E22", "paddingBottom": "2px"}}>Our approach</a><a href="/biology" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Your biology</a><a href="/membership" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Membership</a><a href="/#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>FAQ</a>
    <a href="#join" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>Join the waitlist</a>
  </div>
</nav>

<header id="top" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "32px 40px 104px", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch", "gap": "56px"}}>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "28px", "padding": "24px 0"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>OUR APPROACH</span>
    <h1 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(52px, 6vw, 92px)", "lineHeight": "1", "letterSpacing": "-0.035em"}}>{"Health, seen "}<em style={{"color": "#0B5D55"}}>whole.</em></h1>
    <p style={{"margin": "0", "fontSize": "20px", "lineHeight": "1.55", "color": "#4A5856", "maxWidth": "500px"}}>Most care looks at one part of you, once something has already gone wrong. We begin with all of you, long before it does.</p>
    
  </div>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "position": "relative", "minHeight": "600px"}}>
    <img src="/img/runner-park.jpg" alt="A man in his fifties running through a green park" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 30%", "borderRadius": "28px"}} />
  </div>
</header>


<section style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1100px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "alignItems": "center", "textAlign": "center", "gap": "28px"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>WHY IT MATTERS</span>
    <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 5vw, 72px)", "lineHeight": "1.05", "letterSpacing": "-0.03em"}}>{"Health is the one luxury you can't buy back. "}<em style={{"color": "#0B5D55"}}>Time is what it gives you.</em></p>
  </div>
</section>


<section style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
  <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "760px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>WHAT WE BELIEVE</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Four principles. "}<em>No shortcuts.</em></h2>
    </div>
    <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "400px"}}>The ideas behind every decision we make, and every conversation we have with you.</p>
  </div>
  <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(420px, 1fr))", "gap": "20px"}}>
      <div style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "40px", "display": "flex", "flexDirection": "column", "gap": "16px", "minHeight": "260px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "24px", "color": "#0B5D55"}}>i.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "36px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>Early beats urgent</span>
        <span style={{"fontSize": "17px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "460px"}}>{"The best time to act is before you need to. We look while there's still time to change the story."}</span>
      </div>
      <div style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "40px", "display": "flex", "flexDirection": "column", "gap": "16px", "minHeight": "260px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "24px", "color": "#0B5D55"}}>ii.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "36px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>The whole, not the parts</span>
        <span style={{"fontSize": "17px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "460px"}}>Your heart, your hormones and your energy are connected. We read them together, as one picture of you.</span>
      </div>
      <div style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "40px", "display": "flex", "flexDirection": "column", "gap": "16px", "minHeight": "260px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "24px", "color": "#0B5D55"}}>iii.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "36px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>You, not the average</span>
        <span style={{"fontSize": "17px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "460px"}}>Two people with the same number can need very different things. Everything we share is shaped around you.</span>
      </div>
      <div style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "40px", "display": "flex", "flexDirection": "column", "gap": "16px", "minHeight": "260px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "24px", "color": "#0B5D55"}}>iv.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "36px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>Calm, never fear</span>
        <span style={{"fontSize": "17px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "460px"}}>Good information should bring peace of mind, not panic. We speak plainly, and we never sell with fear.</span>
      </div>
  </div>
</section>


<section style={{"background": "#0E1E22", "color": "#F6F2EA"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexDirection": "column", "gap": "72px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "820px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>THE JOURNEY</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"From not knowing, "}<em style={{"color": "#7FD8C8"}}>to knowing what to do.</em></h2>
    </div>
    <div style={{"position": "relative", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(240px, 1fr))", "gap": "40px", "borderTop": "1px solid #2A3B3F"}}>
      <div style={{"position": "relative", "paddingTop": "40px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span aria-hidden="true" style={{"position": "absolute", "left": "0", "top": "-7px", "width": "14px", "height": "14px", "borderRadius": "999px", "background": "#F6F2EA", "boxShadow": "0 0 0 6px rgba(127,216,200,0.08)"}}></span>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#7FD8C8"}}>01</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "34px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>Understand</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#B9C4C2", "maxWidth": "260px"}}>{"A complete, quiet look at what's happening inside you."}</span>
      </div>
      <div style={{"position": "relative", "paddingTop": "40px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span aria-hidden="true" style={{"position": "absolute", "left": "0", "top": "-7px", "width": "14px", "height": "14px", "borderRadius": "999px", "background": "#F6F2EA", "boxShadow": "0 0 0 6px rgba(127,216,200,0.08)"}}></span>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#7FD8C8"}}>02</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "34px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>Interpret</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#B9C4C2", "maxWidth": "260px"}}>Every signal read together, then explained in plain words.</span>
      </div>
      <div style={{"position": "relative", "paddingTop": "40px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span aria-hidden="true" style={{"position": "absolute", "left": "0", "top": "-7px", "width": "14px", "height": "14px", "borderRadius": "999px", "background": "#F6F2EA", "boxShadow": "0 0 0 6px rgba(127,216,200,0.08)"}}></span>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#7FD8C8"}}>03</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "34px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>Guide</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#B9C4C2", "maxWidth": "260px"}}>A clear plan for the year ahead, shaped around your life.</span>
      </div>
      <div style={{"position": "relative", "paddingTop": "40px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
        <span aria-hidden="true" style={{"position": "absolute", "left": "0", "top": "-7px", "width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FD8C8", "boxShadow": "0 0 0 6px rgba(127,216,200,0.25)"}}></span>
        <span style={{"fontSize": "13px", "letterSpacing": "0.14em", "color": "#7FD8C8"}}>04</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "34px", "lineHeight": "1.05", "letterSpacing": "-0.025em"}}>Renew</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#B9C4C2", "maxWidth": "260px"}}>We keep looking with you, so progress is something you can see.</span>
      </div>
    </div>
  </div>
</section>


<section style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "128px 40px", "display": "flex", "flexWrap": "wrap", "gap": "72px", "alignItems": "center"}}>
  <div style={{"flex": "1 1 480px", "minWidth": "0", "position": "relative", "height": "620px", "borderRadius": "28px", "overflow": "hidden"}}>
    <img src="/img/calm-home.jpg" alt="A woman resting at home in a calm, plant-filled room" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover"}} />
  </div>
  <div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "32px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>OUR PROMISES</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"What you can "}<em>always</em>{" expect."}</h2>
    </div>
    <ol style={{"margin": "0", "padding": "0", "listStyle": "none", "borderBottom": "1px solid #DDD6CA"}}>
        <li style={{"display": "flex", "gap": "20px", "alignItems": "baseline", "padding": "24px 0", "borderTop": "1px solid #DDD6CA"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px", "color": "#0B5D55"}}>01</span><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(24px, 2.2vw, 30px)", "lineHeight": "1.2", "letterSpacing": "-0.02em"}}>We will never rush you.</span></li>
        
        <li style={{"display": "flex", "gap": "20px", "alignItems": "baseline", "padding": "24px 0", "borderTop": "1px solid #DDD6CA"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px", "color": "#0B5D55"}}>03</span><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(24px, 2.2vw, 30px)", "lineHeight": "1.2", "letterSpacing": "-0.02em"}}>{"We will never tell you something we can't stand behind."}</span></li>
        <li style={{"display": "flex", "gap": "20px", "alignItems": "baseline", "padding": "24px 0", "borderTop": "1px solid #DDD6CA"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px", "color": "#0B5D55"}}>04</span><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(24px, 2.2vw, 30px)", "lineHeight": "1.2", "letterSpacing": "-0.02em"}}>We will never use fear to make you act.</span></li>
    </ol>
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
