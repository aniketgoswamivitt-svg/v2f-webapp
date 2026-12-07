import Link from "next/link";
import { ArrowRight, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import Icon from "./Icon";
import { contact, loanTypeIcons, loanTypes, navItems } from "../data/site";

const loanLinks = {
  "Personal Loans": "/loans/personal-loan",
  "Home Loans": "/loans/home-loan",
  "Loan Against Property": "/loans/loan-against-property",
  "Used Car Loans": "/loans/used-car-loan",
  "Business Loans": "/loans/business-loan",
  "Balance Transfer": "/balance-transfer"
};

const exploreLinks = [
  ...navItems.slice(1),
  { href: "/lender-match", label: "Lender Match" },
  { href: "/employer-check", label: "Employer Check" },
  { href: "/balance-transfer", label: "Balance Transfer Check" },
  { href: "/about", label: "About V2F" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" }
];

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
            <Link
              className="footer-link"
              key={loan}
              href={loanLinks[loan] ?? "/compare-loans"}
            >
              <Icon name={loanTypeIcons[loan]} size={16} className="footer-link-icon" />
              {loan}
            </Link>
          ))}
        </div>
        <div>
          <h3>Explore</h3>
          {exploreLinks.map((item) => (
            <Link className="footer-link" key={item.href} href={item.href}>
              <ChevronRight size={15} className="footer-link-icon" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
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
