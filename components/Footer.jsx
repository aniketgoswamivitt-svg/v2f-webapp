import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { contact, loanTypes, navItems } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="footer-brand" aria-label="V2F home">
            <span className="brand-mark">V2F</span>
            <span>
              <strong>{contact.brand}</strong>
              <small>Vitt Future Finance</small>
            </span>
          </Link>
          <p>
            Compare lender routes, calculate affordability and request expert
            guidance before submitting a loan application.
          </p>
          <Link className="footer-cta" href="/apply-now">
            Start comparison <ArrowRight size={16} />
          </Link>
        </div>
        <div>
          <h3>Loans</h3>
          {loanTypes.slice(0, 6).map((loan) => (
            <span className="footer-link" key={loan}>
              {loan}
            </span>
          ))}
        </div>
        <div>
          <h3>Explore</h3>
          {navItems.slice(1).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`tel:${contact.phone}`}><span className="footer-icon call"><Phone size={16} /></span> {contact.phone}</a>
          <a href={`tel:${contact.phone2}`}><span className="footer-icon call"><Phone size={16} /></span> {contact.phone2}</a>
          <a href={`mailto:${contact.email}`}><span className="footer-icon mail"><Mail size={16} /></span> {contact.email}</a>
          <span><span className="footer-icon location"><MapPin size={16} /></span> India-wide digital assistance</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; 2026 Vitt Future Finance.</span>
        <span>Final approval depends on lender policy and credit assessment.</span>
      </div>
    </footer>
  );
}
