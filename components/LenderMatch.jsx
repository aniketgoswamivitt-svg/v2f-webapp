"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, CircleAlert, Phone } from "lucide-react";
import MatchForm from "./MatchForm";
import ToolIcon from "./ToolIcon";
import { contact } from "../data/site";
import { initialsOf, lenders as lenderData } from "../data/lenders";

const STATUS = {
  likely: { label: "Good fit", className: "fit-likely" },
  possible: { label: "Possible", className: "fit-possible" },
  unlikely: { label: "Unlikely", className: "fit-unlikely" }
};
const logoOf = (name) => lenderData.find((lender) => lender.name === name);
const lakh = (amount) => `₹${(amount / 100000).toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh`;

// Which lenders fit this customer, ranked, with a rough amount each. The lender rules are applied
// on the server (POST /api/lender-match); this page only ever sees names, amounts and plain reasons.
export default function LenderMatch() {
  const [state, setState] = useState({ status: "idle" });
  const [showUnlikely, setShowUnlikely] = useState(false);

  const run = async (form) => {
    setState({ status: "loading" });
    setShowUnlikely(false);
    try {
      const res = await fetch("/api/lender-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      setState({ status: "done", ...body });
    } catch (error) {
      setState({ status: "error", message: error.message });
    }
  };

  const fits = state.status === "done" ? state.lenders.filter((l) => l.status !== "unlikely") : [];
  const misses = state.status === "done" ? state.lenders.filter((l) => l.status === "unlikely") : [];

  return (
    <div className="calc-card wide lender-match">
      <div className="calc-title">
        <span className="tool-icon employer"><ToolIcon name="compare" size={44} /></span>
        <div>
          <h2>Lender match</h2>
          <p>Answer a few questions and see which of our lenders are likely to say yes, and roughly how much each may offer.</p>
        </div>
      </div>

      <MatchForm busy={state.status === "loading"} onSubmit={run} />

      <div className="match-results" aria-live="polite">
        {state.status === "error" && (
          <p className="form-error" role="alert">
            <CircleAlert size={18} aria-hidden="true" /> {state.message || "Lender match is unavailable right now."} Call{" "}
            <a href={`tel:${contact.phone}`}>{contact.phone}</a> and an expert will check for you.
          </p>
        )}

        {state.status === "done" && (
          <>
            <div className="employer-summary">
              <CheckCircle2 size={22} aria-hidden="true" />
              <p>
                <strong>{fits.length} of {state.lenders.length}</strong> lenders could work for you
                {state.employer ? `, using ${state.employer}'s category with each lender` : ""}.
              </p>
            </div>

            <ul className="match-list">
              {fits.map((lender, index) => {
                const logo = logoOf(lender.name);
                return (
                  <li key={lender.id} style={{ "--row": index, "--bank-accent": logo?.accent }}>
                    <span className="lender-avatar">
                      {logo?.logo ? <img src={logo.logo} alt="" /> : <b className="bank-initials">{initialsOf(lender.name)}</b>}
                    </span>
                    <span className="lender-name">
                      <strong>{lender.name}</strong>
                      <small>{lender.type}</small>
                    </span>
                    <span className="match-amount">
                      <strong>Up to {lakh(lender.amount)}</strong>
                      <small>over {lender.tenure / 12} years</small>
                    </span>
                    <span className={`fit-badge ${STATUS[lender.status].className}`}>{STATUS[lender.status].label}</span>
                  </li>
                );
              })}
            </ul>

            {misses.length > 0 && (
              <div className="unlisted">
                <button type="button" className="unlisted-toggle" aria-expanded={showUnlikely} onClick={() => setShowUnlikely((v) => !v)}>
                  {misses.length} lenders are unlikely right now <ChevronDown size={16} aria-hidden="true" />
                </button>
                {showUnlikely && (
                  <ul className="miss-list">
                    {misses.map((lender) => (
                      <li key={lender.id}><strong>{lender.name}</strong>: {lender.reasons.join("; ") || "Does not meet this lender's rules"}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="card-actions employer-actions">
              <Link className="primary-action" href="/apply-now">Apply with these lenders <ArrowRight size={18} /></Link>
              <a className="ghost-action" href={`tel:${contact.phone}`}><Phone size={17} /> Talk to an expert</a>
            </div>
            <p className="disclaimer">
              <CheckCircle2 size={16} />
              Rough guide from each lender&apos;s usual rules for salaried personal loans. &quot;Possible&quot; means some details
              need confirming. Lenders decide after checking your credit report, documents and employer.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
