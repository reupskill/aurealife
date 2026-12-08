"use client";

import { HeardAbout } from "@/components/HeardAbout";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Guide, type GuideSection } from "@/components/Guide";
import { Em, Honeypot, button, cream, eyebrow, h1, h2, input, ink, lede, paper, srOnly, useLead, wrap } from "@/components/lead";

const OPEN: GuideSection[] = [
  {
    title: "Most serious illness starts quietly",
    body: (
      <>
        <p style={{ margin: 0 }}>
          Long-term conditions such as heart disease, stroke, cancer and diabetes cause around three in four deaths worldwide, according to the World Health Organization. Most of them build for years with no symptoms at all.
        </p>
        <p style={{ margin: 0 }}>
          High blood pressure alone affects more than a billion adults, and close to half of them don&apos;t know they have it. In any team of 100 people, some of your most valued colleagues are likely carrying a risk nobody has spotted yet.
        </p>
      </>
    ),
  },
  {
    title: "The cost you see, and the bigger one you don't",
    body: (
      <>
        <p style={{ margin: 0 }}>
          Sick days show up in your HR system. What doesn&apos;t show up is the cost of people working while unwell: tired, unfocused, managing a condition nobody knows about. Research across many countries finds this hidden loss is usually larger than the cost of absence itself.
        </p>
        <p style={{ margin: 0 }}>Then there is the cost of a late diagnosis: a key person out for months, a leadership gap, and a health plan that pays for treatment that could have been far smaller.</p>
      </>
    ),
  },
];

const LOCKED: GuideSection[] = [
  {
    title: "Why the annual medical isn't enough",
    body: (
      <p style={{ margin: 0 }}>
        Traditional medicals are a snapshot: a handful of basic numbers, read once, often with no follow-up. Results that are &ldquo;slightly high&rdquo; are filed away. Next year the same thing happens. The information is there, but nothing changes.
      </p>
    ),
  },
  {
    title: "What a good early-check programme looks like",
    body: (
      <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
        <li>It&apos;s private. Each person sees their own results; the employer never does.</li>
        <li>It goes deeper than a basic medical, and reads results together rather than one by one.</li>
        <li>Every person leaves with a clear, personal plan in plain language.</li>
        <li>It continues through the year, so change can be seen and supported.</li>
        <li>The employer gets an anonymised view of team health, and of how many people take part.</li>
      </ul>
    ),
  },
  {
    title: "Five questions to ask any health benefit provider",
    body: (
      <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
        <li>What exactly is checked, and how is it explained to each employee?</li>
        <li>What happens after the results: who follows up, and how often?</li>
        <li>How is employee data protected, and what will we see as the employer?</li>
        <li>How do you measure whether people are actually getting healthier?</li>
        <li>How do you keep people taking part after the first few months?</li>
      </ol>
    ),
  },
  {
    title: "Making it work in your organisation",
    body: (
      <p style={{ margin: 0 }}>
        The programmes that work best are opt-in, start with leaders taking part visibly, give people time in the working day to attend, and make a clear promise about privacy from the start. Measure participation in the first quarter, and outcomes over the first year.
      </p>
    ),
  },
];

const FOR = [
  { t: "Employers", b: "Look after the people who carry your business, and keep them at their best for longer." },
  { t: "HMOs and insurers", b: "Add a premium, health-first benefit that members value and use all year." },
  { t: "Leadership teams", b: "A private, executive-level health programme for the people you can least afford to lose." },
];

function ContactForm() {
  const { done, error, busy, submit } = useLead("employers");
  if (done) {
    return <p style={{ margin: 0, fontSize: 18, color: cream }}>Thank you. We&apos;ll be in touch within two working days.</p>;
  }
  const field = { ...input, flex: "1 1 220px" };
  return (
    <form onSubmit={(e) => submit(e, { audience: "employer" })} style={{ display: "flex", flexDirection: "column", gap: 12, position: "relative" }}>
      <Honeypot />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <label htmlFor="emp-name" style={srOnly}>Your name</label>
        <input id="emp-name" name="name" required autoComplete="name" placeholder="Your name" style={field} />
        <label htmlFor="emp-email" style={srOnly}>Work email</label>
        <input id="emp-email" name="email" type="email" required autoComplete="email" placeholder="Work email" style={field} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <label htmlFor="emp-org" style={srOnly}>Organisation</label>
        <input id="emp-org" name="organisation" required autoComplete="organization" placeholder="Organisation" style={field} />
        <label htmlFor="emp-size" style={srOnly}>Team size</label>
        <select id="emp-size" name="teamSize" required defaultValue="" style={field}>
          <option value="" disabled>Team size</option>
          <option>Under 50</option>
          <option>50–250</option>
          <option>250–1,000</option>
          <option>1,000+</option>
        </select>
      </div>
      <label htmlFor="emp-type" style={srOnly}>Organisation type</label>
      <select id="emp-type" name="orgType" required defaultValue="" style={{ ...input, flex: "0 0 auto" }}>
        <option value="" disabled>We are…</option>
        <option>An employer</option>
        <option>An HMO or insurer</option>
        <option>A broker or adviser</option>
        <option>Something else</option>
      </select>
      <HeardAbout dark />
      <button type="submit" disabled={busy} style={{ ...button, background: cream, color: ink, alignSelf: "flex-start" }}>
        {busy ? "Sending…" : "Talk to us"}
      </button>
      {error ? <p role="alert" style={{ margin: 0, fontSize: 14, color: "#F2B8A9" }}>{error}</p> : null}
      <p style={{ margin: 0, fontSize: 13, color: "#A9B7B4" }}>Or email hello@aurealife.co</p>
    </form>
  );
}

export function ForEmployersView() {
  return (
    <>
      <SiteNav joinHref="#talk" />

      <header style={{ ...wrap, paddingTop: 40, paddingBottom: 96, display: "flex", flexDirection: "column", gap: 28 }}>
        <span style={eyebrow}>For employers &amp; HMOs</span>
        <h1 style={{ ...h1, maxWidth: 1000 }}>
          Your people are your strongest asset. <Em>Keep them that way.</Em>
        </h1>
        <p style={lede}>
          Aurea gives your team a private, premium view of their health, long before small problems become long absences. It&apos;s a benefit people talk about, and actually use.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <a href="#talk" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 26px", borderRadius: 999, background: ink, color: cream, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
            Talk to us
          </a>
          <a href="#brief" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 26px", borderRadius: 999, border: `1px solid ${ink}`, color: ink, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
            Read the free brief
          </a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 32, marginTop: 40, paddingTop: 32, borderTop: "1px solid #DDD6CA" }}>
          {FOR.map((f) => (
            <div key={f.t} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <h2 style={{ margin: 0, fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: 400, fontSize: 24 }}>{f.t}</h2>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#4A5856" }}>{f.b}</p>
            </div>
          ))}
        </div>
      </header>

      <section style={{ background: paper, borderTop: "1px solid #ECE7DE", borderBottom: "1px solid #ECE7DE" }}>
        <div style={{ ...wrap, paddingTop: 96, paddingBottom: 96 }}>
          <Guide
            id="brief"
            source="employer-brief"
            kicker="FREE BRIEF FOR HR AND BENEFITS LEADERS · 6 MINUTE READ"
            title={
              <>
                The cost of the health <Em>you can&apos;t see</Em>
              </>
            }
            intro="What silent health risks cost your organisation, why the annual medical misses them, and what to look for in a programme that actually changes outcomes."
            open={OPEN}
            locked={LOCKED}
            cta="Unlock the full brief"
            gateTitle="Read the rest, including five questions to ask any health benefit provider."
          />
          <p style={{ margin: "16px 0 0", fontSize: 12, color: "#6B7674" }}>
            Sources: World Health Organization fact sheets on noncommunicable diseases and hypertension (2023).
          </p>
        </div>
      </section>

      <section id="talk" style={{ background: "#0E1E22", color: cream }}>
        <div style={{ ...wrap, paddingTop: 104, paddingBottom: 104, display: "flex", flexWrap: "wrap", gap: 56, justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 440px", display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ ...eyebrow, color: "#8FD3C6" }}>Founding partners</span>
            <h2 style={{ ...h2, color: cream }}>
              Be among the first <em style={{ fontStyle: "italic", color: "#8FD3C6" }}>to offer Aurea.</em>
            </h2>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#C9D3D1" }}>
              We&apos;re working with a small number of founding employers and HMOs ahead of launch. Tell us a little about your organisation and we&apos;ll arrange a short call.
            </p>
          </div>
          <div style={{ flex: "1 1 480px" }}>
            <ContactForm />
          </div>
        </div>
      </section>

      <SiteFooter joinHref="#talk" />
    </>
  );
}
