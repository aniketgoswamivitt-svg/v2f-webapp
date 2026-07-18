import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, loanTypes } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">V2F</div>
          <p>
            Vitt Future Finance helps customers compare lender offers and move
            toward the best-fit approval path.
          </p>
        </div>
        <div>
          <h3>Loans</h3>
          {loanTypes.slice(0, 5).map((loan) => (
            <span className="footer-link" key={loan}>
              {loan}
            </span>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/about">About</Link>
          <Link href="/partner-banks">Partner Banks</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`tel:${contact.phone}`}><Phone size={16} /> {contact.phone}</a>
          <a href={`tel:${contact.phone2}`}><Phone size={16} /> {contact.phone2}</a>
          <a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a>
          <span><MapPin size={16} /> India-wide digital assistance</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Vitt Future Finance.</span>
        <span>Final approval depends on lender policy and credit assessment.</span>
      </div>
    </footer>
  );
}
