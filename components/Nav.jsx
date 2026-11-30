import { contact, mainAction, navItems } from "../data/site";

// base is "" on the home page and "/" on the legal pages, so the same words lead to the home sections.
export default function Nav({ base = "" }) {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href={`${base}#top`}>
          <span className="mark" data-mark="arc" aria-hidden="true"></span>
          {contact.brand}
        </a>
        <nav className="nav__links" aria-label="Main">
          {navItems.map((item) => (
            <div className="nav__item" key={item.href}>
              <a className="nav__link" href={`${base}${item.href}`}>{item.label}</a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={`${base}#callback`}>{mainAction}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
