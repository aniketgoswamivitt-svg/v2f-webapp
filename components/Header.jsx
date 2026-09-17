"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeIndianRupee,
  BookOpen,
  Building2,
  Calculator,
  CalendarClock,
  Home,
  Landmark,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  X
} from "lucide-react";
import { useState } from "react";
import { contact, navItems } from "../data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <span>India-wide loan comparison and DSA assistance</span>
        <div>
          <a href={`tel:${contact.phone}`}><Phone size={15} /> Talk to Expert</a>
          <Link href="/callback"><CalendarClock size={15} /> Request Callback</Link>
        </div>
      </div>

      <div className="main-nav">
        <Link href="/" className="brand" aria-label="V2F home">
          <span className="brand-mark">V2F</span>
          <span>
            <strong>{contact.brand}</strong>
            <small>Vitt Future Finance</small>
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
              BadgeIndianRupee,
              BookOpen,
              Building2,
              Calculator,
              Home,
              Mail,
              ShieldCheck,
              SlidersHorizontal
            };
            const Icon = icons[item.icon] ?? Landmark;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                <Icon size={15} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link className="outline-action" href="/sign-in">
            Sign In
          </Link>
          <Link className="primary-action" href="/apply-now">
            <BadgeIndianRupee size={17} />
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
