"use client";

import { Fragment } from "react";
import { site } from "@/lib/site";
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


<header id="top" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "32px 40px 96px", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch", "gap": "56px"}}>
  <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "28px", "padding": "24px 0"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>A PRIVATE HEALTH MEMBERSHIP</span>
    <h1 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(48px, 5.6vw, 84px)", "lineHeight": "1", "letterSpacing": "-0.035em"}}>{"Live to 100. "}<em style={{"color": "#0B5D55"}}>{"Healthy all the way."}</em></h1>
    <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "1.55", "color": "#4A5856", "maxWidth": "480px"}}>Your fitness tracker counts steps. Aurea reads what is happening inside you, years before you would ever feel it, and shows you exactly what to do about it.</p>

    {!joined && (<>
      <form onSubmit={join} style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "padding": "8px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "maxWidth": "520px", "boxShadow": "0 10px 30px rgba(14,30,34,0.06)"}}>
        <label htmlFor="hero-email" style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>Email address</label>
        <input id="hero-email" type="email" required placeholder="Your email address" style={{"flex": "1 1 220px", "minWidth": "0", "minHeight": "48px", "padding": "0 18px", "border": "0", "background": "transparent", "fontSize": "16px", "color": "#0E1E22", "outline": "none"}} name="email" autoComplete="email" /><input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
        <button type="submit" style={{"minHeight": "48px", "padding": "0 26px", "border": "0", "borderRadius": "999px", "background": "#0B5D55", "color": "#FFFFFF", "fontSize": "15px", "fontWeight": "500", "cursor": "pointer"}}>Join the waitlist</button>
      </form>
    </>)}
    {joined && (<>
      <div role="status" style={{"display": "flex", "alignItems": "center", "gap": "12px", "padding": "16px 20px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "maxWidth": "520px"}}>
        <span style={{"width": "28px", "height": "28px", "borderRadius": "999px", "background": "#0B5D55", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></span>
        <span style={{"fontSize": "15px"}}>{"You're on the list. We'll be in touch before doors open."}</span>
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
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "30px", "lineHeight": "1.05"}}>By invitation.<br /><em style={{"color": "#0B5D55"}}>Limited places.</em></span>
    </div>
  </div>
</header>


<section style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexDirection": "column", "gap": "64px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "18px", "maxWidth": "900px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#9A5B00"}}>THE BLIND SPOT</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(44px, 5.4vw, 80px)", "lineHeight": "1", "letterSpacing": "-0.02em"}}>{"Feeling fine is not the same as being fine. "}<em style={{"color": "#9A5B00"}}>Your body whispers for years before it shouts.</em></h2>
    </div>
    <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(280px, 1fr))", "gap": "0 40px"}}>
      <div style={{"padding": "36px 32px 8px 0", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "22px", "color": "#9A5B00"}}>i.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "34px", "lineHeight": "1.05"}}>Your tracker sees the surface</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "340px"}}>{"Steps, sleep and heart rate are useful. But they can't see your blood, your hormones or your genes, where most problems begin."}</span>
      </div>
      <div style={{"padding": "36px 32px 8px 0", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "22px", "color": "#9A5B00"}}>ii.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "34px", "lineHeight": "1.05"}}>Problems build in silence</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "340px"}}>{"The conditions that shorten lives often grow quietly for years. By the time you feel them, they've had a long head start."}</span>
      </div>
      <div style={{"padding": "36px 32px 8px 0", "borderTop": "1px solid #DDD6CA", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "22px", "color": "#9A5B00"}}>iii.</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "34px", "lineHeight": "1.05"}}>Check-ups arrive too late</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "340px"}}>Most care begins when something hurts. By then, the simplest fixes are often gone.</span>
      </div>
    </div>
    <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(30px, 3.2vw, 44px)", "lineHeight": "1.1"}}>{"In two, three, five years, your body will tell you what is wrong. "}<em style={{"color": "#0B5D55"}}>Aurea helps you hear it today.</em></p>
  </div>
</section>


<section aria-labelledby="compare-h" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px 40px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
  <div style={{"display": "flex", "flexWrap": "wrap", "gap": "32px 72px", "alignItems": "flex-end"}}>
    <div style={{"flex": "1 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE WHOLE STORY</span>
      <h2 id="compare-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.6vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Your tracker sees today. "}<em style={{"color": "#0B5D55"}}>Aurea sees the years ahead.</em></h2>
    </div>
    <p style={{"flex": "1 1 360px", "minWidth": "0", "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Keep your watch. Aurea brings its data in, then adds everything it can't see."}</p>
  </div>
  <div style={{"overflowX": "auto", "borderRadius": "28px", "background": "#FFFFFF", "border": "1px solid #E3DDD2"}}>
    <table style={{"width": "100%", "minWidth": "860px", "borderCollapse": "collapse", "textAlign": "left"}}>
      <caption style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>How a fitness tracker and a routine check-up compare with Aurea</caption>
      <thead>
        <tr>
          <th scope="col" style={{"width": "22%", "padding": "28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#6B7674"}}></th>
          <th scope="col" style={{"width": "24%", "padding": "28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#6B7674"}}>YOUR FITNESS TRACKER</th>
          <th scope="col" style={{"width": "24%", "padding": "28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#6B7674"}}>A ROUTINE CHECK-UP</th>
          <th scope="col" style={{"width": "30%", "padding": "28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "background": "#0E1E22", "color": "#7FD8C8", "borderTopRightRadius": "28px"}}>AUREA</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row" style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px"}}>What it sees</th>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Movement, sleep and heart rate</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>A handful of numbers</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid rgba(246,242,234,0.12)", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "16px", "lineHeight": "1.55"}}>120+ signals from inside your body, plus your tracker</td>
        </tr>
        <tr>
          <th scope="row" style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px"}}>When it helps</th>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Today</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>When something already feels wrong</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid rgba(246,242,234,0.12)", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "16px", "lineHeight": "1.55"}}>Years ahead, and all year round</td>
        </tr>
        <tr>
          <th scope="row" style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px"}}>What you get</th>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Scores and streaks</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>“Come back if it gets worse”</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid rgba(246,242,234,0.12)", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "16px", "lineHeight": "1.55"}}>A clear plan for food, movement, sleep and more</td>
        </tr>
        <tr>
          <th scope="row" style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px"}}>Who is behind it</th>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>An algorithm</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid #ECE7DE", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>A busy doctor, for a few minutes</td>
          <td style={{"padding": "26px 28px", "borderBottom": "1px solid rgba(246,242,234,0.12)", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "16px", "lineHeight": "1.55"}}>Scientists, doctors and technology, working together</td>
        </tr>
        <tr>
          <th scope="row" style={{"padding": "26px 28px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "22px"}}>Your information</th>
          <td style={{"padding": "26px 28px", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>In one app</td>
          <td style={{"padding": "26px 28px", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Scattered across clinics and paper</td>
          <td style={{"padding": "26px 28px", "background": "#0E1E22", "color": "#F6F2EA", "fontSize": "16px", "lineHeight": "1.55", "borderBottomRightRadius": "28px"}}>In one private place that is yours</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>


<section id="how" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexWrap": "wrap", "gap": "72px", "alignItems": "center"}}>
  <div style={{"flex": "1 1 480px", "minWidth": "0"}}>
    <img src="/img/runner-park.jpg" alt="A man in his fifties running through a green park" style={{"display": "block", "width": "100%", "height": "600px", "objectFit": "cover", "borderRadius": "28px"}} />
  </div>
  <div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "16px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE AUREA WAY</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 64px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"From guessing to knowing. "}<em>In three simple steps.</em></h2>
      <a href="/approach" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "44px", "color": "#0B5D55", "textDecoration": "none", "fontSize": "16px", "fontWeight": "500", "borderBottom": "1px solid #0B5D55"}}>{"Explore our approach "}<span aria-hidden="true">→</span></a>
    </div>
    <div style={{"display": "flex", "flexDirection": "column"}}>
      <div style={{"display": "flex", "gap": "28px", "padding": "28px 0", "borderTop": "1px solid #DDD6CA"}}>
        <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55"}}>01</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "20px", "fontWeight": "500"}}>See inside</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>The clearest picture of your health you have ever had, from the inside out.</span></div>
      </div>
      <div style={{"display": "flex", "gap": "28px", "padding": "28px 0", "borderTop": "1px solid #DDD6CA"}}>
        <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55"}}>02</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "20px", "fontWeight": "500"}}>Act early</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Know what matters for you, and exactly what to do, years before it becomes a problem.</span></div>
      </div>
      <div style={{"display": "flex", "gap": "28px", "padding": "28px 0", "borderTop": "1px solid #DDD6CA", "borderBottom": "1px solid #DDD6CA"}}>
        <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55"}}>03</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "20px", "fontWeight": "500"}}>Live longer, better</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Feel the difference now, and keep it for decades to come.</span></div>
      </div>
    </div>
  </div>
</section>


<section id="biology" style={{"borderTop": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexWrap": "wrap", "gap": "72px", "alignItems": "center"}}>
    <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>NOTHING ARTIFICIAL</span>
      <div style={{"display": "flex", "alignItems": "baseline", "flexWrap": "wrap", "gap": "8px 20px"}}>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(120px, 15vw, 220px)", "lineHeight": "0.8", "letterSpacing": "-0.03em", "color": "#0B5D55"}}>120+</span>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(32px, 3.4vw, 48px)", "lineHeight": "1.05"}}>data points.<br /><em>All of them yours.</em></span>
      </div>
      <p style={{"margin": "8px 0 0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(28px, 2.8vw, 40px)", "lineHeight": "1.1"}}>{"Just biology. Just what's already in your body."}</p>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "500px"}}>No guesswork. No averages borrowed from other people. Everything Aurea tells you begins with what is truly happening inside you.</p>
      <a href="/biology" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "44px", "color": "#0B5D55", "textDecoration": "none", "fontSize": "16px", "fontWeight": "500", "borderBottom": "1px solid #0B5D55"}}>{"Discover your biology "}<span aria-hidden="true">→</span></a>
    </div>
    <div role="img" aria-label="A field of 120 dots, one for each data point Aurea reads from your body" style={{"flex": "1 1 420px", "minWidth": "0", "borderRadius": "28px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "clamp(28px, 4vw, 48px)", "display": "flex", "flexDirection": "column", "gap": "28px"}}>
      <div aria-hidden="true" style={{"display": "grid", "gridTemplateColumns": "repeat(12, minmax(0, 1fr))", "gap": "14px", "justifyItems": "center"}}><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#BFE3DC"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#7FCFC2"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#12A28F"}}></span><span style={{"width": "14px", "height": "14px", "borderRadius": "999px", "background": "#0B5D55"}}></span></div>
      <div style={{"display": "flex", "justifyContent": "space-between", "flexWrap": "wrap", "gap": "8px", "paddingTop": "20px", "borderTop": "1px solid #ECE7DE", "fontSize": "14px", "color": "#5A6866"}}><span>Each dot, one signal from you</span><span style={{"color": "#0B5D55", "fontWeight": "500"}}>Read together, one clear picture</span></div>
    </div>
  </div>
</section>


<section aria-labelledby="data-h" style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "gap": "32px 72px", "alignItems": "flex-end"}}>
      <div style={{"flex": "1 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>ALL OF YOU, IN ONE PLACE</span>
        <h2 id="data-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.6vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Your body has been keeping records. "}<em style={{"color": "#0B5D55"}}>Now you can read them.</em></h2>
      </div>
      <p style={{"flex": "1 1 380px", "minWidth": "0", "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856"}}>Today your health lives in scattered results, forgotten apps and guesswork. Aurea brings every part of it together, read as one, and it all belongs to you.</p>
    </div>
    <ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "16px"}}>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Your biomarkers</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>What your blood says about your heart, metabolism, hormones, organs and more.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3c0 6 8 6 8 12s-8 6-8 6"></path><path d="M16 3c0 6-8 6-8 12s8 6 8 6"></path><path d="M9 7h6"></path><path d="M9 17h6"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Your genes</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>What you were born with, and what it means for the years ahead.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Your daily signals</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Sleep, heart rate, activity and recovery, from the devices you already wear.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16"></path><path d="M4 12h16"></path><path d="M4 18h10"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Your habits</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>The food you eat, how you feel and how you live, in a few quick taps.</span>
      </li>
      <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>
        <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Your history</span>
        <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Past results and family history, so nothing is ever seen out of context.</span>
      </li>
    </ul>
    <p style={{"margin": "0", "fontSize": "14px", "color": "#5A6866"}}>Genetic insights are included with selected memberships.</p>
  </div>
</section>


<section style={{"background": "#0E1E22", "color": "#F6F2EA"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexWrap": "wrap", "gap": "72px", "alignItems": "center"}}>
    <div style={{"flex": "1 1 460px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>FOR MEMBERS</span>
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.6vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Your health, in one "}<em style={{"color": "#7FD8C8"}}>quiet</em>{" place."}</h2>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.55", "color": "#B9C4C2", "maxWidth": "440px"}}>Everything your body is telling you, on one calm dashboard. Clear answers, gentle guidance and progress you can see.</p>
      <a href="#join" style={{"alignSelf": "flex-start", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "background": "#F6F2EA", "color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>{"Request early access "}<span aria-hidden="true">→</span></a>
    </div>
    <div style={{"flex": "1 1 520px", "minWidth": "0", "position": "relative", "height": "600px", "borderRadius": "28px", "overflow": "hidden"}}>
      <img src="/img/calm-home.jpg" alt="A woman resting at home in a calm, plant-filled room" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover"}} />
      <div aria-hidden="true" style={{"position": "absolute", "inset": "0", "background": "linear-gradient(90deg, rgba(14,30,34,0.55), rgba(14,30,34,0.1))"}}></div>
      <div role="img" aria-label="The Aurea app dashboard: 124 data points read, with a summary for each area of the body. Sample data." style={{"position": "absolute", "right": "48px", "top": "40px", "width": "260px", "height": "520px", "borderRadius": "40px", "padding": "9px", "background": "#0E1E22", "boxShadow": "0 40px 80px rgba(0,0,0,0.4)"}}>
        <div style={{"height": "100%", "boxSizing": "border-box", "borderRadius": "32px", "background": "#FBF9F5", "padding": "24px 18px 18px", "display": "flex", "flexDirection": "column", "gap": "12px", "color": "#0E1E22"}}>
          <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "baseline"}}><span style={{"fontSize": "12px", "color": "#6B7674"}}>Good morning, Amara</span><span style={{"fontSize": "10px", "letterSpacing": "0.1em", "color": "#6B7674"}}>SAMPLE</span></div>
          <div style={{"borderRadius": "18px", "background": "#0B5D55", "color": "#F6F2EA", "padding": "16px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "10px"}}>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}><span style={{"fontSize": "11px", "color": "#BFEBE2"}}>Your biology</span><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "46px", "lineHeight": "0.95"}}>124</span><span style={{"fontSize": "11px", "color": "#BFEBE2"}}>data points read</span></div>
            <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(246,242,234,0.25)" strokeWidth="6"></circle><circle cx="32" cy="32" r="26" fill="none" stroke="#F6F2EA" strokeWidth="6" strokeLinecap="round" strokeDasharray="140 164" transform="rotate(-90 32 32)"></circle></svg>
          </div>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "8px"}}>
            <div style={{"borderRadius": "14px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "padding": "10px 12px", "display": "flex", "flexDirection": "column"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1", "color": "#18704A"}}>112</span><span style={{"fontSize": "11px", "color": "#5A6866"}}>In range</span></div>
            <div style={{"borderRadius": "14px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "padding": "10px 12px", "display": "flex", "flexDirection": "column"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "24px", "lineHeight": "1", "color": "#8A5200"}}>12</span><span style={{"fontSize": "11px", "color": "#5A6866"}}>To watch</span></div>
          </div>
          <div style={{"borderRadius": "16px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "padding": "2px 14px", "display": "flex", "flexDirection": "column"}}><div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "11px 0", "fontSize": "13px", "color": "#0E1E22"}}><span>Heart</span><span style={{"padding": "3px 10px", "borderRadius": "999px", "background": "#E3F1EC", "color": "#18704A", "fontSize": "11px", "fontWeight": "500"}}>In range</span></div><div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "11px 0", "borderTop": "1px solid #ECE7DE", "fontSize": "13px", "color": "#0E1E22"}}><span>Metabolism</span><span style={{"padding": "3px 10px", "borderRadius": "999px", "background": "#F7EBD3", "color": "#8A5200", "fontSize": "11px", "fontWeight": "500"}}>Watch</span></div><div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "11px 0", "borderTop": "1px solid #ECE7DE", "fontSize": "13px", "color": "#0E1E22"}}><span>Hormones</span><span style={{"padding": "3px 10px", "borderRadius": "999px", "background": "#E3F1EC", "color": "#18704A", "fontSize": "11px", "fontWeight": "500"}}>In range</span></div><div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "11px 0", "borderTop": "1px solid #ECE7DE", "fontSize": "13px", "color": "#0E1E22"}}><span>Energy</span><span style={{"padding": "3px 10px", "borderRadius": "999px", "background": "#F7EBD3", "color": "#8A5200", "fontSize": "11px", "fontWeight": "500"}}>Watch</span></div><div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "11px 0", "borderTop": "1px solid #ECE7DE", "fontSize": "13px", "color": "#0E1E22"}}><span>Immunity</span><span style={{"padding": "3px 10px", "borderRadius": "999px", "background": "#E3F1EC", "color": "#18704A", "fontSize": "11px", "fontWeight": "500"}}>In range</span></div></div>
        </div>
      </div>
    </div>
  </div>
</section>


<section id="membership" style={{"background": "#FBF9F5", "borderTop": "1px solid #E3DDD2", "borderBottom": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexDirection": "column", "gap": "56px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px"}}>
      <div style={{"display": "flex", "flexDirection": "column", "gap": "16px", "maxWidth": "760px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE MEMBERSHIP</span>
        <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.6vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Attention, "}<em>not appointments.</em></h2>
      </div>
      <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px"}}><a href="/membership" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "border": "1px solid #0E1E22", "color": "#0E1E22", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>Explore membership</a><a href="#join" style={{"display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a></div>
    </div>
    <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(300px, 1fr))", "gap": "20px"}}>
      <div style={{"borderRadius": "24px", "overflow": "hidden", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column"}}>
        <img src="/img/runner-avenue.jpg" alt="A man running along a tree-lined avenue" style={{"display": "block", "width": "100%", "height": "300px", "objectFit": "cover", "objectPosition": "center 40%"}} />
        <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "30px", "lineHeight": "1.05"}}>Known, not numbered</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>{"Care that remembers who you are and what you're working towards."}</span></div>
      </div>
      <div style={{"borderRadius": "24px", "overflow": "hidden", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column"}}>
        <img src="/img/smile.jpg" alt="A smiling woman in activewear with her hands together" style={{"display": "block", "width": "100%", "height": "300px", "objectFit": "cover", "objectPosition": "center 20%"}} />
        <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "30px", "lineHeight": "1.05"}}>Built around your life</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Effortless, private and on your terms. No waiting rooms.</span></div>
      </div>
      <div style={{"borderRadius": "24px", "overflow": "hidden", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "display": "flex", "flexDirection": "column"}}>
        <img src="/img/hands.jpg" alt="Two older hands holding each other, in black and white" style={{"display": "block", "width": "100%", "height": "300px", "objectFit": "cover"}} />
        <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "30px", "lineHeight": "1.05"}}>For the people you love</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Because the best years are the ones you share.</span></div>
      </div>
    </div>
  </div>
</section>


<section aria-labelledby="value-h" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexWrap": "wrap", "gap": "56px 72px", "alignItems": "stretch"}}>
  <div style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "40px"}}>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "18px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>WHY MEMBERS JOIN</span>
      <h2 id="value-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.6vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"The best investment "}<em style={{"color": "#0B5D55"}}>{"you'll ever make in yourself."}</em></h2>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856", "maxWidth": "460px"}}>One membership, all year, for the clearest view of your health you have ever had.</p>
    </div>
    <div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "paddingTop": "28px", "borderTop": "1px solid #DDD6CA"}}>
      <div role="group" aria-label="Choose your currency" style={{"display": "inline-flex", "alignSelf": "flex-start", "padding": "4px", "borderRadius": "999px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "gap": "4px"}}>
        {currencies.map((c) => (<Fragment key={c.code}>
          <button type="button" onClick={c.pick} aria-pressed={c.pressed} style={c.style}>{c.code}</button>
        </Fragment>))}
      </div>
      <span style={{"fontSize": "14px", "color": "#5A6866"}}>Membership from</span>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(64px, 7vw, 104px)", "lineHeight": "0.9", "letterSpacing": "-0.03em"}}>{price}<span style={{"fontSize": "0.32em", "letterSpacing": "0", "color": "#4A5856"}}>{" a year"}</span></span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>{perDay}</span>
      <a href="#join" style={{"alignSelf": "flex-start", "marginTop": "12px", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "999px", "background": "#0E1E22", "color": "#F6F2EA", "textDecoration": "none", "fontSize": "15px", "fontWeight": "500"}}>{"Join the waitlist "}<span aria-hidden="true">→</span></a>
    </div>
  </div>
  <ul style={{"flex": "1 1 560px", "minWidth": "0", "margin": "0", "padding": "0", "listStyle": "none", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(250px, 1fr))", "gap": "16px"}}>
    <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>{"See what's coming"}</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Spot early signs long before they become symptoms, while there is still time to change course.</span>
    </li>
    <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19V5"></path><path d="M4 19h16"></path><path d="M7 15l4-4 3 3 5-6"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Know exactly what to do</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>A personal plan for food, movement, sleep and more, that changes as you do.</span>
    </li>
    <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Answers, any day</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Ask about your results whenever you like, with experts there when it matters.</span>
    </li>
    <li style={{"borderRadius": "24px", "background": "#FFFFFF", "border": "1px solid #E3DDD2", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B5D55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"></path></svg>
      <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.05"}}>Feel the difference</span>
      <span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Watch your numbers improve, and feel it in your energy, sleep and mood.</span>
    </li>
  </ul>
</section>


<section style={{"background": "#0E1E22", "color": "#F6F2EA"}}>
  <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "stretch"}}>
    <div style={{"flex": "1 1 560px", "minWidth": "0", "padding": "clamp(64px, 9vw, 140px) clamp(32px, 6vw, 96px)", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "28px"}}>
      <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>OUR MISSION</span>
      <p style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(44px, 5vw, 76px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Ninety. A hundred. "}<em style={{"color": "#7FD8C8"}}>And still fully yourself.</em></p>
      <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.55", "color": "#B9C4C2", "maxWidth": "460px"}}>Living to 90 or 100 in good health is not luck. It is achievable, and it starts with knowing what your body is telling you today. Helping you get there is why Aurea exists.</p>
    </div>
    <div style={{"flex": "1 1 480px", "minWidth": "0", "minHeight": "620px", "position": "relative"}}>
      <img src="/img/portrait.jpg" alt="Portrait of a smiling older woman in a patterned headscarf, in black and white" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "objectFit": "cover", "objectPosition": "center 25%"}} />
    </div>
  </div>
</section>


<section aria-labelledby="team-h" style={{"borderTop": "1px solid #E3DDD2"}}>
  <div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexDirection": "column", "gap": "64px"}}>
    <div style={{"display": "flex", "flexWrap": "wrap", "gap": "40px 72px", "alignItems": "flex-end"}}>
      <div style={{"flex": "1 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>THE WORK BEHIND AUREA</span>
        <h2 id="team-h" style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.6vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>{"Years of hard work, "}<em style={{"color": "#0B5D55"}}>so it feels effortless for you.</em></h2>
      </div>
      <p style={{"flex": "1 1 380px", "minWidth": "0", "margin": "0", "fontSize": "18px", "lineHeight": "1.6", "color": "#4A5856"}}>Aurea is built by world-class technology leaders, scientists and doctors. Every insight you see stands on years of research, testing and care.</p>
    </div>
    <div style={{"display": "flex", "flexWrap": "wrap", "gap": "48px 72px", "alignItems": "stretch"}}>
      <div style={{"flex": "1 1 420px", "minWidth": "0", "borderRadius": "28px", "background": "#0E1E22", "color": "#F6F2EA", "padding": "clamp(36px, 4vw, 56px)", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "40px"}}>
        <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#7FD8C8"}}>{"RESEARCH & DEVELOPMENT"}</span>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"}}>
          <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(80px, 9vw, 140px)", "lineHeight": "0.85", "letterSpacing": "-0.03em"}}>17,520+</span>
          <span style={{"fontSize": "18px", "lineHeight": "1.5", "color": "#B9C4C2"}}>hours of research and development, before a single member joins.</span>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "paddingTop": "32px", "borderTop": "1px solid rgba(246,242,234,0.16)"}}>
          <span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "clamp(56px, 6vw, 96px)", "lineHeight": "0.85", "letterSpacing": "-0.03em"}}>200,000+</span>
          <span style={{"fontSize": "18px", "lineHeight": "1.5", "color": "#B9C4C2"}}>patients in the data our technology was trained on, with over 24 million biomarker data points.</span>
        </div>
      </div>
      <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column"}}>
        <div style={{"display": "flex", "gap": "28px", "padding": "30px 0", "borderTop": "1px solid #DDD6CA"}}>
          <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55"}}>01</span>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.1"}}>Technology leaders</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Engineers and data experts who turn thousands of signals into a few clear answers.</span></div>
        </div>
        <div style={{"display": "flex", "gap": "28px", "padding": "30px 0", "borderTop": "1px solid #DDD6CA"}}>
          <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55"}}>02</span>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.1"}}>Scientists</span><span style={{"fontFamily": "inherit", "fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Researchers who decide what is worth measuring, and what it really means.</span></div>
        </div>
        <div style={{"display": "flex", "gap": "28px", "padding": "30px 0", "borderTop": "1px solid #DDD6CA", "borderBottom": "1px solid #DDD6CA"}}>
          <span style={{"flex": "none", "width": "48px", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55"}}>03</span>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "28px", "lineHeight": "1.1"}}>Doctors</span><span style={{"fontSize": "16px", "lineHeight": "1.55", "color": "#4A5856"}}>Clinicians who make sure every recommendation is safe, sound and right for you.</span></div>
        </div>
      </div>
    </div>
  </div>
</section>


<section id="faq" style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "120px 40px", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
  <div style={{"display": "flex", "flexDirection": "column", "gap": "16px"}}>
    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.18em", "color": "#0B5D55"}}>QUESTIONS</span>
    <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(40px, 4.4vw, 60px)", "lineHeight": "1.02"}}>Good to know.</h2>
  </div>
  <div style={{"columns": "2 420px", "columnGap": "72px"}}>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>I already have a fitness tracker. Why do I need Aurea?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Your tracker measures the outside: movement, sleep and heart rate. Aurea reads what is happening inside you, and brings your tracker's data in too, so you finally see the whole story."}</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Is living to 100 in good health realistic?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>For more people than ever, yes. Much of how well you age is shaped by choices made decades earlier. Aurea helps you make the right ones, early.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>What is Aurea?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>A private health membership that reads what is happening inside your body, years ahead, and helps you stay healthy to 90, 100 and beyond.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>What does Aurea look at?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>More than 120 data points, all taken from your own body. Nothing artificial and nothing assumed: just your biology.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>How is this different from a regular check-up?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>A check-up looks for what has already gone wrong. Aurea looks at the whole of you, far earlier, and keeps looking over time.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Who is Aurea for?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Adults who want to stay ahead of their health, especially if something runs in the family or a reading has ever worried you.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Do I need to be unwell to join?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Not at all. Most members feel perfectly fine. That's the best time to start."}</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Does Aurea replace my doctor?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>No. Aurea works alongside the care you already have, and gives you far better information to bring to it.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>When does Aurea open?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Soon. People on the waitlist will be invited first, as founding members.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>What happens after I join the waitlist?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"You'll receive a confirmation, then a personal invitation when a founding place opens for you."}</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Can I join with my family?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Yes. Founding members will be able to bring the people they love.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>Is my data private?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>Yes. Your health information is yours. We never sell it.</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>How much will membership cost?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Membership starts at "}{price}{" a year. Founding members hear the full details, and their benefits, first."}</p>
    </details>
    <details style={{"breakInside": "avoid", "borderTop": "1px solid #DDD6CA", "padding": "24px 0"}}>
      <summary style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "fontSize": "19px", "fontWeight": "500", "minHeight": "44px"}}>How can I reach the team?<span className="au-plus" aria-hidden="true" style={{"fontFamily": "var(--font-fraunces), Georgia, serif", "fontSize": "32px", "color": "#0B5D55", "transition": "transform .2s"}}>+</span></summary>
      <p style={{"margin": "10px 0 0", "fontSize": "16px", "lineHeight": "1.6", "color": "#4A5856"}}>{"Write to us at "}<a href="mailto:hello@aurealife.co">hello@aurealife.co</a>. We would love to hear from you.</p>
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
      <h2 style={{"margin": "0", "fontFamily": "var(--font-fraunces), Georgia, serif", "fontWeight": "400", "fontSize": "clamp(44px, 5vw, 72px)", "lineHeight": "1"}}>{"Your next fifty years "}<em>start today.</em></h2>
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
      <span style={{"maxWidth": "640px"}}>Aurea does not replace emergency care or your own doctor. If you feel unwell, contact your doctor or local emergency services.</span>
    </div>
  </div>
</footer>

</>
  );
}
