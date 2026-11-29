"use client";

import { useEffect, useState } from "react";
import { FIGURES_KEY } from "./WhatsAppLink";
import { ASSUMED_MONTHS, ASSUMED_RATE, eligibility, rupees } from "../lib/loan";

const toNumber = (value) => Math.max(0, Number(value) || 0);

// The hero's window: the eligibility check itself, live.
export default function EligibilityWindow() {
  const [salary, setSalary] = useState("75000");
  const [emis, setEmis] = useState("12000");
  const [wanted, setWanted] = useState("800000");
  // Kept for this visit only, so the WhatsApp message can carry the same figures.
  useEffect(() => {
    try {
      sessionStorage.setItem(FIGURES_KEY, JSON.stringify({ salary: toNumber(salary), emis: toNumber(emis), wanted: toNumber(wanted) }));
    } catch {}
  }, [salary, emis, wanted]);

  const result = eligibility(toNumber(salary), toNumber(emis), toNumber(wanted));

  return (
    <div className="ly-piece ui ui-panel calc">
      <div className="ui-head">
        <span className="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span className="ui-title">Eligibility check</span>
        <span className="ui-spacer"></span>
        <span className="ui-meta">Estimate at {ASSUMED_RATE}% over {ASSUMED_MONTHS / 12} years</span>
      </div>
      <div className="calc__body">
        <div className="calc__row">
          <label className="calc__field">
            Monthly in-hand salary (₹)
            <input inputMode="numeric" value={salary} onChange={(e) => setSalary(e.target.value.replace(/\D/g, ""))} />
          </label>
          <label className="calc__field">
            Current EMIs (₹)
            <input inputMode="numeric" value={emis} onChange={(e) => setEmis(e.target.value.replace(/\D/g, ""))} />
          </label>
          <label className="calc__field">
            Loan amount (₹)
            <input inputMode="numeric" value={wanted} onChange={(e) => setWanted(e.target.value.replace(/\D/g, ""))} />
          </label>
        </div>
        <dl className="calc__row calc__out" aria-live="polite">
          <div>
            <dt>EMI you can afford</dt>
            <dd>{rupees(result.capacity)}</dd>
          </div>
          <div>
            <dt>Estimated loan</dt>
            <dd>{rupees(result.loan)}</dd>
          </div>
          <div>
            <dt>Covers the loan you need</dt>
            <dd>{result.fit}%</dd>
          </div>
        </dl>
        <p className="calc__note">
          Assumes EMIs can take up to 70% of your salary, at {ASSUMED_RATE}% interest over {ASSUMED_MONTHS / 12} years. The lender sets the final amount.
        </p>
      </div>
    </div>
  );
}
