"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, Building2, HelpCircle, Home, Mail, Menu, Phone, PhoneIncoming, ShieldCheck, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { contact, navItems } from "../data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="V2F home">
        <span className="brand-mark">V2F</span>
        <span>
          <strong>{contact.company}</strong>
          <small>Loan comparison</small>
        </span>
      </Link>

      <button
        className="icon-button menu-toggle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav className={open ? "nav open" : "nav"} aria-label="Primary navigation">
        {navItems.map((item) => {
          const icons = {
            Home,
            HelpCircle,
            Calculator,
            ShieldCheck,
            Building2,
            Mail,
            PhoneIncoming
          };
          const Icon = icons[item.icon] ?? Sparkles;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              <Icon size={14} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="header-actions">
        <a className="ghost-action" href={`tel:${contact.phone}`}>
          <Phone size={17} />
          {contact.phone}
        </a>
        <a className="ghost-action" href={`tel:${contact.phone2}`}>
          <Phone size={17} />
          {contact.phone2}
        </a>
        <Link className="primary-action" href="/apply-now">
          <Sparkles size={17} />
          Apply Now
        </Link>
      </div>
    </header>
  );
}
