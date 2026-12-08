"use client";

/* eslint-disable @next/next/no-img-element */
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Guide, type GuideSection } from "@/components/Guide";
import { EmailGate, Em, eyebrow, h1, h2, lede, paper, wrap, cream, ink, srOnly } from "@/components/lead";
import { site } from "@/lib/site";

const OPEN: GuideSection[] = [
  {
    title: "Blood pressure: the quiet one",
    body: (
      <>
        <p style={{ margin: 0 }}>
          High blood pressure is the most common reason for strokes and heart attacks, and it almost never announces itself. Worldwide, close to half of adults who have it don&apos;t know they do.
        </p>
        <p style={{ margin: 0 }}>
          <strong>What to check:</strong> a few readings taken at home, on different days, tell you much more than one reading at a clinic. A simple upper-arm monitor is one of the best gifts you can give a parent over 50.
        </p>
      </>
    ),
  },
  {
    title: "Blood sugar: the long average",
    body: (
      <>
        <p style={{ margin: 0 }}>
          Type 2 diabetes often goes unnoticed for years. A single sugar reading only shows that moment. A blood test called HbA1c shows the average over roughly three months, which is why doctors rely on it.
        </p>
        <p style={{ margin: 0 }}>
          <strong>What to check:</strong> ask when their HbA1c was last measured and what the number was. If nobody knows, that&apos;s your answer.
        </p>
      </>
    ),
  },
];

const LOCKED: GuideSection[] = [
  {
    title: "Cholesterol, and the fuller heart picture",
    body: (
      <p style={{ margin: 0 }}>
        A basic cholesterol test is a start, but it can miss part of the story. Markers such as ApoB and Lp(a) give a clearer view of heart risk, and Lp(a) is largely inherited, so if one parent has it, you may too. Ask whether these were ever measured, especially if there&apos;s heart disease in the family.
      </p>
    ),
  },
  {
    title: "Kidneys: often forgotten, rarely felt",
    body: (
      <p style={{ margin: 0 }}>
        Blood pressure and blood sugar both wear on the kidneys, and early kidney changes cause no symptoms at all. Two simple checks, a blood test for kidney filtering (eGFR) and a urine test for protein (albumin), can spot trouble years earlier. They&apos;re worth doing every year for anyone over 50 with high blood pressure or diabetes.
      </p>
    ),
  },
  {
    title: "Eyes, feet and teeth",
    body: (
      <p style={{ margin: 0 }}>
        These are where long-term high blood sugar often shows first. A yearly eye examination that looks at the back of the eye, a look at the feet for cuts or numbness, and regular dental care all protect independence later in life.
      </p>
    ),
  },
  {
    title: "Bones, muscle and balance",
    body: (
      <p style={{ margin: 0 }}>
        A fall is one of the most common reasons older adults lose their independence. Strength work, good vitamin D levels and enough protein all help. Ask how they&apos;re finding stairs, getting up from a chair, and whether they&apos;ve had any trips or falls they didn&apos;t mention.
      </p>
    ),
  },
  {
    title: "Memory, mood and hearing",
    body: (
      <p style={{ margin: 0 }}>
        Untreated hearing loss and loneliness are both linked to faster memory decline. Notice whether conversations on the phone have become harder, or whether they&apos;ve stopped going out as much. Small changes here are worth a gentle question.
      </p>
    ),
  },
  {
    title: "A full list of medicines",
    body: (
      <p style={{ margin: 0 }}>
        Many parents take medicines from more than one doctor, plus herbal remedies and supplements. Some combinations don&apos;t mix well. Ask for a photo of everything they take, and make sure one doctor reviews the whole list at least once a year.
      </p>
    ),
  },
  {
    title: "Six questions for your next call home",
    body: (
      <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
        <li>When did you last have your blood pressure checked, and what was it?</li>
        <li>Has anyone checked your sugar level over the last few months?</li>
        <li>Are you taking all your medicines every day, and can I see the list?</li>
        <li>How are you sleeping, and are you getting up at night a lot?</li>
        <li>Have you had any falls, dizziness or chest discomfort lately?</li>
        <li>Is there anything your doctor said that you weren&apos;t sure about?</li>
      </ul>
    ),
  },
  {
    title: "Signs that need a doctor today",
    body: (
      <>
        <p style={{ margin: 0 }}>
          Some things can&apos;t wait for the next check. For a possible stroke, think <strong>FAST</strong>: Face drooping, Arm weakness, Speech difficulty, Time to get emergency help.
        </p>
        <p style={{ margin: 0 }}>Chest pain or pressure, sudden breathlessness, fainting or sudden confusion also need urgent medical care.</p>
      </>
    ),
  },
];

const POINTS = [
  { t: "From wherever you are", b: "Arrange it in a few minutes, from London, Houston, Toronto or anywhere else you call home." },
  { t: "You stay in the loop", b: "Clear, plain-language updates, shared only with their permission, so you know what's really going on." },
  { t: "Care that keeps going", b: "Not a one-off test. A year of attention, with clear next steps when something needs it." },
];

export function ForFamilyView() {
  return (
    <>
      <SiteNav joinHref="#reserve" />

      <header style={{ ...wrap, paddingTop: 40, paddingBottom: 96, display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <div style={{ flex: "1 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 28 }}>
          <span style={eyebrow}>For your family</span>
          <h1 style={h1}>
            They looked after you. <Em>Now you can look after them.</Em>
          </h1>
          <p style={lede}>
            &ldquo;I&apos;m fine&rdquo; is what parents say on the phone. Aurea helps you know for sure, from wherever in the world you are.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href="#guide" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 26px", borderRadius: 999, background: ink, color: cream, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
              Read the free guide
            </a>
            <a href="#reserve" style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 26px", borderRadius: 999, border: `1px solid ${ink}`, color: ink, textDecoration: "none", fontSize: 15, fontWeight: 500 }}>
              Reserve a place for a parent
            </a>
          </div>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: 0, borderRadius: 28, overflow: "hidden", aspectRatio: "4 / 5", maxHeight: 620 }}>
          <img src="/img/hands.jpg" alt="An older parent's hands held by their adult child" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      </header>

      <section style={{ background: paper, borderTop: "1px solid #ECE7DE", borderBottom: "1px solid #ECE7DE" }}>
        <div style={{ ...wrap, paddingTop: 96, paddingBottom: 96 }}>
          <Guide
            id="guide"
            source="family-guide"
            kicker="FREE GUIDE · 8 MINUTE READ"
            title={
              <>
                The quiet numbers: what to check for your parents <Em>after 50</Em>
              </>
            }
            intro="Most serious illness in later life starts quietly, years before anyone feels unwell. These are the checks worth knowing about, and the questions worth asking, the next time you call home."
            open={OPEN}
            locked={LOCKED}
            cta="Unlock the full guide"
            gateTitle="Read the rest of the guide, including six questions for your next call home."
          />
        </div>
      </section>

      <section style={{ ...wrap, paddingTop: 112, paddingBottom: 112, display: "flex", flexDirection: "column", gap: 56 }}>
        <h2 style={{ ...h2, maxWidth: 760 }}>
          Peace of mind, <Em>across any distance.</Em>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
          {POINTS.map((p) => (
            <div key={p.t} style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 24, borderTop: "1px solid #DDD6CA" }}>
              <h3 style={{ margin: 0, fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: 400, fontSize: 26 }}>{p.t}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#4A5856" }}>{p.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reserve" style={{ background: "#0E1E22", color: cream }}>
        <div style={{ ...wrap, paddingTop: 104, paddingBottom: 104, display: "flex", flexWrap: "wrap", gap: 48, alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ ...eyebrow, color: "#8FD3C6" }}>Priority access</span>
            <h2 style={{ ...h2, color: cream }}>
              Reserve a place <em style={{ fontStyle: "italic", color: "#8FD3C6" }}>for someone you love.</em>
            </h2>
            <p style={{ margin: 0, fontSize: 17, color: "#C9D3D1" }}>
              Family places open first. Join {site.waitlistCount} people already on the list. {site.priceLine}
            </p>
          </div>
          <div style={{ flex: "1 1 420px" }}>
            <EmailGate
              source="for-family"
              cta="Reserve a place"
              dark
              doneText="Almost there. Check your inbox to confirm your family's place, and we'll be in touch before we open."
              extra={
                <>
                  <label htmlFor="relation" style={srOnly}>
                    Who is it for?
                  </label>
                  <select id="relation" name="relation" defaultValue="" required style={{ minHeight: 52, padding: "0 18px", borderRadius: 999, border: "1px solid #E3DDD2", background: "#FFFFFF", fontSize: 16, color: ink }}>
                    <option value="" disabled>
                      Who is it for?
                    </option>
                    <option>My mother</option>
                    <option>My father</option>
                    <option>Both parents</option>
                    <option>Another family member</option>
                  </select>
                </>
              }
            />
          </div>
        </div>
      </section>

      <SiteFooter joinHref="#reserve" />
    </>
  );
}
