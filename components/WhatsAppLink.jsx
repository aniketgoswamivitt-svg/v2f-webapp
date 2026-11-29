"use client";

import { contact } from "../data/site";
import { rupees } from "../lib/loan";

export const FIGURES_KEY = "v2f-figures";

// Opens a WhatsApp chat with V2F. If the visitor has used the eligibility check, the message
// carries the figures they typed, so they do not have to repeat them.
function message() {
  let figures = null;
  try {
    figures = JSON.parse(sessionStorage.getItem(FIGURES_KEY));
  } catch {
    figures = null;
  }
  const lines = ["Hi V2F, I would like help with a loan."];
  if (figures?.salary) lines.push(`Monthly in-hand salary: ${rupees(figures.salary)}`);
  if (figures?.emis) lines.push(`Current EMIs: ${rupees(figures.emis)}`);
  if (figures?.wanted) lines.push(`Loan needed: ${rupees(figures.wanted)}`);
  return lines.join("\n");
}

export default function WhatsAppLink({ className = "link", children = "Chat on WhatsApp" }) {
  const base = `https://wa.me/91${contact.whatsapp}`;
  return (
    <a
      className={className}
      href={`${base}?text=${encodeURIComponent("Hi V2F, I would like help with a loan.")}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        event.currentTarget.href = `${base}?text=${encodeURIComponent(message())}`;
      }}
    >
      {children}
    </a>
  );
}
