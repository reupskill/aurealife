/* What Aurea is for, in one picture: problems build quietly for years, and that's when we look.
   The curve is a drawing of the idea, not data, so it carries no numbers. */
export function QuietYears() {
  return (
    <section className="quiet" aria-labelledby="quiet-years-h">
      <div className="wrap sec">
        <div className="head">
          <h2 id="quiet-years-h" className="d2">Serious illness often starts quietly. That&apos;s where Aurea looks.</h2>
          <p className="lede">Your body changes long before you feel it. We check for those early changes, tell you what they mean, and help you turn them around while there&apos;s still plenty of time.</p>
        </div>
        <div className="quiet-fig">
          <svg viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 246 C420 240 640 214 800 150 S1080 20 1200 8 L1200 260 L0 260 Z" fill="#0d3b36" opacity=".09" />
            <clipPath id="quiet-clip"><rect x="360" width="528" height="260" /></clipPath>
            <path clipPath="url(#quiet-clip)" d="M0 246 C420 240 640 214 800 150 S1080 20 1200 8 L1200 260 L0 260 Z" fill="#0d3b36" opacity=".14" />
            <path d="M0 246 C420 240 640 214 800 150 S1080 20 1200 8" fill="none" stroke="#0d3b36" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="quiet-at quiet-us"><p><strong>Aurea looks here</strong>You feel fine. Small changes still go a long way.</p><i /></div>
          <div className="quiet-at quiet-late"><p><strong>Most people find out here</strong>Something finally hurts, or a scan finds it.</p><i /></div>
          <p className="quiet-gap">The years you get to use</p>
        </div>
        <ul className="quiet-you">
          <li><strong>You see</strong> how your heart, hormones, kidneys, liver and nutrition are really doing.</li>
          <li><strong>You understand</strong> what&apos;s fine, what&apos;s drifting and what needs a doctor soon.</li>
          <li><strong>You act</strong> on one clear plan, with a team beside you all year.</li>
        </ul>
      </div>
    </section>
  );
}
