"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, CircleAlert, TrendingDown } from "lucide-react";
import ToolIcon from "./ToolIcon";
import { rupees } from "../lib/eligibility";
import { compareTransfer } from "../lib/transfer";

const fields = [
  ["outstanding", "Outstanding on current loan", "1"],
  ["oldRate", "Current rate (% a year)", "0.1"],
  ["oldMonths", "Months left", "1"],
  ["foreclosurePct", "Foreclosure charge (%)", "0.1"],
  ["newRate", "New rate (% a year)", "0.1"],
  ["newMonths", "New tenure (months)", "1"],
  ["processingPct", "New processing fee (%)", "0.1"],
  ["topUp", "Top-up amount (optional)", "1"]
];

// Should you move your loan to a lower rate? Compares the full remaining cost, fees included.
export default function TransferCalculator() {
  const [values, setValues] = useState({
    outstanding: "500000",
    oldRate: "16",
    oldMonths: "36",
    foreclosurePct: "4",
    newRate: "11.5",
    newMonths: "36",
    processingPct: "1.5",
    topUp: ""
  });
  const set = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }));

  const r = useMemo(
    () => compareTransfer(Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value) || 0]))),
    [values]
  );
  const ready = r.oldEmi > 0 && r.newEmi > 0;

  return (
    <div className="calc-card wide transfer-tool">
      <div className="calc-title">
        <span className="tool-icon emi"><ToolIcon name="transfer" size={44} /></span>
        <div>
          <h2>Balance transfer check</h2>
          <p>Is moving your loan to a lower rate worth it once fees are counted? Add a top-up to see its cost separately.</p>
        </div>
      </div>

      <div className="input-grid four">
        {fields.map(([key, label, step]) => (
          <label key={key}>
            {label}
            <input type="number" min="0" step={step} inputMode="decimal" value={values[key]} onChange={set(key)} />
          </label>
        ))}
      </div>

      {ready ? (
        <div className="transfer-result" aria-live="polite">
          <div className={`transfer-verdict ${r.worthIt ? "good" : "bad"}`}>
            {r.worthIt ? <TrendingDown size={24} aria-hidden="true" /> : <CircleAlert size={24} aria-hidden="true" />}
            <div>
              <strong>{r.worthIt ? `You could save about ${rupees(r.saving)} in total` : `Switching would cost about ${rupees(-r.saving)} more`}</strong>
              <span>
                {r.worthIt && r.breakEven
                  ? `The switching costs are paid back by month ${r.breakEven}.`
                  : r.worthIt
                    ? "The saving comes mostly from the different tenure, not a lower EMI."
                    : "Fees and charges outweigh the lower rate for this loan."}
              </span>
            </div>
          </div>

          <div className="compare-grid">
            <div>
              <span>Current loan</span>
              <strong>{rupees(r.oldEmi)}/month</strong>
              <small>{rupees(r.oldRemaining)} left to pay</small>
            </div>
            <div>
              <span>After transfer</span>
              <strong>{rupees(r.newEmi)}/month</strong>
              <small>{rupees(r.newRemaining)} including fees</small>
            </div>
            <div>
              <span>Paid upfront</span>
              <strong>{rupees(r.upfront)}</strong>
              <small>Foreclosure {rupees(r.foreclosure)}, processing {rupees(r.processing)}</small>
            </div>
          </div>

          {r.topUpEmi > 0 && (
            <div className="topup-note">
              <strong>Top-up is extra borrowing.</strong> It adds {rupees(r.topUpEmi)} a month (total EMI {rupees(r.totalNewEmi)}),
              and you would receive about {rupees(r.topUpCash)} after its processing fee.
            </div>
          )}

          <div className="card-actions">
            <Link className="primary-action" href="/callback">Get a foreclosure quote checked <ArrowRight size={18} /></Link>
          </div>
        </div>
      ) : (
        <p className="employer-hint">Enter your current loan and the new rate to compare.</p>
      )}

      <p className="disclaimer">
        <CheckCircle2 size={16} />
        Indicative. Use the lender&apos;s foreclosure quote for the real closing amount; insurance, stamp duty and legal
        charges can add to the cost. Your old loan counts until the lender confirms it is closed.
      </p>
    </div>
  );
}
