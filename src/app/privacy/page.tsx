import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

/* Custom, not from the canvas. Privacy notice for the website and waitlist. */

export const metadata: Metadata = {
  title: "Privacy Notice — Aurea",
  description: "How Aurea Life Science Limited collects, uses, discloses and protects personal data through aurealife.co and its waitlist.",
};

const h2 = { margin: "44px 0 14px", fontSize: "21px", lineHeight: 1.3, fontWeight: 700, color: "#0E1E22" } as const;
const p = { margin: "0 0 14px", fontSize: "16px", lineHeight: 1.7, color: "#3E4C4A" } as const;
const ol = { margin: "0 0 14px", paddingLeft: "0", listStyle: "none" } as const;
const a = { color: "#0B5D55" } as const;
const th = { textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #DDD6CA", fontSize: "14px", fontWeight: 700, color: "#0E1E22", verticalAlign: "top" } as const;
const td = { padding: "12px 14px", borderBottom: "1px solid #E9E3D8", fontSize: "15px", lineHeight: 1.6, color: "#3E4C4A", verticalAlign: "top" } as const;

function Clause({ n, children }: { n: string; children: ReactNode }) {
  return (
    <li style={{ display: "flex", gap: "14px", margin: "0 0 12px", fontSize: "16px", lineHeight: 1.7, color: "#3E4C4A" }}>
      <span style={{ flex: "none", minWidth: "36px", fontWeight: 600, color: "#0E1E22" }}>{n}</span>
      <span>{children}</span>
    </li>
  );
}

export default function Page() {
  return (
    <>
      <SiteNav />
      <main style={{ maxWidth: "820px", margin: "0 auto", padding: "40px 24px 96px" }}>
        <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>LEGAL</span>
        <h1 style={{ margin: "12px 0 10px", fontSize: "clamp(34px, 4.5vw, 48px)", lineHeight: 1.1, fontWeight: 700, color: "#0E1E22" }}>Privacy Notice</h1>
        <p style={{ ...p, fontSize: "14px", color: "#6B7674" }}>Effective date: 8 December 2026 · Version 1.0</p>

        <h2 style={h2}>1. Introduction and scope</h2>
        <ol style={ol}>
          <Clause n="1.1">This Privacy Notice (the &ldquo;Notice&rdquo;) sets out how Aurea Life Science Limited (&ldquo;Aurea&rdquo;, the &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) collects, uses, discloses, retains and protects Personal Data when you visit aurealife.co (the &ldquo;Website&rdquo;) or register your interest in our services through the Website waitlist (the &ldquo;Waitlist&rdquo;).</Clause>
          <Clause n="1.2">This Notice is issued in accordance with the Nigeria Data Protection Act 2023 (the &ldquo;NDPA&rdquo;) and, to the extent applicable, the United Kingdom General Data Protection Regulation and Data Protection Act 2018 (the &ldquo;UK GDPR&rdquo;) and Regulation (EU) 2016/679 (the &ldquo;EU GDPR&rdquo;) (together, &ldquo;Data Protection Law&rdquo;).</Clause>
          <Clause n="1.3">This Notice does not apply to the processing of health or other sensitive Personal Data in connection with any Aurea membership. Such processing will be governed by a separate notice, which will be provided to you, and your explicit consent obtained, before any such data is collected.</Clause>
        </ol>

        <h2 style={h2}>2. Definitions</h2>
        <ol style={ol}>
          <Clause n="2.1">In this Notice, &ldquo;Personal Data&rdquo;, &ldquo;Data Subject&rdquo;, &ldquo;Data Controller&rdquo;, &ldquo;Data Processor&rdquo;, &ldquo;Processing&rdquo; and &ldquo;Consent&rdquo; have the meanings given to them in the applicable Data Protection Law.</Clause>
        </ol>

        <h2 style={h2}>3. Data Controller</h2>
        <ol style={ol}>
          <Clause n="3.1">Aurea Life Science Limited is the Data Controller of the Personal Data described in this Notice and determines the purposes and means of its Processing.</Clause>
          <Clause n="3.2">Enquiries concerning this Notice or the exercise of your rights should be addressed to us at <a href="mailto:hello@aurealife.co?subject=Data%20Protection" style={a}>hello@aurealife.co</a>, marked for the attention of Data Protection.</Clause>
        </ol>

        <h2 style={h2}>4. Personal Data we collect</h2>
        <ol style={ol}>
          <Clause n="4.1"><strong>Information you provide.</strong> When you join the Waitlist, we collect your first name, email address, the person or organisation on whose behalf you are registering, and, where you elect to provide it, how you heard about us.</Clause>
          <Clause n="4.2"><strong>Information collected automatically.</strong> We record the Website page from which you registered; the date and time of registration and of email confirmation; your country of access, derived from your internet connection (your IP address is not stored with your Waitlist record); and any campaign parameters contained in the link by which you reached the Website.</Clause>
          <Clause n="4.3"><strong>Website usage data.</strong> Subject to clause 6, we collect information about your use of the Website, including pages visited, interactions, device and browser type, and referring source.</Clause>
          <Clause n="4.4">We do not collect health data, financial data or other sensitive Personal Data through the Website or the Waitlist.</Clause>
        </ol>

        <h2 style={h2}>5. Purposes and lawful bases of Processing</h2>
        <div style={{ overflowX: "auto", margin: "0 0 14px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "560px" }}>
            <thead>
              <tr><th style={th}>Purpose</th><th style={th}>Personal Data</th><th style={th}>Lawful basis</th></tr>
            </thead>
            <tbody>
              <tr><td style={td}>Verifying your email address and administering your place on the Waitlist</td><td style={td}>Name, email address, registration details</td><td style={td}>Consent (NDPA s.25(1)(a); UK/EU GDPR Art. 6(1)(a))</td></tr>
              <tr><td style={td}>Sending updates about Aurea, early access and founding-member offers</td><td style={td}>Name, email address</td><td style={td}>Consent</td></tr>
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

        <h2 style={h2}>6. Cookies and similar technologies</h2>
        <ol style={ol}>
          <Clause n="6.1">Where you accept cookies, we use analytics cookies and session recording to understand how the Website is used. All text entered into form fields is masked and is not recorded.</Clause>
          <Clause n="6.2">Where you decline cookies, we do not place analytics cookies on your device and measure visits only in aggregate, without identifying you.</Clause>
          <Clause n="6.3">You may withdraw or change your cookie preferences at any time <a href="#" data-cookie-settings="" style={{ color: "inherit", textDecoration: "underline" }}>here</a>, or by clearing your browser&rsquo;s cookies for this Website.</Clause>
        </ol>

        <h2 style={h2}>7. Disclosure of Personal Data</h2>
        <ol style={ol}>
          <Clause n="7.1">We disclose Personal Data only to Data Processors engaged under written contracts that require them to process it solely on our documented instructions and to maintain appropriate security. These are: Sendinblue SAS (&ldquo;Brevo&rdquo;), for Waitlist management and email delivery; Vercel Inc., for Website hosting; and PostHog Inc., using its European Union hosting region, for Website analytics.</Clause>
          <Clause n="7.2">We may also disclose Personal Data where required by law, regulation, court order or a competent authority, or where necessary to establish, exercise or defend legal claims.</Clause>
          <Clause n="7.3">In the event of a merger, acquisition, reorganisation or sale of all or part of our business, Personal Data may be transferred to the successor entity, which will be bound by obligations consistent with this Notice.</Clause>
        </ol>

        <h2 style={h2}>8. International transfers</h2>
        <ol style={ol}>
          <Clause n="8.1">Our Data Processors may process Personal Data outside the jurisdiction in which it was collected, including in the European Union and the United States. Where such transfers occur, we ensure an adequate level of protection in accordance with Part VIII of the NDPA and Chapter V of the UK GDPR and EU GDPR, including by relying on adequacy decisions or standard contractual clauses approved by the relevant authority.</Clause>
        </ol>

        <h2 style={h2}>9. Retention</h2>
        <ol style={ol}>
          <Clause n="9.1">Waitlist data is retained until you unsubscribe, withdraw your consent or request erasure, and in any event for no longer than is necessary for the purposes set out in clause 5.</Clause>
          <Clause n="9.2">Following an unsubscribe request, we retain your email address on a suppression list solely to ensure that we honour your request.</Clause>
          <Clause n="9.3">Website analytics data is retained for no longer than is necessary for the analytical purposes for which it was collected.</Clause>
        </ol>

        <h2 style={h2}>10. Security</h2>
        <ol style={ol}>
          <Clause n="10.1">We implement appropriate technical and organisational measures to protect Personal Data against accidental or unlawful destruction, loss, alteration, unauthorised disclosure or access, including encryption in transit and access controls limited to personnel with a need to know.</Clause>
          <Clause n="10.2">In the event of a personal data breach likely to result in a risk to your rights and freedoms, we will notify the relevant supervisory authority and, where required, you, within the timeframes prescribed by Data Protection Law.</Clause>
        </ol>

        <h2 style={h2}>11. Your rights</h2>
        <ol style={ol}>
          <Clause n="11.1">Subject to the conditions and exceptions in Data Protection Law (including sections 34 to 38 of the NDPA and Articles 15 to 21 of the UK GDPR and EU GDPR), you have the right to: (a) obtain confirmation of whether we process your Personal Data and a copy of it; (b) have inaccurate or incomplete Personal Data rectified; (c) have your Personal Data erased; (d) restrict Processing; (e) object to Processing based on legitimate interests; (f) receive your Personal Data in a structured, commonly used and machine-readable format and transmit it to another controller; and (g) withdraw your consent at any time, without affecting the lawfulness of Processing carried out before withdrawal.</Clause>
          <Clause n="11.2">You may unsubscribe from our emails at any time using the link included in every email.</Clause>
          <Clause n="11.3">To exercise any of your rights, contact us as set out in clause 3.2. We may need to verify your identity before acting on your request. We will respond within one month of receipt, which may be extended where permitted by law, in which case we will inform you of the extension and the reasons for it.</Clause>
        </ol>

        <h2 style={h2}>12. Children</h2>
        <ol style={ol}>
          <Clause n="12.1">The Website and the Waitlist are intended for persons aged 18 and over. We do not knowingly collect Personal Data from children. If we become aware that we have done so, we will delete it promptly.</Clause>
        </ol>

        <h2 style={h2}>13. Complaints</h2>
        <ol style={ol}>
          <Clause n="13.1">If you are dissatisfied with how we have handled your Personal Data, we ask that you contact us first so that we may address your concern. You also have the right to lodge a complaint with the competent supervisory authority, including the Nigeria Data Protection Commission, the UK Information Commissioner&rsquo;s Office, or the supervisory authority of your habitual residence, place of work or place of the alleged infringement in the European Union.</Clause>
        </ol>

        <h2 style={h2}>14. Changes to this Notice</h2>
        <ol style={ol}>
          <Clause n="14.1">We reserve the right to amend this Notice at any time and without prior notice. Any amendment takes effect when the revised Notice is published on this page, as indicated by its effective date. Your continued use of the Website or participation in the Waitlist after publication constitutes acknowledgement of the revised Notice.</Clause>
        </ol>
      </main>
      <SiteFooter />
    </>
  );
}
