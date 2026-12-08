import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

/* Custom, not from the canvas. Plain-language privacy policy for the website and waitlist. */

export const metadata: Metadata = {
  title: "Privacy policy — Aurea",
  description: "What Aurea collects when you visit our website or join the waitlist, why, and the choices you have.",
};

const h2 = { margin: "40px 0 12px", fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "26px", lineHeight: 1.2, color: "#0E1E22" } as const;
const p = { margin: "0 0 14px", fontSize: "17px", lineHeight: 1.65, color: "#3E4C4A" } as const;
const li = { margin: "0 0 8px", fontSize: "17px", lineHeight: 1.6, color: "#3E4C4A" } as const;
const ul = { margin: "0 0 14px", paddingLeft: "22px" } as const;
const a = { color: "#0B5D55" } as const;

export default function Page() {
  return (
    <>
      <SiteNav />
      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 24px 96px" }} className="au-prose">
        <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.18em", color: "#0B5D55" }}>PRIVACY POLICY</span>
        <h1 style={{ margin: "12px 0 12px", fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.05, color: "#0E1E22" }}>
          Your information, in plain words.
        </h1>
        <p style={{ ...p, fontSize: "15px", color: "#6B7674" }}>Last updated 8 December 2026</p>
        <p style={p}>
          This policy explains what we collect when you visit aurealife.co or join our waitlist, why we collect it, who helps us
          handle it, and what you can ask us to do with it. If anything here is unclear, email us at{" "}
          <a href="mailto:hello@aurealife.co" style={a}>hello@aurealife.co</a>.
        </p>

        <h2 style={h2}>Who we are</h2>
        <p style={p}>
          Aurea is run by Aurea Life Science Limited (&ldquo;Aurea&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). We decide how your
          information is used, which makes us the data controller under the Nigeria Data Protection Act 2023, the UK GDPR and the
          EU GDPR, where they apply to you.
        </p>

        <h2 style={h2}>What we collect</h2>
        <p style={p}>When you join the waitlist, we collect what you type into the form:</p>
        <ul style={ul}>
          <li style={li}>Your first name and email address.</li>
          <li style={li}>Who you&rsquo;re joining for (for example yourself, a parent or your team).</li>
          <li style={li}>How you heard about us, if you choose to tell us.</li>
        </ul>
        <p style={p}>We also record a few details automatically with your sign-up:</p>
        <ul style={ul}>
          <li style={li}>The page you signed up on, and the date you signed up and confirmed your email.</li>
          <li style={li}>The country you signed up from, worked out from your internet connection. We don&rsquo;t keep your IP address with your sign-up.</li>
          <li style={li}>Campaign tags in the link you followed (such as utm_source), so we know which posts and partners bring people to us.</li>
        </ul>
        <p style={p}>
          We don&rsquo;t ask for any health information on this website. When membership opens, we&rsquo;ll explain clearly, before you share
          anything, how we look after your health information.
        </p>

        <h2 style={h2}>Cookies and analytics</h2>
        <p style={p}>
          We measure how people use the site so we can make it better. If you accept cookies, we use them to understand visits and,
          sometimes, to replay how a page was used, with everything you type hidden. If you decline, we only count visits anonymously,
          without cookies. You can change your choice any time.
        </p>

        <h2 style={h2}>Why we use it</h2>
        <ul style={ul}>
          <li style={li}>To confirm your email and keep your place on the waitlist.</li>
          <li style={li}>To send you news about Aurea, early access and founding-member offers.</li>
          <li style={li}>To understand who is interested in Aurea and which channels reach them, so we can plan our launch.</li>
          <li style={li}>To keep the site secure and working properly.</li>
        </ul>
        <p style={p}>
          We rely on your consent for the waitlist emails and for analytics cookies, which is why we ask you to confirm your email
          first. You can withdraw your consent at any time. For keeping the site secure and working, we rely on our legitimate
          interest in running a safe website.
        </p>

        <h2 style={h2}>Who helps us</h2>
        <p style={p}>We use a small number of trusted service providers who handle information only on our instructions:</p>
        <ul style={ul}>
          <li style={li}><strong>Brevo</strong> stores the waitlist and sends our emails.</li>
          <li style={li}><strong>Vercel</strong> hosts this website.</li>
          <li style={li}><strong>PostHog</strong> (EU hosting) provides our website analytics.</li>
        </ul>
        <p style={p}>
          Some of these providers process information outside the country you live in, including in the European Union and the
          United States. Where that happens, we rely on safeguards the law recognises, such as standard contractual clauses. We may
          also share information if the law requires it.
        </p>

        <h2 style={h2}>How long we keep it</h2>
        <p style={p}>
          We keep your waitlist details until you unsubscribe or ask us to delete them. If you unsubscribe, we keep only your email
          address on a suppression list so we don&rsquo;t email you again by mistake. Analytics data is kept for no longer than we
          need it to understand how the site is used.
        </p>

        <h2 style={h2}>Your rights</h2>
        <p style={p}>Depending on where you live, you can ask us to:</p>
        <ul style={ul}>
          <li style={li}>Give you a copy of the information we hold about you.</li>
          <li style={li}>Correct it, or delete it.</li>
          <li style={li}>Stop or limit how we use it, or move it to another provider.</li>
          <li style={li}>Stop sending you emails. Every email has an unsubscribe link, or you can just reply and tell us.</li>
        </ul>
        <p style={p}>
          Email <a href="mailto:hello@aurealife.co" style={a}>hello@aurealife.co</a> and we&rsquo;ll reply within one month. If
          you&rsquo;re not happy with our answer, you can complain to your data protection regulator: the Nigeria Data Protection
          Commission, the UK Information Commissioner&rsquo;s Office, or the authority where you live in the EU.
        </p>

        <h2 style={h2}>Keeping it safe</h2>
        <p style={p}>
          Your information travels over encrypted connections, and only the people who need it to run the waitlist can see it.
        </p>

        <h2 style={h2}>Children</h2>
        <p style={p}>Aurea is for adults. Our waitlist is not meant for anyone under 18.</p>

        <h2 style={h2}>Changes to this policy</h2>
        <p style={p}>
          If we change how we use your information, we&rsquo;ll update this page and the date at the top. If the change is
          significant, we&rsquo;ll tell you by email first.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
