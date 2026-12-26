/* Small pictures of the app at work. The people and readings shown are made up. */

export const About = (
  <div className="ui ui-card">
    <p className="ui-t">What matters most to you?</p>
    <ul className="ui-picks">
      <li className="on">More energy</li><li>Better sleep</li><li className="on">Family history</li><li className="on">Staying strong</li>
    </ul>
  </div>
);

export const Reading = (
  <div className="ui ui-phone">
    <p className="ui-t">Your reading</p>
    <p className="ui-s">Reviewed by our clinical team</p>
    <ul>
      {[["Heart", "On track", 88], ["Blood sugar", "On track", 80], ["Vitamins", "Needs a hand", 38], ["Thyroid", "On track", 74], ["Liver", "On track", 91], ["Kidneys", "On track", 84]].map(([n, s, v]) => (
        <li key={n}>
          <span>{n}</span><i className={s === "On track" ? undefined : "watch"}>{s}</i>
          <b><u style={{ width: `${v}%` }} className={s === "On track" ? undefined : "watch"} /></b>
        </li>
      ))}
    </ul>
  </div>
);

export const Plan = (
  <div className="ui ui-card">
    <p className="ui-t">This week, start here</p>
    <ul className="ui-do">
      <li><span>Walk after dinner</span><i>For steadier blood sugar</i></li>
      <li><span>Oily fish, twice</span><i>For your omega-3</i></li>
    </ul>
  </div>
);

const trend = (end: string) => (
  <div className="ui ui-card">
    <div className="ui-row"><p className="ui-t">Vitamin D</p><i>Back on track</i></div>
    <svg viewBox="0 0 260 74" role="img" aria-label="A line rising from low on day 1 into the healthy range at the end">
      <rect x="0" y="6" width="260" height="28" rx="6" fill="#dcefe9" />
      <path d="M10 64 C70 62 96 46 130 38 S210 22 248 18" fill="none" stroke="#0b5d55" strokeWidth="3" strokeLinecap="round" />
      <circle cx="10" cy="64" r="6" fill="#ffc247" stroke="#fff" strokeWidth="2" />
      <circle cx="248" cy="18" r="6" fill="#0b5d55" stroke="#fff" strokeWidth="2" />
    </svg>
    <div className="ui-row ui-s"><span>Day 1</span><span>{end}</span></div>
  </div>
);

export const Progress = trend("Month 12");
export const HalfYear = trend("Month 6");

export const Chat = (
  <div className="ui ui-chat">
    <p className="me">Can I have coffee before my next reading?</p>
    <p>Black coffee can nudge a few markers, so keep it to water that morning. Coffee after is fine.</p>
  </div>
);

export const Review = (
  <div className="ui ui-card">
    <p className="ui-t">Your year, side by side</p>
    <ul className="ui-do ui-then">
      <li><span>Vitamin D</span><i>Low</i><i className="ok">On track</i></li>
      <li><span>Iron stores</span><i>Low</i><i className="ok">On track</i></li>
      <li><span>Blood sugar</span><i>Rising</i><i className="ok">Steady</i></li>
    </ul>
  </div>
);
