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
  ["15", "General provisions"],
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
              <p className="fine">Effective date: 30 December 2026 · Version 1.4</p>
            </div>
            <ul className="cols" aria-label="In short">
              <li><h2 className="h3">What this covers</h2><p className="body">This website, the waitlist, the Healthy Years Check and asking us about an early place. Members will get a separate notice about their membership.</p></li>
              <li><h2 className="h3">The Healthy Years Check</h2><p className="body">When you ask for your report, we use your answers to write it, and Aurea&apos;s team reads it so we can look after you. It isn&apos;t a diagnosis. You can ask us to delete it at any time.</p></li>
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
          <Clause n="1.1">This Privacy Notice (the &ldquo;Notice&rdquo;) sets out how Aurea Life Science Limited (&ldquo;Aurea&rdquo;, the &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) collects, uses, discloses, retains and protects Personal Data when you visit aurealife.co (the &ldquo;Website&rdquo;), register your interest in our services through the Website waitlist (the &ldquo;Waitlist&rdquo;), complete the Healthy Years Check on the Website (the &ldquo;Check&rdquo;), or contact our team, including about starting your membership sooner (an &ldquo;Early Place&rdquo;).</Clause>
          <Clause n="1.2">This Notice is issued in accordance with the Nigeria Data Protection Act 2023 (the &ldquo;NDPA&rdquo;) and, to the extent applicable, the United Kingdom General Data Protection Regulation and Data Protection Act 2018 (the &ldquo;UK GDPR&rdquo;) and Regulation (EU) 2016/679 (the &ldquo;EU GDPR&rdquo;) (together, &ldquo;Data Protection Law&rdquo;).</Clause>
          <Clause n="1.3">This Notice does not apply to the processing of health or other sensitive Personal Data in connection with any Aurea membership. Such processing will be governed by a separate notice, which will be provided to you, and your explicit consent obtained, before any such data is collected.</Clause>
          <Clause n="1.4">This Notice supplements, and does not override, any other notice we give you when we collect particular Personal Data. Where another notice deals more specifically with the same Processing, that notice prevails to the extent of the inconsistency.</Clause>
          <Clause n="1.5">This Notice informs you about our Processing. It is not itself a request for your Consent. Where Consent is our lawful basis, we ask for it separately, at the point where it is needed.</Clause>
        </ol>

        <h2 id="s2" style={h2}>2. Definitions</h2>
        <ol style={ol}>
          <Clause n="2.1">In this Notice, &ldquo;Data Subject&rdquo;, &ldquo;Data Controller&rdquo; and &ldquo;Data Processor&rdquo; have the meanings given to them, or to their nearest equivalents, in the applicable Data Protection Law, and:</Clause>
          <Clause n="(a)">&ldquo;<strong>Personal Data</strong>&rdquo; means any information relating to an individual who is identified, or who can be identified, directly or indirectly, by reference to that information;</Clause>
          <Clause n="(b)">&ldquo;<strong>Sensitive Personal Data</strong>&rdquo; means Personal Data to which Data Protection Law gives additional protection, including data concerning health and genetic data;</Clause>
          <Clause n="(c)">&ldquo;<strong>Processing</strong>&rdquo; means any operation performed on Personal Data, whether or not by automated means, including collection, recording, organisation, storage, adaptation, retrieval, consultation, use, disclosure, restriction, erasure and destruction;</Clause>
          <Clause n="(d)">&ldquo;<strong>Consent</strong>&rdquo; means a freely given, specific, informed and unambiguous indication of your wishes, given by a statement or a clear affirmative action;</Clause>
          <Clause n="(e)">&ldquo;<strong>Report</strong>&rdquo; has the meaning given in clause 4.4; and</Clause>
          <Clause n="(f)">&ldquo;<strong>Services</strong>&rdquo; means the Website, the Waitlist, the Check, Early Places and any related communication with our team.</Clause>
          <Clause n="2.2">References to a statute or regulation include that statute or regulation as amended, re-enacted or replaced, and any subordinate legislation, directive or binding guidance made under it. The words &ldquo;including&rdquo; and &ldquo;in particular&rdquo; are illustrative and do not limit the words that precede them.</Clause>
        </ol>

        <h2 id="s3" style={h2}>3. Data Controller</h2>
        <ol style={ol}>
          <Clause n="3.1">Aurea Life Science Limited is the Data Controller of the Personal Data described in this Notice and determines the purposes and means of its Processing.</Clause>
          <Clause n="3.2">Enquiries concerning this Notice or the exercise of your rights should be addressed to us at <a href="mailto:hello@aurealife.co?subject=Data%20Protection" style={a}>hello@aurealife.co</a>, marked for the attention of Data Protection.</Clause>
          <Clause n="3.3">Where we engage a Data Processor to act on our behalf, we remain responsible to you for the Processing it carries out on our instructions, to the extent required by Data Protection Law.</Clause>
        </ol>

        <h2 id="s4" style={h2}>4. Personal Data we collect</h2>
        <ol style={ol}>
          <Clause n="4.1"><strong>Joining the Waitlist.</strong> We collect your first name, your email address, who the place is for (you, someone you love, or both) and, if you choose to tell us after joining, how you heard about us. We ask you to confirm your email address before you are added.</Clause>
          <Clause n="4.2"><strong>Taking the Check.</strong> We collect your first name, email address, phone number and answers. Asking for your report also adds you to the Waitlist, straight away and without a separate confirmation email.</Clause>
          <Clause n="4.3"><strong>Your answers and your report.</strong> The Check asks for your age, whether you are female or male and, where relevant, pregnancy; how you have been feeling, including your mood; any symptoms and where you feel them; your sleep, food, movement, alcohol and smoking; conditions a doctor has told you about and medicines you take; and conditions in your close family. We treat all of this as health data. Please do not tell us the names of your relatives.</Clause>
          <Clause n="4.4">While you answer, your answers are kept only in your browser tab. When you tap &ldquo;Agree and send my report&rdquo;, they are sent to us to prepare your report (the &ldquo;Report&rdquo;). We email the Report to you as a PDF, and a copy goes to an Aurea mailbox, where authorised members of Aurea&rsquo;s team read it. Your answers and your Report are not stored on your Waitlist record and are never sent to our analytics provider. If you correct your email address, we cancel the first email where it has not yet been sent.</Clause>
          <Clause n="4.5"><strong>Information collected automatically.</strong> We record the Website page from which you registered; the date of registration; your country of access, derived from your internet connection; and any campaign parameters contained in the link by which you reached the Website. Your IP address is not stored with your Waitlist record. We hold it for a short time to stop repeated or abusive requests.</Clause>
          <Clause n="4.6"><strong>Website usage data.</strong> Subject to clause 6, we collect information about your use of the Website, including pages visited, interactions, device and browser type, and referring source.</Clause>
          <Clause n="4.7"><strong>Talking to our team.</strong> If you write to us by email or, where we offer it, WhatsApp, we keep your contact details and what you tell us, which may include health data if you choose to share it.</Clause>
          <Clause n="4.8"><strong>Early Places.</strong> The Website does not take payments. If you ask for an Early Place, our team explains how to pay the company directly and keeps a record of your payment, including your name, the amount, the date, the reference and any proof of payment you send. If you are due a refund, we ask for the account details needed to pay it. We never ask for your card details, PIN or passwords.</Clause>
          <Clause n="4.9"><strong>Sharing the Check.</strong> If you share the Check with someone, the picture and message contain none of your answers or results. You send them from your own device, and we do not see who you send them to.</Clause>
          <Clause n="4.10">Other than as described in this clause 4, we do not collect health data, financial data or other sensitive Personal Data through the Website or the Waitlist.</Clause>
          <Clause n="4.11"><strong>Sources.</strong> We obtain Personal Data directly from you, automatically from your device when you use the Website, and from our Data Processors where they report the delivery status of our emails.</Clause>
          <Clause n="4.12"><strong>Information about other people.</strong> If you give us information about another person, including their contact details, you confirm that you are entitled to do so and that, where the law requires it, they have agreed. We may contact that person to confirm their wishes before we act.</Clause>
          <Clause n="4.13"><strong>If you choose not to provide information.</strong> You are not obliged by law to provide Personal Data to us. Without it, however, we may be unable to register you on the Waitlist, prepare your Report, arrange an Early Place or respond to you.</Clause>
          <Clause n="4.14"><strong>Accuracy.</strong> We rely on the information you give us. Please make sure that it is accurate and complete, and tell us if it changes.</Clause>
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
              <tr><td style={td}>Messaging you on the phone number you gave us, including on WhatsApp, about your Report, your place on the Waitlist and Aurea membership</td><td style={td}>Name, phone number</td><td style={td}>Consent, given when you ask for your Report</td></tr>
              <tr><td style={td}>Preparing and emailing your Report, having Aurea&rsquo;s team read it, and talking to you about it</td><td style={td}>Name, contact details, answers to the Check, the Report</td><td style={td}>Explicit consent, given by tapping &ldquo;Agree and send my report&rdquo; (NDPA s.30; UK/EU GDPR Art. 9(2)(a))</td></tr>
              <tr><td style={td}>Answering you when you contact our team, and introducing you to a care manager</td><td style={td}>Contact details, your messages</td><td style={td}>Steps you ask us to take before a contract (NDPA s.25(1)(b); UK/EU GDPR Art. 6(1)(b)), and explicit consent for any health data you choose to share</td></tr>
              <tr><td style={td}>Arranging an Early Place, recording your payment and paying any refund</td><td style={td}>Name, contact details, payment record, refund account details</td><td style={td}>Performance of a contract with you, or steps you ask us to take before one; legal obligation for financial records</td></tr>
              <tr><td style={td}>Understanding demand and the effectiveness of our marketing channels</td><td style={td}>Registration details, country, campaign parameters, how you heard about us</td><td style={td}>Consent, given when you join the Waitlist</td></tr>
              <tr><td style={td}>Website analytics using cookies</td><td style={td}>Website usage data</td><td style={td}>Consent, through our cookie banner</td></tr>
              <tr><td style={td}>Aggregate, cookieless measurement of visits and keeping the Website secure and operational</td><td style={td}>Non-identifying usage data, technical logs</td><td style={td}>Legitimate interests (NDPA s.25(1)(e); UK/EU GDPR Art. 6(1)(f))</td></tr>
              <tr><td style={td}>Complying with legal obligations and responding to lawful requests</td><td style={td}>Any of the above, as required</td><td style={td}>Legal obligation</td></tr>
            </tbody>
          </table>
        </div>
        <ol style={ol}>
          <Clause n="5.1">Your Report is prepared automatically from your answers, using rules we have written. It is based only on what you tell us. It is not a diagnosis and does not replace a doctor.</Clause>
          <Clause n="5.2">We do not use your Report, or any other Personal Data, to make automated decisions that produce legal or similarly significant effects concerning you. Your answers do not affect your place on the Waitlist. You may ask a member of our team to go through your Report with you.</Clause>
          <Clause n="5.3">Where we rely on legitimate interests, we first consider whether those interests are overridden by your interests, rights and freedoms. You may ask us for a summary of that assessment and may object to the Processing under clause 11.</Clause>
          <Clause n="5.4">We may Process Personal Data for a further purpose where that purpose is compatible with the purpose for which it was collected, where you Consent, or where the law requires or permits it. We will not rely on compatibility alone to use your answers to the Check or your Report for a new purpose.</Clause>
          <Clause n="5.5">More than one lawful basis may apply to the same Processing. If you withdraw your Consent, we may continue to Process the Personal Data concerned only to the extent that another lawful basis applies.</Clause>
        </ol>

        <h2 id="s6" style={h2}>6. Cookies and similar technologies</h2>
        <ol style={ol}>
          <Clause n="6.1">Where you accept cookies, we use analytics cookies and session recording to understand how the Website is used. All text entered into form fields is masked and is not recorded.</Clause>
          <Clause n="6.2">Where you decline cookies, we do not place analytics cookies on your device and measure visits only in aggregate, without identifying you.</Clause>
          <Clause n="6.3">Session recording is switched off on the Check. There, our analytics provider receives only page visits, that the Check was started or finished, which question number was reached, whether a Report was sent, and which buttons you use to share or contact us. It never receives your name, contact details, answers or results.</Clause>
          <Clause n="6.4">Whatever you choose about cookies, your browser keeps your progress and your Report in the tab where you take the Check, so that you do not lose your place. This is cleared when you close the tab.</Clause>
          <Clause n="6.5">You may withdraw or change your cookie preferences at any time <a href="#" data-cookie-settings="" style={{ color: "inherit", textDecoration: "underline" }}>here</a>, or by clearing your browser&rsquo;s cookies for this Website.</Clause>
        </ol>

        <h2 id="s7" style={h2}>7. Disclosure of Personal Data</h2>
        <ol style={ol}>
          <Clause n="7.1">We disclose Personal Data only to Data Processors engaged under written contracts that require them to process it solely on our documented instructions and to maintain appropriate security. These are: Sendinblue SAS (&ldquo;Brevo&rdquo;), for Waitlist management and email delivery, including delivery of the Report; Google, for our mailboxes; Vercel Inc., for Website hosting; and PostHog Inc., using its European Union hosting region, for Website analytics.</Clause>
          <Clause n="7.2">We may also disclose Personal Data where required by law, regulation, court order or a competent authority, or where necessary to establish, exercise or defend legal claims.</Clause>
          <Clause n="7.3">If you message us on WhatsApp, WhatsApp also handles your messages under its own terms and privacy policy. The Website links to other services, such as social networks and a directory of support lines. Their own privacy notices apply when you use them.</Clause>
          <Clause n="7.4">In the event of a merger, acquisition, reorganisation or sale of all or part of our business, Personal Data may be transferred to the successor entity, which will be bound by obligations consistent with this Notice.</Clause>
          <Clause n="7.5">We may disclose Personal Data to our professional advisers, including lawyers, auditors and insurers, where reasonably necessary for them to advise or act for us and subject to duties of confidentiality.</Clause>
          <Clause n="7.6">We may replace or add Data Processors from time to time, subject to the contractual safeguards described in clause 7.1. The current list is the one set out in this Notice.</Clause>
          <Clause n="7.7">We are not responsible for the content, security or privacy practices of websites, applications or services that we do not control, including those reached through links on the Website.</Clause>
        </ol>

        <h2 id="s8" style={h2}>8. International transfers</h2>
        <ol style={ol}>
          <Clause n="8.1">Our Data Processors may process Personal Data outside the jurisdiction in which it was collected, including in the European Union and the United States. Where such transfers occur, we ensure an adequate level of protection in accordance with Part VIII of the NDPA and Chapter V of the UK GDPR and EU GDPR, including by relying on adequacy decisions or standard contractual clauses approved by the relevant authority.</Clause>
          <Clause n="8.2">You may contact us as set out in clause 3.2 for further information about the safeguards that apply to a transfer of your Personal Data.</Clause>
        </ol>

        <h2 id="s9" style={h2}>9. Retention</h2>
        <ol style={ol}>
          <Clause n="9.1">Waitlist data is retained until you unsubscribe, withdraw your consent or request erasure, and in any event for no longer than is necessary for the purposes set out in clause 5.</Clause>
          <Clause n="9.2">Following an unsubscribe request, we retain your email address on a suppression list solely to ensure that we honour your request.</Clause>
          <Clause n="9.3">Reports are kept only for as long as we need them to look after your place on the Waitlist or your membership. You may withdraw your consent and ask us to delete your Report at any time, and this does not affect your place on the Waitlist.</Clause>
          <Clause n="9.4">Messages with our team are kept for as long as we need them to look after your enquiry, your place or your membership. Records of payments and refunds are kept for as long as tax and accounting law requires.</Clause>
          <Clause n="9.5">Website analytics data is retained for no longer than is necessary for the analytical purposes for which it was collected.</Clause>
          <Clause n="9.6">In deciding how long to retain Personal Data, we take into account its amount, nature and sensitivity, the purposes for which we Process it, the potential risk of harm from unauthorised use or disclosure, and applicable legal, regulatory, tax and accounting requirements.</Clause>
          <Clause n="9.7">We may retain Personal Data for longer than stated in this clause 9 where that is necessary to comply with the law, to resolve a dispute or to establish, exercise or defend legal claims. Copies held in routine backups are removed in the ordinary course of the backup cycle.</Clause>
        </ol>

        <h2 id="s10" style={h2}>10. Security</h2>
        <ol style={ol}>
          <Clause n="10.1">We implement appropriate technical and organisational measures to protect Personal Data against accidental or unlawful destruction, loss, alteration, unauthorised disclosure or access, including encryption in transit and access controls limited to personnel with a need to know.</Clause>
          <Clause n="10.2">In the event of a personal data breach likely to result in a risk to your rights and freedoms, we will notify the relevant supervisory authority and, where required, you, within the timeframes prescribed by Data Protection Law.</Clause>
          <Clause n="10.3">No method of transmission over the internet and no method of storage is completely secure. While we take the measures described in this clause 10, we cannot guarantee absolute security. You are responsible for keeping your own devices and your email and messaging accounts secure, including after we have sent your Report to them. Nothing in this clause limits our obligations under Data Protection Law.</Clause>
        </ol>

        <h2 id="s11" style={h2}>11. Your rights</h2>
        <ol style={ol}>
          <Clause n="11.1">Subject to the conditions and exceptions in Data Protection Law (including sections 34 to 38 of the NDPA and Articles 15 to 21 of the UK GDPR and EU GDPR), you have the right to: (a) obtain confirmation of whether we process your Personal Data and a copy of it; (b) have inaccurate or incomplete Personal Data rectified; (c) have your Personal Data erased; (d) restrict Processing; (e) object to Processing based on legitimate interests; (f) receive your Personal Data in a structured, commonly used and machine-readable format and transmit it to another controller; and (g) withdraw your consent at any time, without affecting the lawfulness of Processing carried out before withdrawal.</Clause>
          <Clause n="11.2">You may unsubscribe from our emails at any time using the link included in every email.</Clause>
          <Clause n="11.3">To exercise any of your rights, contact us as set out in clause 3.2. We may need to verify your identity before acting on your request. We will respond within one month of receipt, which may be extended where permitted by law, in which case we will inform you of the extension and the reasons for it.</Clause>
          <Clause n="11.4">We do not ordinarily charge for responding to a request. Where a request is manifestly unfounded or excessive, in particular because it is repetitive, we may charge a reasonable fee or decline to act on it, to the extent Data Protection Law permits, and we will tell you why.</Clause>
          <Clause n="11.5">Your rights are not absolute. We may be entitled or required to retain or withhold certain information, including to protect the rights of others, to comply with the law or to establish, exercise or defend legal claims.</Clause>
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
          <Clause n="14.1">We reserve the right, at our sole discretion, to amend, supplement or replace this Notice, in whole or in part, at any time, for any reason and without prior notice to you.</Clause>
          <Clause n="14.2">Every amendment takes effect as soon as the revised Notice is published on this page, unless the revised Notice states a later date. The effective date and version number at the top of this page identify the Notice in force.</Clause>
          <Clause n="14.3">You are responsible for reviewing this page from time to time. Your continued use of the Services after a revised Notice is published constitutes your acknowledgement of it.</Clause>
          <Clause n="14.4">We are not obliged to notify you individually of any amendment, except where Data Protection Law requires it. In particular, where the law requires your Consent before we Process your health data for a new purpose, we will ask for it, and an amendment to this Notice does not take its place.</Clause>
        </ol>

        <h2 id="s15" style={h2}>15. General provisions</h2>
        <ol style={ol}>
          <Clause n="15.1">This Notice does not form part of any contract between you and us and does not create contractual rights or obligations for either of us.</Clause>
          <Clause n="15.2">If any provision of this Notice is found to be invalid or unenforceable, the remaining provisions continue in full force and effect.</Clause>
          <Clause n="15.3">A failure or delay by us in exercising any right described in this Notice does not operate as a waiver of that right.</Clause>
          <Clause n="15.4">This Notice is governed by the laws of the Federal Republic of Nigeria. This does not deprive you of any mandatory protection that applies to you under the law of the country in which you live.</Clause>
          <Clause n="15.5">This Notice is issued in English. If it is translated, the English version prevails to the extent the law permits.</Clause>
        </ol>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
