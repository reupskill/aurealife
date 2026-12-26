/* eslint-disable @next/next/no-html-link-for-pages */
import { Logo } from "./Logo";

/** The one footer used on every page. */
export function SiteFooter({ joinHref = "/#join" }: { joinHref?: string }) {
  return (
    <footer className="wrap foot">
      <div className="foot-top">
        <div className="stack">
          <span className="logo"><Logo /></span>
          <p className="d3" style={{ maxWidth: 420 }}>On a mission to help humanity live more healthy years of life.</p>
        </div>
        <ul>
          <li><a href="/approach">How it works</a></li>
          <li><a href="/biology">Your biology</a></li>
          <li><a href="/biomarkers">Biomarkers</a></li>
          <li><a href="/membership">Membership</a></li>
          <li><a href="/loved-ones">For loved ones</a></li>
        </ul>
        <ul>
          <li><a href="/health-check">Healthy Years Check</a></li>
          <li><a href="/#faq">Questions</a></li>
          <li><a href={joinHref}>Request your place</a></li>
          <li><a href="mailto:hello@aurealife.co">hello@aurealife.co</a></li>
        </ul>
        <ul>
          <li><a href="https://instagram.com/aurealifehq">Instagram</a></li>
          <li><a href="https://www.linkedin.com/company/aurealifehq">LinkedIn</a></li>
          <li><a href="https://x.com/aurealifehq">X</a></li>
          <li><a href="https://facebook.com/aurealifehq">Facebook</a></li>
        </ul>
      </div>
      <div className="foot-end">
        <p className="fine">© 2026 Aurea Life Science Limited. <a href="/privacy" style={{ fontSize: "inherit", color: "inherit", textDecoration: "underline" }}>Privacy notice</a></p>
        <p className="fine" style={{ maxWidth: 520 }}>Aurea does not replace emergency care or your own doctor. If you feel unwell, contact your doctor or local emergency services.</p>
      </div>
    </footer>
  );
}
