"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, BadgeCheck, ChevronDown, CircleAlert, Phone } from "lucide-react";
import ToolIcon from "./ToolIcon";
import CompanyAutocomplete from "./CompanyAutocomplete";
import { contact } from "../data/site";
import { TIERS } from "../lib/employer";

// Pick your employer and see how each lender categorises it.
export default function EmployerCheck({ compact = false }) {
  const [state, setState] = useState({ status: "idle" });
  const [showUnlisted, setShowUnlisted] = useState(false);
  const request = useRef(0);

  const lookUp = async (company) => {
    const ticket = ++request.current;
    setShowUnlisted(false);
    setState({ status: "loading", company });
    try {
      const res = await fetch(`/api/companies/${company.id}/lenders?name=${encodeURIComponent(company.name)}`);
      const body = await res.json();
      if (ticket !== request.current) return;
      if (!res.ok) throw new Error(body.error);
      setState({ status: "done", ...body });
    } catch (error) {
      if (ticket === request.current) setState({ status: "error", message: error.message, company });
    }
  };

  const listed = state.status === "done" ? state.lenders.filter((lender) => lender.tier !== "unlisted") : [];
  const unlisted = state.status === "done" ? state.lenders.filter((lender) => lender.tier === "unlisted") : [];

  return (
    <div className={compact ? "employer-check compact" : "employer-check"}>
      <div className="calc-title">
        <span className="tool-icon employer"><ToolIcon name="employer" size={44} /></span>
        <div>
          <h2>Employer check</h2>
          <p>See how lenders rate your company. A better category usually means a lower rate and a higher amount.</p>
        </div>
      </div>

      <label className="employer-label">
        Your employer
        <CompanyAutocomplete
          name="employer"
          placeholder="Search your company, e.g. Infosys"
          onSelect={lookUp}
          onTextChange={(value) =>
            setState((current) => (current.company && value === current.company.name ? current : { status: "idle" }))
          }
        />
      </label>

      <div className="employer-result" aria-live="polite">
        {state.status === "idle" && (
          <p className="employer-hint">Choose your company from the list to see its category with each lender.</p>
        )}

        {state.status === "loading" && (
          <div className="lender-skeleton" aria-label="Loading lender categories">
            {[0, 1, 2, 3].map((row) => <span key={row} />)}
          </div>
        )}

        {state.status === "error" && (
          <p className="form-error" role="alert">
            <CircleAlert size={18} aria-hidden="true" /> {state.message || "We could not load this right now."} Call{" "}
            <a href={`tel:${contact.phone}`}>{contact.phone}</a> and a V2F expert will check for you.
          </p>
        )}

        {state.status === "done" && (
          <>
            <div className="employer-summary">
              <BadgeCheck size={22} aria-hidden="true" />
              <p>
                <strong>{state.company.name}</strong> is listed with{" "}
                <strong>{state.listedCount} of {state.lenders.length}</strong> lenders we work with.
              </p>
            </div>

            {listed.length > 0 ? (
              <ul className="lender-list">
                {listed.map((lender, index) => (
                  <li key={lender.name} className={`tier-${lender.tier}`} style={{ "--row": index }}>
                    <span className="lender-avatar">
                      {lender.logo ? <img src={lender.logo} alt="" /> : lender.initials}
                    </span>
                    <span className="lender-name">
                      <strong>{lender.name}</strong>
                      <small>{lender.type}</small>
                    </span>
                    <span className="lender-category">
                      <span className="category-chip">{lender.category}</span>
                      <small>{TIERS[lender.tier]}</small>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="employer-hint">
                No lender has categorised this company yet. Lenders can still lend on your salary and banking record.
              </p>
            )}

            {unlisted.length > 0 && (
              <div className="unlisted">
                <button type="button" className="unlisted-toggle" aria-expanded={showUnlisted} onClick={() => setShowUnlisted((value) => !value)}>
                  Not yet listed with {unlisted.length} lenders
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {showUnlisted && <p>{unlisted.map((lender) => lender.name).join(", ")}</p>}
              </div>
            )}

            <div className="card-actions employer-actions">
              <Link className="primary-action" href="/apply-now">
                Get offers for {state.company.name.length > 28 ? "your company" : state.company.name} <ArrowRight size={18} />
              </Link>
              <a className="ghost-action" href={`tel:${contact.phone}`}><Phone size={17} /> Ask an expert</a>
            </div>
            <p className="disclaimer">
              Category names are each lender&apos;s own and can change. Final eligibility depends on the lender&apos;s policy,
              your credit score, salary and banking history.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
