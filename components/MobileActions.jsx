import Link from "next/link";
import { BadgeIndianRupee, Phone } from "lucide-react";
import { contact } from "../data/site";

// On phones the header has no room for buttons, so the two main actions stay at the bottom.
export default function MobileActions() {
  return (
    <div className="mobile-actions">
      <a className="outline-action" href={`tel:${contact.phone}`}>
        <span className="ring"><Phone size={17} /></span> Call expert
      </a>
      <Link className="primary-action" href="/apply-now">
        <BadgeIndianRupee size={17} /> Apply Now
      </Link>
    </div>
  );
}
