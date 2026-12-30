import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

/* Custom, not from the canvas. Privacy notice for the website and waitlist. */

export const metadata: Metadata = {
  title: "Privacy Notice — Aurea",
  description: "How Aurea Life Science Limited collects, uses, discloses and protects personal data through aurealife.co and its waitlist.",
};

const h2 = { margin: "40px 0 12px", scrollMarginTop: 24, fontSize: "21px", letterSpacing: "-0.02em", lineHeight: 1.3, fontWeight: 500, color: "#14211f" } as const;
const ol = { margin: "0 0 14px", paddingLeft: "0", listStyle: "none" } as const;
const a = { color: "#0B5D55" } as const;
const th = { textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #d9e0dd", fontSize: "14px", fontWeight: 500, color: "#14211f", verticalAlign: "top" } as const;
const td = { padding: "12px 14px", borderBottom: "1px solid #d9e0dd", fontSize: "15px", lineHeight: 1.6, color: "#3c4947", verticalAlign: "top" } as const;

function Clause({ n, children }: { n: string; children: ReactNode }) {
  return (
    <li style={{ display: "flex", gap: "14px", margin: "0 0 12px", fontSize: "15.5px", lineHeight: 1.65, color: "#3c4947" }}>
      <span style={{ flex: "none", minWidth: "36px", fontWeight: 500, color: "#14211f" }}>{n}</span>
      <span>{children}</span>
    </li>
  );
}

const SECTIONS = [
  ["1", "Introduction and scope"],
  ["2", "Definitions"],
  ["3", "Data Controller"],
  ["4", "Personal Data we collect"],
  ["5", "Purposes and lawful bases of Processing"],
  ["6", "Cookies and similar technologies"],
  ["7", "Disclosure of Personal Data"],
  ["8", "International transfers"],
  ["9", "Retention"],
  ["10", "Security"],
  ["11", "Your rights"],
  ["12", "Children"],
  ["13", "Complaints"],
  ["14", "Changes to this Notice"],
];

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <header className="mist">
          <div className="wrap legal-top">
            <div className="stack" style={{ gap: 12 }}>
              <h1 className="d1">Privacy Notice</h1>
              <p className="fine">Effective date: 30 December 2026 · Version 1.2</p>
            </div>
            <ul className="cols" aria-label="In short">
              <li><h2 className="h3">What this covers</h2><p className="body">This website, the waitlist and the Healthy Years Check. Members will get a separate notice about their membership.</p></li>
              <li><h2 className="h3">The Healthy Years Check</h2><p className="body">When you ask for your report, your answers are used to write it, and Aurea&apos;s team reads it so we can look after you. You can ask us to delete it at any time.</p></li>
              <li><h2 className="h3">Your choice</h2><p className="body">Unsubscribe from any email, or write to <a className="link" href="mailto:hello@aurealife.co?subject=Data%20Protection">hello@aurealife.co</a> about your data.</p></li>
            </ul>
          </div>
        </header>
        <div className="wrap legal-in">
          <nav className="legal-side" aria-label="Sections of this notice">
            <ul>{SECTIONS.map(([n, t]) => <li key={n}><a href={`#s${n}`}><span>{n}</span>{t}</a></li>)}</ul>
          </nav>
          <div className="legal">
        <h2 id="s1" style={h2}>1. Introduction and scope</h2>
        <ol style={ol}>
          <Clause n="1.1">This Privacy Notice (the &ldquo;Notice&rdquo;) sets out how Aurea Life Science Limited (&ldquo;Aurea&rdquo;, the &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) collects, uses, discloses, retains and protects Personal Data when you visit aurealife.co (the &ldquo;Website&rdquo;) register your interest in our services through the Website waitlist (the &ldquo;Waitlist&rdquo;), or complete the Healthy Years Check on the Website (the &ldquo;Check&rdquo;).</Clause>
          <Clause n="1.2">This Notice is issued in accordance with the Nigeria Data Protection Act 2023 (the &ldquo;NDPA&rdquo;) and, to the extent applicable, the United Kingdom General Data Protection Regulation and Data Protection Act 2018 (the &ldquo;UK GDPR&rdquo;) and Regulation (EU) 2016/679 (the &ldquo;EU GDPR&rdquo;) (together, &ldquo;Data Protection Law&rdquo;).</Clause>
          <Clause n="1.3">This Notice does not apply to the processing of health or other sensitive Personal Data in connection with any Aurea membership. Such processing will be governed by a separate notice, which will be provided to you, and your explicit consent obtained, before any such data is collected.</Clause>
        </ol>

        <h2 id="s2" style={h2}>2. Definitions</h2>
        <ol style={ol}>
          <Clause n="2.1">In this Notice, &ldquo;Personal Data&rdquo;, &ldquo;Data Subject&rdquo;, &ldquo;Data Controller&rdquo;, &ldquo;Data Processor&rdquo;, &ldquo;Processing&rdquo; and &ldquo;Consent&rdquo; have the meanings given to them in the applicable Data Protection Law.</Clause>
        </ol>

        <h2 id="s3" style={h2}>3. Data Controller</h2>
        <ol style={ol}>
          <Clause n="3.1">Aurea Life Science Limited is the Data Controller of the Personal Data described in this Notice and determines the purposes and means of its Processing.</Clause>
          <Clause n="3.2">Enquiries concerning this Notice or the exercise of your rights should be addressed to us at <a href="mailto:hello@aurealife.co?subject=Data%20Protection" style={a}>hello@aurealife.co</a>, marked for the attention of Data Protection.</Clause>
        </ol>

        <h2 id="s4" style={h2}>4. Personal Data we collect</h2>
        <ol style={ol}>
          <Clause n="4.1"><strong>Information you provide.</strong> When you join the Waitlist, we collect your first name, email address, the person or organisation on whose behalf you are registering, and, where you elect to provide it, how you heard about us. When you complete the Check, we collect your first name, email address and phone number, and you join the Waitlist.</Clause>
          <Clause n="4.2"><strong>Information collected automatically.</strong> We record the Website page from which you registered; the date and time of registration and of email confirmation; your country of access, derived from your internet connection (your IP address is not stored with your Waitlist record); and any campaign parameters contained in the link by which you reached the Website.</Clause>
          <Clause n="4.3"><strong>Website usage data.</strong> Subject to clause 6, we collect information about your use of the Website, including pages visited, interactions, device and browser type, and referring source.</Clause>
          <Clause n="4.4"><strong>The Healthy Years Check.</strong> While you answer, your answers are kept only in your browser tab. When you tap &ldquo;Agree and send my report&rdquo;, your answers, including your age, your sex recorded at birth and what you tell us about your health, your habits and your family&rsquo;s health, are sent to us to prepare your report (the &ldquo;Report&rdquo;). We treat them as health data. We email the Report to you, and a copy goes to a restricted Aurea mailbox, where authorised members of Aurea&rsquo;s team read it. Your answers are not stored on your Waitlist record and are never sent to our analytics provider.</Clause>
          <Clause n="4.5">We do not otherwise collect health data, financial data or other sensitive Personal Data through the Website or the Waitlist.</Clause>
        </ol>

        <h2 id="s5" style={h2}>5. Purposes and lawful bases of Processing</h2>
        <div style={{ overflowX: "auto", margin: "0 0 14px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "560px" }}>
            <thead>
              <tr><th style={th}>Purpose</th><th style={th}>Personal Data</th><th style={th}>Lawful basis</th></tr>
            </thead>
            <tbody>
              <tr><td style={td}>Verifying your email address and administering your place on the Waitlist</td><td style={td}>Name, email address, registration details</td><td style={td}>Consent (NDPA s.25(1)(a); UK/EU GDPR Art. 6(1)(a))</td></tr>
              <tr><td style={td}>Sending updates about Aurea and your place on the Waitlist</td><td style={td}>Name, email address</td><td style={td}>Consent</td></tr>
              <tr><td style={td}>Contacting you by phone or message about your place on the Waitlist and Aurea membership</td><td style={td}>Name, phone number</td><td style={td}>Consent, given at registration</td></tr>
              <tr><td style={td}>Preparing and emailing your Report, having Aurea&rsquo;s team read it, and talking to you about it</td><td style={td}>Name, contact details, answers to the Check, the Report</td><td style={td}>Explicit consent, given by tapping &ldquo;Agree and send my report&rdquo; (NDPA s.30; UK/EU GDPR Art. 9(2)(a))</td></tr>
              <tr><td style={td}>Understanding demand and the effectiveness of our marketing channels</td><td style={td}>Registration details, country, campaign parameters, how you heard about us</td><td style={td}>Consent, given at registration</td></tr>
              <tr><td style={td}>Website analytics using cookies</td><td style={td}>Website usage data</td><td style={td}>Consent, through our cookie banner</td></tr>
              <tr><td style={td}>Aggregate, cookieless measurement of visits and keeping the Website secure and operational</td><td style={td}>Non-identifying usage data, technical logs</td><td style={td}>Legitimate interests (NDPA s.25(1)(e); UK/EU GDPR Art. 6(1)(f))</td></tr>
              <tr><td style={td}>Complying with legal obligations and responding to lawful requests</td><td style={td}>Any of the above, as required</td><td style={td}>Legal obligation</td></tr>
            </tbody>
          </table>
        </div>
        <ol style={ol}>
          <Clause n="5.1">We do not use your Personal Data for automated decision-making that produces legal or similarly significant effects concerning you.</Clause>
        </ol>

        <h2 id="s6" style={h2}>6. Cookies and similar technologies</h2>
        <ol style={ol}>
          <Clause n="6.1">Where you accept cookies, we use analytics cookies and session recording to understand how the Website is used. All text entered into form fields is masked and is not recorded, and the Check is never recorded.</Clause>
          <Clause n="6.2">Where you decline cookies, we do not place analytics cookies on your device and measure visits only in aggregate, without identifying you.</Clause>
          <Clause n="6.3">You may withdraw or change your cookie preferences at any time <a href="#" data-cookie-settings="" style={{ color: "inherit", textDecoration: "underline" }}>here</a>, or by clearing your browser&rsquo;s cookies for this Website.</Clause>
        </ol>

        <h2 id="s7" style={h2}>7. Disclosure of Personal Data</h2>
        <ol style={ol}>
          <Clause n="7.1">We disclose Personal Data only to Data Processors engaged under written contracts that require them to process it solely on our documented instructions and to maintain appropriate security. These are: Sendinblue SAS (&ldquo;Brevo&rdquo;), for Waitlist management and email delivery, including delivery of the Report; Google, for our mailboxes; Vercel Inc., for Website hosting; and PostHog Inc., using its European Union hosting region, for Website analytics.</Clause>
          <Clause n="7.2">We may also disclose Personal Data where required by law, regulation, court order or a competent authority, or where necessary to establish, exercise or defend legal claims.</Clause>
          <Clause n="7.3">In the event of a merger, acquisition, reorganisation or sale of all or part of our business, Personal Data may be transferred to the successor entity, which will be bound by obligations consistent with this Notice.</Clause>
        </ol>

        <h2 id="s8" style={h2}>8. International transfers</h2>
        <ol style={ol}>
          <Clause n="8.1">Our Data Processors may process Personal Data outside the jurisdiction in which it was collected, including in the European Union and the United States. Where such transfers occur, we ensure an adequate level of protection in accordance with Part VIII of the NDPA and Chapter V of the UK GDPR and EU GDPR, including by relying on adequacy decisions or standard contractual clauses approved by the relevant authority.</Clause>
        </ol>

        <h2 id="s9" style={h2}>9. Retention</h2>
        <ol style={ol}>
          <Clause n="9.1">Waitlist data is retained until you unsubscribe, withdraw your consent or request erasure, and in any event for no longer than is necessary for the purposes set out in clause 5.</Clause>
          <Clause n="9.2">Following an unsubscribe request, we retain your email address on a suppression list solely to ensure that we honour your request.</Clause>
          <Clause n="9.3">Reports are kept only for as long as we need them to look after your place on the Waitlist or your membership. You may withdraw your consent and ask us to delete your Report at any time, and this does not affect your place on the Waitlist.</Clause>
          <Clause n="9.4">Website analytics data is retained for no longer than is necessary for the analytical purposes for which it was collected.</Clause>
        </ol>

        <h2 id="s10" style={h2}>10. Security</h2>
        <ol style={ol}>
          <Clause n="10.1">We implement appropriate technical and organisational measures to protect Personal Data against accidental or unlawful destruction, loss, alteration, unauthorised disclosure or access, including encryption in transit and access controls limited to personnel with a need to know.</Clause>
          <Clause n="10.2">In the event of a personal data breach likely to result in a risk to your rights and freedoms, we will notify the relevant supervisory authority and, where required, you, within the timeframes prescribed by Data Protection Law.</Clause>
        </ol>

        <h2 id="s11" style={h2}>11. Your rights</h2>
        <ol style={ol}>
          <Clause n="11.1">Subject to the conditions and exceptions in Data Protection Law (including sections 34 to 38 of the NDPA and Articles 15 to 21 of the UK GDPR and EU GDPR), you have the right to: (a) obtain confirmation of whether we process your Personal Data and a copy of it; (b) have inaccurate or incomplete Personal Data rectified; (c) have your Personal Data erased; (d) restrict Processing; (e) object to Processing based on legitimate interests; (f) receive your Personal Data in a structured, commonly used and machine-readable format and transmit it to another controller; and (g) withdraw your consent at any time, without affecting the lawfulness of Processing carried out before withdrawal.</Clause>
          <Clause n="11.2">You may unsubscribe from our emails at any time using the link included in every email.</Clause>
          <Clause n="11.3">To exercise any of your rights, contact us as set out in clause 3.2. We may need to verify your identity before acting on your request. We will respond within one month of receipt, which may be extended where permitted by law, in which case we will inform you of the extension and the reasons for it.</Clause>
        </ol>

        <h2 id="s12" style={h2}>12. Children</h2>
        <ol style={ol}>
          <Clause n="12.1">The Website and the Waitlist are intended for persons aged 18 and over. We do not knowingly collect Personal Data from children. If we become aware that we have done so, we will delete it promptly.</Clause>
        </ol>

        <h2 id="s13" style={h2}>13. Complaints</h2>
        <ol style={ol}>
          <Clause n="13.1">If you are dissatisfied with how we have handled your Personal Data, we ask that you contact us first so that we may address your concern. You also have the right to lodge a complaint with the competent supervisory authority, including the Nigeria Data Protection Commission, the UK Information Commissioner&rsquo;s Office, or the supervisory authority of your habitual residence, place of work or place of the alleged infringement in the European Union.</Clause>
        </ol>

        <h2 id="s14" style={h2}>14. Changes to this Notice</h2>
        <ol style={ol}>
          <Clause n="14.1">We reserve the right to amend this Notice at any time and without prior notice. Any amendment takes effect when the revised Notice is published on this page, as indicated by its effective date. Your continued use of the Website or participation in the Waitlist after publication constitutes acknowledgement of the revised Notice.</Clause>
        </ol>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
