/* eslint-disable @next/next/no-html-link-for-pages */
import { Logo } from "./Logo";

const LINKS = [
  ["/approach", "How it works"],
  ["/biology", "Your biology"],
  ["/biomarkers", "Biomarkers"],
  ["/membership", "Membership"],
  ["/loved-ones", "For loved ones"],
];

/** The one navigation used on every page. `over` lays it in white across a photo hero. */
export function SiteNav({ joinHref = "/#join", over = false }: { joinHref?: string; over?: boolean }) {
  const links = LINKS.map(([href, label]) => (
    <a key={href} href={href}>{label}</a>
  ));
  return (
    <div className={over ? "nav-over" : undefined}>
      <nav aria-label="Main" className="wrap nav">
        <a href="/" aria-label="Aurea home" className="logo"><Logo /></a>
        <div className="nav-links">{links}</div>
        <a href={joinHref} className="btn btn-small">Request your place</a>
        <details className="nav-menu">
          <summary>Menu</summary>
          <div>{links}</div>
        </details>
      </nav>
    </div>
  );
}
