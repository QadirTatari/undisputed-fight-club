import { ACADEMY, NAV_LINKS } from "../data/content";

export default function Header() {
  return (
    <header className="header container">
      <a href="#top" className="logo">
        {ACADEMY}
      </a>
      <nav aria-label="Main" className="nav">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav-link">
            {l.label}
          </a>
        ))}
        <a href="#trial" className="btn btn-primary btn-sm">
          Book a trial
        </a>
      </nav>
    </header>
  );
}