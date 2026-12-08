"use client";

import { Fragment } from "react";
import { Compare } from "@/components/Compare";
import { WhyAurea } from "@/components/WhyAurea";
import { MarkerConstellation } from "@/components/MarkerConstellation";
import { site } from "@/lib/site";
import { HeardAbout } from "@/components/HeardAbout";
import { useWaitlist, usePricing } from "@/lib/canvas";

/* Generated from the Aurea design canvas. Edit the canvas, then regenerate. */
/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
export function HomeView() {
  const { joined, join, error } = useWaitlist("home");
  const waitlistCount = site.waitlistCount;
  const { price, perDay, currencies } = usePricing("light");
  return (
<>


<nav aria-label="Main" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "24px 40px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px"}}>
  <a href="#top" aria-label="Aurea home" style={{"display": "flex", "alignItems": "center", "gap": "10px", "textDecoration": "none", "color": "#0E1E22"}}>
    <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 6.14 A16 16 0 1 1 12 6.14" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round"></path><path d="M12.5 27.5 L20 14 L27.5 27.5" stroke="#0E1E22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="20" cy="4.2" r="2.8" fill="#12A28F"></circle></svg>
    <span style={{"fontFamily": "var(--font-sora), var(--font-hanken), sans-serif", "fontWeight": "600", "fontSize": "22px", "letterSpacing": "-0.02em"}}>aurea</span>
  </a>
  <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 32px"}}>
    <a href="/approach" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Our approach</a>
        <a href="/biology" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Your biology</a>
    <a href="/membership" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Membership</a>
    <a href="#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>FAQ</a>
    <a href="#join" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>Join the waitlist</a>
  </div>
</nav>


<header id="top" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "24px 40px 72px", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch", "gap": "40px"}}>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "28px", "padding": "24px 0"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>A PRIVATE HEALTH MEMBERSHIP</span>
    <h1 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(38.4px, 4.5vw, 67.2px)", "lineHeight": "1", "letterSpacing": "-0.035em"}}>{"Live to 100. "}<em style={{"color": "#0B5D55"}}>{"Healthy all the way."}</em></h1>
    <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "1.55", "color": "#4A5856", "maxWidth": "480px"}}>Your watch counts your steps. Aurea shows you what’s going on inside, years before you’d feel a thing, and tells you exactly what to do about it.</p>

    {!joined && (<>
      <form id="wl-home-0" onSubmit={join} style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "padding": "8px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "maxWidth": "520px", "boxShadow": "0 10px 30px rgba(14,30,34,0.06)"}}>
        <label htmlFor="hero-email" style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Email address</label>
        <input id="hero-email" type="email" required placeholder="Your email address" style={{"flex": "1 1 220px", "minWidth": "0", "minHeight": "48px", "padding": "0 18px", "border": "0", "background": "transparent", "fontSize": "16px", "color": "#0E1E22", "outline": "none"}} name="email" autoComplete="email" /><input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
        <button type="submit" style={{"minHeight": "48px", "padding": "0 26px", "border": "0", "borderRadius": "999px", "background": "#0B5D55", "color": "#FFFFFF", "fontSize": "15px", "fontWeight": "500", "cursor": "pointer"}}>Join the waitlist</button>
      </form>
        <p className="au-consent">We&apos;ll only email you about Aurea. Unsubscribe any time.</p>
        <HeardAbout form="wl-home-0" dark={false} />
    </>)}
    {joined && (<>
      <div role="status" style={{"display": "flex", "alignItems": "center", "gap": "12px", "padding": "16px 20px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "maxWidth": "520px"}}>
        <span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#0B5D55", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></span>
        <span style={{"fontSize": "15px"}}>{"Almost there. Check your inbox to confirm your place."}</span>
      </div>
    </>)}{error ? <p role="alert" style={{ margin: 0, fontSize: 14, color: "#B3261E" }}>{error}</p> : null}
    <div style={{"display": "flex", "alignItems": "center", "gap": "12px"}}><span aria-hidden="true" style={{"display": "inline-flex"}}><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#0B5D55", "border": "2px solid #F6F2EA", "marginLeft": "0px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#C98A2E", "border": "2px solid #F6F2EA", "marginLeft": "-10px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#0E1E22", "border": "2px solid #F6F2EA", "marginLeft": "-10px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#7FCFC2", "border": "2px solid #F6F2EA", "marginLeft": "-10px"}}></span></span><span style={{"fontSize": "14px", "color": "#3E4C4A"}}>{"Join "}<strong style={{"fontWeight": "600"}}>{waitlistCount}</strong>{" people already on the list"}</span></div>
    <span style={{"fontSize": "13px", "color": "#6B7674"}}>{"Membership from "}{price}{" a year."}</span>

    <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px 28px", "marginTop": "12px", "paddingTop": "24px", "borderTop": "1px solid #E3DDD2"}}>
      <span style={{"display": "inline-flex", "alignItems": "center", "gap": "8px", "fontSize": "14px", "color": "#3E4C4A"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"></path><path d="M9 12l2 2 4-4"></path></svg>Personal to you</span>
      <span style={{"display": "inline-flex", "alignItems": "center", "gap": "8px", "fontSize": "14px", "color": "#3E4C4A"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 3h6"></path><path d="M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3L14 9V3"></path></svg>Grounded in science</span>
      <span style={{"display": "inline-flex", "alignItems": "center", "gap": "8px", "fontSize": "14px", "color": "#3E4C4A"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>Private by design</span>
    </div>
  </div>

  <div style={{"flex": "1 1 520px", "minWidth": "0", "position": "relative", "minHeight": "640px"}}>
    <img src="/img/stretch.jpg" alt="A woman in her sixties stretching outdoors in warm morning light" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 30%", "borderRadius": "28px"}} />
    <div style={{"position": "absolute", "left": "24px", "bottom": "24px", "width": "280px", "borderRadius": "20px", "background": "rgba(255,255,255,0.94)", "backdropFilter": "blur(12px)", "padding": "22px", "boxShadow": "0 20px 50px rgba(14,30,34,0.18)", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "color": "#0B5D55"}}>FOUNDING MEMBERSHIP</span>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "26px", "lineHeight": "1.05"}}>By invitation.<br /><em style={{"color": "#0B5D55"}}>Limited places.</em></span>
    </div>
  </div>
</header>


<section style={{"background": "#0E1E22", "color": "#F6F2EA"}}>
  <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "stretch"}}>
    <div style={{"flex": "1 1 560px", "minWidth": "0", "padding": "clamp(64px, 9vw, 140px) clamp(32px, 6vw, 96px)", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "28px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>OUR MISSION</span>
      <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(35.2px, 4vw, 60.8px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Ninety. A hundred. "}<em style={{"color": "#7FD8C8"}}>And still fully yourself.</em></p>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.55", "color": "#B9C4C2", "maxWidth": "460px"}}>Reaching 90 or 100 and still feeling like yourself isn’t luck. It starts with understanding what your body is telling you today. That’s why we built Aurea.</p>
      <p style={{"margin": "0", "fontSize": "20px", "lineHeight": "1.45", "color": "#F6F2EA", "maxWidth": "460px", "fontWeight": "500"}}>{"On a mission to help "}<span style={{"color": "#7FD8C8"}}>humanity</span>{" live more healthy years of life."}</p>
    </div>
    <div style={{"flex": "1 1 480px", "minWidth": "0", "minHeight": "620px", "position": "relative"}}>
      <img src="/img/portrait.jpg" alt="Portrait of a smiling older woman in a patterned headscarf, in black and white" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 25%"}} />
    </div>
  </div>
</section>


<section style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "80px 40px", "display": "flex", "flexDirection": "column", "gap": "44px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "18px", "maxWidth": "900px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#9A5B00"}}>THE BLIND SPOT</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(35.2px, 4.3vw, 64px)", "lineHeight": "1", "letterSpacing": "-0.02em"}}>{"Feeling fine isn’t the same as being fine. "}<em style={{"color": "#9A5B00"}}>Your body whispers for years before it shouts.</em></h2>
    </div>
    <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(280px, 1fr))", "gap": "0 40px"}}>
      <div style={{"padding": "36px 32px 8px 0", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "22px", "color": "#9A5B00"}}>i.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "29px", "lineHeight": "1.05"}}>Your tracker sees the surface</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "340px"}}>{"Steps, sleep and heart rate are useful. But they can’t see your blood, your hormones or your genes, where most problems begin."}</span>
      </div>
      <div style={{"padding": "36px 32px 8px 0", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "22px", "color": "#9A5B00"}}>ii.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "29px", "lineHeight": "1.05"}}>Problems build in silence</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "340px"}}>{"The conditions that shorten lives often grow quietly for years. By the time you feel them, they've had a long head start."}</span>
      </div>
      <div style={{"padding": "36px 32px 8px 0", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "22px", "color": "#9A5B00"}}>iii.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "29px", "lineHeight": "1.05"}}>Check-ups arrive too late</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "340px"}}>Most care begins when something hurts. By then, the simplest fixes are often gone.</span>
      </div>
    </div>
    <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(24px, 2.6vw, 35.2px)", "lineHeight": "1.1"}}>{"In two, three, five years, your body will tell you what is wrong. "}<em style={{"color": "#0B5D55"}}>Aurea helps you hear it today.</em></p>
  </div>
</section>


{/* Custom section, not from the canvas: keep when regenerating. */}
<WhyAurea />


<section aria-labelledby="compare-h" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "80px 40px 32px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
  <div style={{"display": "flex", "flexWrap": "wrap", "gap": "32px 72px", "alignItems": "flex-end"}}>
    <div style={{"flex": "1 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE WHOLE STORY</span>
      <h2 id="compare-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(32px, 3.7vw, 54.4px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Your tracker sees today. "}<em style={{"color": "#0B5D55"}}>Aurea sees the years ahead.</em></h2>
    </div>
    <p style={{"flex": "1 1 360px", "minWidth": "0", "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Keep your watch. We’ll bring its data in and fill in everything it can’t see."}</p>
  </div>
  {/* Custom visual comparison, not from the canvas: keep when regenerating. */}
  <Compare />
</section>


<section id="how" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "80px 40px", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "center"}}>
  <div style={{"flex": "1 1 480px", "minWidth": "0"}}>
    <img src="/img/runner-park.jpg" alt="A man in his fifties running through a green park" style={{"display": "block", "width": "100%", "height": "600px", "objectFit": "cover", "borderRadius": "28px"}} />
  </div>
  <div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE AUREA WAY</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(32px, 3.5vw, 51.2px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"From guessing to knowing, "}<em>in three steps.</em></h2>
      <a href="/approach" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "44px", "color": "#0B5D55", "textDecoration": "none", "fontSize": "16px", "fontWeight": "500", "borderBottom": "1px solid #0B5D55"}}>{"Explore our approach "}<span aria-hidden="true">→</span></a>
    </div>
    <div style={{"display": "flex", "flexDirection": "column"}}>
      <div style={{"display": "flex", "gap": "28px", "padding": "28px 0", "borderTop": "1px solid #DDD6CA"}}>
        <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "27px", "color": "#0B5D55"}}>01</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "20px", "fontWeight": "500"}}>See inside</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>The clearest picture of your health you’ve ever had.</span></div>
      </div>
      <div style={{"display": "flex", "gap": "28px", "padding": "28px 0", "borderTop": "1px solid #DDD6CA"}}>
        <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "27px", "color": "#0B5D55"}}>02</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "20px", "fontWeight": "500"}}>Act early</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Find out what matters for you, and what to do about it, years before it becomes a problem.</span></div>
      </div>
      <div style={{"display": "flex", "gap": "28px", "padding": "28px 0", "borderTop": "1px solid #DDD6CA", "borderBottom": "1px solid #DDD6CA"}}>
        <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "27px", "color": "#0B5D55"}}>03</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "20px", "fontWeight": "500"}}>Live longer, better</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Feel the difference now, and keep feeling it for decades.</span></div>
      </div>
    </div>
  </div>
</section>


<section aria-labelledby="team-h" style={{"borderTop": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "80px 40px", "display": "flex", "flexDirection": "column", "gap": "44px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "gap": "40px 72px", "alignItems": "flex-end"}}>
      <div style={{"flex": "1 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE WORK BEHIND AUREA</span>
        <h2 id="team-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(32px, 3.7vw, 54.4px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"We did the hard work, "}<em style={{"color": "#0B5D55"}}>so it feels easy for you.</em></h2>
      </div>
      <p style={{"flex": "1 1 380px", "minWidth": "0", "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856"}}>Aurea is built by world-class technology leaders, scientists and doctors. They’ve spent years getting the details right, so you never have to think about them.</p>
    </div>
    <div style={{"display": "flex", "flexWrap": "wrap", "gap": "48px 72px", "alignItems": "stretch"}}>
      <div style={{"flex": "1 1 420px", "minWidth": "0", "borderRadius": "28px", "background": "#0E1E22", "color": "#F6F2EA", "padding": "clamp(36px, 4vw, 56px)", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "40px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>{"RESEARCH & DEVELOPMENT"}</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"}}>
          <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(51.2px, 5.2vw, 83.2px)", "lineHeight": "0.85", "letterSpacing": "-0.03em"}}>17,520+</span>
          <span style={{"fontSize": "18px", "lineHeight": "1.5", "color": "#B9C4C2"}}>hours of research and development, before a single member joins.</span>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "paddingTop": "32px", "borderTop": "1px solid rgba(246,242,234,0.16)"}}>
          <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(51.2px, 5.2vw, 83.2px)", "lineHeight": "0.85", "letterSpacing": "-0.03em"}}>24M+</span>
          <span style={{"fontSize": "18px", "lineHeight": "1.5", "color": "#B9C4C2"}}>biomarker data points studied in our research, so every result you get is read against millions of others, not in isolation.</span>
        </div>
      </div>
      <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column"}}>
        <div style={{"flex": "1 1 auto", "alignItems": "center", "display": "flex", "gap": "28px", "padding": "30px 0", "borderTop": "1px solid #DDD6CA"}}>
          <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "27px", "color": "#0B5D55"}}>01</span>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.1"}}>Technology leaders</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Engineers and data experts who turn thousands of signals into a few clear answers.</span></div>
        </div>
        <div style={{"flex": "1 1 auto", "alignItems": "center", "display": "flex", "gap": "28px", "padding": "30px 0", "borderTop": "1px solid #DDD6CA"}}>
          <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "27px", "color": "#0B5D55"}}>02</span>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.1"}}>Scientists</span><span style={{"fontFamily": "inherit", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Researchers who decide what is worth measuring, and what it really means.</span></div>
        </div>
        <div style={{"flex": "1 1 auto", "alignItems": "center", "display": "flex", "gap": "28px", "padding": "30px 0", "borderTop": "1px solid #DDD6CA", "borderBottom": "1px solid #DDD6CA"}}>
          <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "27px", "color": "#0B5D55"}}>03</span>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.1"}}>Doctors</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Clinicians who make sure every recommendation is safe, sound and right for you.</span></div>
        </div>
      </div>
    </div>
  </div>
</section>


{/* Custom scroll scene, not from the canvas: keep when regenerating. */}
<MarkerConstellation />


<section aria-labelledby="data-h" style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "80px 40px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "gap": "32px 72px", "alignItems": "flex-end"}}>
      <div style={{"flex": "1 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>ALL OF YOU, IN ONE PLACE</span>
        <h2 id="data-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(32px, 3.7vw, 54.4px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Your body has been keeping records. "}<em style={{"color": "#0B5D55"}}>Now you can read them.</em></h2>
      </div>
      <p style={{"flex": "1 1 380px", "minWidth": "0", "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856"}}>Right now your health is probably spread across old results, forgotten apps and a bit of guesswork. Aurea brings it all into one place, and it all belongs to you.</p>
    </div>
    <ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "16px"}}>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.05"}}>Your biomarkers</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>What’s going on with your heart, metabolism, hormones, organs and more.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3c0 6 8 6 8 12s-8 6-8 6"></path><path d="M16 3c0 6-8 6-8 12s8 6 8 6"></path><path d="M9 7h6"></path><path d="M9 17h6"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.05"}}>Your genes</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>What you were born with, and what it means for the years ahead.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.05"}}>Your daily signals</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Sleep, heart rate, activity and recovery, from the devices you already wear.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16"></path><path d="M4 12h16"></path><path d="M4 18h10"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.05"}}>Your habits</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>The food you eat, how you feel and how you live, in a few quick taps.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.05"}}>Your history</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Past results and family history, so nothing is ever seen out of context.</span>
      </li>
    </ul>
    <p style={{"margin": "0", "fontSize": "14px", "color": "#5A6866"}}>Genetic insights are included with selected memberships.</p>
  </div>
</section>


<section style={{"background": "#0E1E22", "color": "#F6F2EA"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "80px 40px", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "center"}}>
    <div style={{"flex": "1 1 460px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>FOR MEMBERS</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(32px, 3.7vw, 54.4px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Your health, in one "}<em style={{"color": "#7FD8C8"}}>quiet</em>{" place."}</h2>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.55", "color": "#B9C4C2", "maxWidth": "440px"}}>Everything your body’s telling you, on one calm screen. Clear answers, gentle nudges and progress you can actually see.</p>
      <a href="#join" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "background": "#F6F2EA", "color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>{"Request early access "}<span aria-hidden="true">→</span></a>
    </div>
    <div aria-label="The Aurea app, by day and by night. Sample data." role="img" style={{"flex": "1 1 520px", "minWidth": "0", "position": "relative", "height": "640px", "display": "flex", "justifyContent": "center", "alignItems": "center"}}>
      <div aria-hidden="true" style={{"position": "absolute", "inset": "10% 15%", "borderRadius": "50%", "background": "radial-gradient(closest-side, rgba(127,216,200,0.22), rgba(127,216,200,0))", "filter": "blur(10px)"}}></div>
      <img src="/img/app-home-night.webp" alt="" style={{"position": "absolute", "height": "86%", "width": "auto", "transform": "translateX(38%) rotate(4deg)", "opacity": "0.9", "filter": "drop-shadow(0 30px 50px rgba(0,0,0,0.45))"}} />
      <img src="/img/app-home-day.webp" alt="" style={{"position": "relative", "height": "96%", "width": "auto", "transform": "translateX(-18%)", "filter": "drop-shadow(0 40px 60px rgba(0,0,0,0.5))"}} />
    </div>
  </div>
</section>


<section id="membership" style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "80px 40px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px"}}>
      <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "760px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE MEMBERSHIP</span>
        <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(32px, 3.7vw, 54.4px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Attention, "}<em>not appointments.</em></h2>
      </div>
      <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}><a href="/membership" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "border": "1px solid #0E1E22", "color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>Explore membership</a><a href="#join" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a></div>
    </div>
    <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(300px, 1fr))", "gap": "20px"}}>
      <div style={{"borderRadius": "24px", "overflow": "hidden", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column"}}>
        <img src="/img/runner-avenue.jpg" alt="A man running along a tree-lined avenue" style={{"display": "block", "width": "100%", "height": "300px", "objectFit": "cover", "objectPosition": "center 40%"}} />
        <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "26px", "lineHeight": "1.05"}}>Known, not numbered</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>{"Care that remembers who you are and what you're working towards."}</span></div>
      </div>
      <div style={{"borderRadius": "24px", "overflow": "hidden", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column"}}>
        <img src="/img/smile.jpg" alt="A smiling woman in activewear with her hands together" style={{"display": "block", "width": "100%", "height": "300px", "objectFit": "cover", "objectPosition": "center 20%"}} />
        <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "26px", "lineHeight": "1.05"}}>Built around your life</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Effortless, private and on your terms. No waiting rooms.</span></div>
      </div>
      <div style={{"borderRadius": "24px", "overflow": "hidden", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column"}}>
        <img src="/img/hands.jpg" alt="Two older hands holding each other, in black and white" style={{"display": "block", "width": "100%", "height": "300px", "objectFit": "cover"}} />
        <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "26px", "lineHeight": "1.05"}}>For the people you love</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Because the best years are the ones you share.</span></div>
      </div>
    </div>
  </div>
</section>


<section aria-labelledby="value-h" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "72px 40px", "display": "flex", "flexWrap": "wrap", "gap": "48px 72px", "alignItems": "center"}}>
  <div style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "40px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "18px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>WHY MEMBERS JOIN</span>
      <h2 id="value-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(28.8px, 3vw, 44.8px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"The best investment "}<em style={{"color": "#0B5D55"}}>{"you'll ever make in yourself."}</em></h2>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "460px"}}>One membership, all year, for the clearest view of your health you have ever had.</p>
    </div>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "paddingTop": "28px", "borderTop": "1px solid #DDD6CA"}}>
      <div role="group" aria-label="Choose your currency" style={{"display": "inline-flex", "alignSelf": "flex-start", "padding": "4px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "gap": "4px"}}>
        {currencies.map((c) => (<Fragment key={c.code}>
          <button type="button" onClick={c.pick} aria-pressed={c.pressed} style={c.style}>{c.code}</button>
        </Fragment>))}
      </div>
      <span style={{"fontSize": "14px", "color": "#5A6866"}}>Membership from</span>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(51.2px, 5.6vw, 83.2px)", "lineHeight": "0.9", "letterSpacing": "-0.03em"}}>{price}<span style={{"fontSize": "0.32em", "letterSpacing": "0", "color": "#4A5856"}}>{" a year"}</span></span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>{perDay}</span>
      <a href="#join" style={{"alignSelf": "flex-start", "marginTop": "12px", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a>
    </div>
  </div>
  <ul style={{"flex": "1 1 520px", "minWidth": "0", "margin": "0", "padding": "8px 32px", "listStyle": "none", "display": "flex", "flexDirection": "column", "alignSelf": "center", "borderRadius": "28px", "background": "#FFFFFF", "border": "1px solid #E3DDD2"}}>
    <li style={{"padding": "24px 0", "display": "grid", "gridTemplateColumns": "44px 1fr", "columnGap": "16px", "rowGap": "6px", "alignItems": "start"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"gridRow": "span 2", "marginTop": "2px"}}><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.1"}}>{"See what's coming"}</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Spot early signs long before they become symptoms, while there is still time to change course.</span>
    </li>
    <li style={{"borderTop": "1px solid #ECE7DE", "padding": "24px 0", "display": "grid", "gridTemplateColumns": "44px 1fr", "columnGap": "16px", "rowGap": "6px", "alignItems": "start"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"gridRow": "span 2", "marginTop": "2px"}}><path d="M4 19V5"></path><path d="M4 19h16"></path><path d="M7 15l4-4 3 3 5-6"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.1"}}>Know exactly what to do</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>A personal plan for food, movement, sleep and more, that changes as you do.</span>
    </li>
    <li style={{"borderTop": "1px solid #ECE7DE", "padding": "24px 0", "display": "grid", "gridTemplateColumns": "44px 1fr", "columnGap": "16px", "rowGap": "6px", "alignItems": "start"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"gridRow": "span 2", "marginTop": "2px"}}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.1"}}>Answers, any day</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Ask about your results whenever you like, with experts there when it matters.</span>
    </li>
    <li style={{"borderTop": "1px solid #ECE7DE", "padding": "24px 0", "display": "grid", "gridTemplateColumns": "44px 1fr", "columnGap": "16px", "rowGap": "6px", "alignItems": "start"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"gridRow": "span 2", "marginTop": "2px"}}><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1.1"}}>Feel the difference</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Watch your numbers improve, and feel it in your energy, sleep and mood.</span>
    </li>
  </ul>
</section>


{/* Custom FAQ, not from the canvas: keep when regenerating. Buyer questions, written to convert. */}
<section id="faq" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "72px 40px", "display": "flex", "flexWrap": "wrap", "gap": "56px 80px", "alignItems": "flex-start"}}>
  <div className="faq-intro" style={{"flex": "1 1 300px", "maxWidth": "380px", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>BEFORE YOU JOIN</span>
    <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(30.4px, 3vw, 43.2px)", "lineHeight": "1.02", "letterSpacing": "-0.01em"}}>{"The questions "}<em>people ask first.</em></h2>
    <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Straight answers on value, privacy and who Aurea is for. Anything else, we reply personally."}</p>
    <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px", "marginTop": "6px"}}>
      <a href="#join" className="au-btn" style={{"display": "inline-flex", "alignItems": "center", "minHeight": "48px", "padding": "0 26px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "15px", "fontWeight": "500", "textDecoration": "none"}}>Reserve a founding place</a>
      <a href="mailto:hello@aurealife.co" style={{"fontSize": "15px", "fontWeight": "500"}}>hello@aurealife.co</a>
    </div>
  </div>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "borderBottom": "1px solid #DDD6CA"}}>
    {[
      ["I feel healthy. Is Aurea worth it for me?", <>{"That is exactly when it is worth most. The things that shorten healthy life build quietly for years before you feel them. Aurea shows you where you stand now, while there is still time to change the outcome."}</>],
      ["How is this different from my yearly check-up or my tracker?", <>{"A check-up looks for what has already gone wrong. A tracker counts steps and sleep. Aurea reads more than 120 biomarkers as one picture of you, follows them over time, and tells you what to do next."}</>],
      ["What do I get as a member?", <>{"A complete view of your health, a clear personal plan, your results in a private app that grows with you, and a team of scientists and doctors behind every reading, all year round."}</>],
      ["How much is it?", <>{"Membership starts at "}{price}{" a year. "}{perDay}{" Founding members are invited first and hear about their founding benefits before anyone else."}</>],
      ["Can I give Aurea to my parents?", <>{"Yes. Many people join for a mother or father. Reserve a place for them, and we will look after the rest with care."}</>],
      ["Can my company offer Aurea to our team?", <>{"Yes. We work with employers who want healthier, longer careers for their people. Write to "}<a href="mailto:hello@aurealife.co">hello@aurealife.co</a>{" and we will set up a conversation."}</>],
      ["Who sees my health information?", <>{"You, and only the people you choose. Your information is private, protected and handled to the highest standard."}</>],
      ["Does Aurea replace my doctor?", <>{"No. Aurea works alongside the care you already have, and gives you far clearer information to bring to it."}</>],
      ["When and where can I join?", <>{"We open to founding members first. Join the waitlist, and we will invite you personally as soon as a place opens where you live."}</>],
    ].map(([q, a], i) => (
      <details key={i} className="faq-item" style={{"borderTop": "1px solid #DDD6CA"}}>
        <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "20px", "padding": "20px 0", "fontSize": "18px", "fontWeight": "500", "lineHeight": "1.35"}}>{q}<span className="au-plus" aria-hidden="true" style={{"flex": "0 0 auto", "width": "32px", "height": "32px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontSize": "18px", "color": "#0B5D55", "transition": "transform .35s cubic-bezier(.2,.7,.2,1), background-color .25s"}}>+</span></summary>
        <p style={{"margin": "0", "padding": "0 56px 22px 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{a}</p>
      </details>
    ))}
  </div>
</section>


<section id="join" style={{"padding": "0 40px 80px"}}>
  <div style={{"maxWidth": "1240px", "margin": "0 auto", "borderRadius": "32px", "overflow": "hidden", "background": "#0B5D55", "color": "#F6F2EA", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch"}}>
    <div style={{"flex": "1 1 420px", "minWidth": "0", "minHeight": "460px", "position": "relative"}}>
      <img src="/img/stretch.jpg" alt="" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 25%"}} />
    </div>
    <div style={{"flex": "1 1 520px", "minWidth": "0", "padding": "clamp(40px, 6vw, 80px)", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "24px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#BFEBE2"}}>FOUNDING MEMBERS</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(35.2px, 4vw, 57.6px)", "lineHeight": "1"}}>{"Your next fifty years "}<em>start today.</em></h2>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.55", "color": "#D6ECE7", "maxWidth": "440px"}}>Join the waitlist for early access, founding-member benefits and first word when doors open.</p>
      {!joined && (<>
        <form id="wl-home-1" onSubmit={join} style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "padding": "8px", "borderRadius": "999px", "background": "#FFFFFF", "maxWidth": "520px"}}>
          <label htmlFor="join-email" style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Email address</label>
          <input id="join-email" type="email" required placeholder="Your email address" style={{"flex": "1 1 220px", "minWidth": "0", "minHeight": "48px", "padding": "0 18px", "border": "0", "background": "transparent", "fontSize": "16px", "color": "#0E1E22", "outline": "none"}} name="email" autoComplete="email" /><input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
          <button type="submit" style={{"minHeight": "48px", "padding": "0 26px", "border": "0", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "15px", "fontWeight": "500", "cursor": "pointer"}}>Join the waitlist</button>
        </form>
        <p className="au-consent">We&apos;ll only email you about Aurea. Unsubscribe any time.</p>
        <HeardAbout form="wl-home-1" dark={true} />
      </>)}
      {joined && (<>
        <p role="status" style={{"margin": "0", "fontSize": "18px", "color": "#FFFFFF"}}>{"Almost there. Check your inbox to confirm your place."}</p>
      </>)}{error ? <p role="alert" style={{ margin: 0, fontSize: 14, color: "#B3261E" }}>{error}</p> : null}
      <div style={{"display": "flex", "alignItems": "center", "gap": "12px"}}><span aria-hidden="true" style={{"display": "inline-flex"}}><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#F6F2EA", "border": "2px solid #0B5D55", "marginLeft": "0px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#C98A2E", "border": "2px solid #0B5D55", "marginLeft": "-10px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#0E1E22", "border": "2px solid #0B5D55", "marginLeft": "-10px"}}></span><span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#7FCFC2", "border": "2px solid #0B5D55", "marginLeft": "-10px"}}></span></span><span style={{"fontSize": "14px", "color": "#D6ECE7"}}>{"Join "}<strong style={{"fontWeight": "600"}}>{waitlistCount}</strong>{" people already on the list"}</span></div>
      <span style={{"fontSize": "13px", "color": "#BFEBE2"}}>{"Membership from "}{price}{" a year."}</span>
    </div>
  </div>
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
        <a href="#join" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "46px", "padding": "0 22px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "14px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a>
      </div>
      <div style={{"display": "flex", "flexWrap": "wrap", "gap": "40px 64px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>EXPLORE</span><a href="/approach" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Our approach</a><a href="/biology" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Your biology</a><a href="/membership" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Membership</a><a href="#faq" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Questions</a></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>WHO IT&#39;S FOR</span><a href="/for-you" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>For you</a><a href="/for-family" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>For your family</a><a href="/for-employers" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>For employers</a><a href="/health-check" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>Healthy Years Check</a></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>FOLLOW</span><div style={{"display": "flex", "gap": "10px"}}><a href="https://instagram.com/aurealife" aria-label="Aurea on Instagram" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg></a><a href="https://x.com/aurealife" aria-label="Aurea on X" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.33l4.38 5.79L17.75 3zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47z"></path></svg></a><a href="https://facebook.com/aurealife" aria-label="Aurea on Facebook" style={{"width": "44px", "height": "44px", "borderRadius": "999px", "border": "1px solid #DDD6CA", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#0E1E22", "textDecoration": "none"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9V7.5c0-.83.67-1.5 1.5-1.5H17V3h-2.5A4.5 4.5 0 0 0 10 7.5V9H8v3h2v9h4v-9h2.6l.4-3z"></path></svg></a></div></div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}><span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0E1E22"}}>COMPANY</span><a href="mailto:hello@aurealife.co" style={{"color": "#3E4C4A", "textDecoration": "none", "fontSize": "15px"}}>hello@aurealife.co</a></div>
      </div>
    </div>
    <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "paddingTop": "24px", "borderTop": "1px solid #DDD6CA", "fontSize": "13px", "color": "#6B7674"}}>
      <span>© 2026 Aurea Life Science Limited. All rights reserved.</span>
      <span style={{"maxWidth": "640px"}}>Aurea does not replace emergency care or your own doctor. If you feel unwell, contact your doctor or local emergency services.</span>
    </div>
  </div>
</footer>

</>
  );
}
