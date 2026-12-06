"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeIndianRupee,
  BookOpen,
  Building2,
  Calculator,
  Home,
  Landmark,
  LogIn,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import { contact, navItems } from "../data/site";

const navIcons = {
  BadgeIndianRupee,
  BookOpen,
  Building2,
  Calculator,
  Home,
  Mail,
  ShieldCheck,
  SlidersHorizontal
};

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the page changes or the visitor presses Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <span>India-wide loan comparison and DSA assistance</span>
        <div>
          <a href={`tel:${contact.phone}`}><span className="utility-icon call ring"><Phone size={15} /></span> Talk to Expert</a>
          <Link href="/callback"><span className="utility-icon message"><MessageCircle size={15} /></span> Request Callback</Link>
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
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X key="close" size={20} /> : <Menu key="open" size={20} />}
        </button>

        <nav id="primary-navigation" className={open ? "nav open" : "nav"} aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = navIcons[item.icon] ?? Landmark;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "active" : ""}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="nav-icon"><Icon size={15} /></span>
                {item.label}
              </Link>
            );
          })}
          <div className="nav-actions">
            <Link className="primary-action" href="/apply-now" onClick={() => setOpen(false)}>
              <BadgeIndianRupee size={17} /> Apply Now
            </Link>
            <a className="outline-action" href={`tel:${contact.phone}`}>
              <Phone size={17} /> Talk to Expert
            </a>
            <Link className="ghost-action" href="/sign-in" onClick={() => setOpen(false)}>
              <LogIn size={17} /> Sign In
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <Link className="outline-action" href="/sign-in">
            <LogIn size={16} />
            Sign In
          </Link>
          <Link className="primary-action" href="/apply-now">
            <span className="button-icon"><BadgeIndianRupee size={17} /></span>
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  );
}
