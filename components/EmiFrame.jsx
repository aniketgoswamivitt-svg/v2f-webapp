"use client";

import { useMemo, useState } from "react";
import { rupees, schedule, yearly } from "../lib/loan";

const MAX_MONTHS = 96; // eight years: the schedule shows one row a year, all of them
const toNumber = (value) => Math.max(0, Number(value) || 0);

// One app window: the inputs and totals on the left, the month-by-month schedule on the right.
export default function EmiFrame() {
  const [amount, setAmount] = useState("800000");
  const [rate, setRate] = useState("11.5");
  const [months, setMonths] = useState("60");

  const plan = useMemo(
    () => schedule(toNumber(amount), toNumber(rate), Math.min(MAX_MONTHS, Math.floor(toNumber(months)))),
    [amount, rate, months]
  );
  const years = yearly(plan.rows);

  return (
    <div className="ui app" data-visual="" aria-label="EMI calculator">
      <div className="app__pane app__pane--list">
        <div className="ui-panel">
          <div className="ui-head">
            <span className="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span className="ui-title">Your loan</span>
          </div>
          <div className="emi__inputs">
            <label className="calc__field">
              Loan amount (₹)
              <input inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} />
            </label>
            <label className="calc__field">
              Interest rate (% a year)
              <input inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value.replace(/[^\d.]/g, ""))} />
            </label>
            <label className="calc__field">
              Tenure (months, up to 96)
              <input inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value.replace(/\D/g, ""))} />
            </label>
          </div>
          <dl className="emi__totals" aria-live="polite">
            <div><dt>Monthly EMI</dt><dd>{rupees(plan.emi)}</dd></div>
            <div><dt>Total interest</dt><dd>{rupees(Math.max(0, plan.interest))}</dd></div>
            <div><dt>Total payment</dt><dd>{rupees(plan.total)}</dd></div>
          </dl>
        </div>
      </div>
      <div className="app__pane app__pane--open">
        <div className="ui-panel">
          <div className="ui-head">
            <span className="ui-title">Repayment schedule</span>
            <span className="ui-spacer"></span>
            <span className="ui-meta">{plan.rows.length} months, by year</span>
          </div>
          <table className="emi__table">
            <thead>
              <tr><th scope="col">Year</th><th scope="col">Principal</th><th scope="col">Interest</th><th scope="col">Balance</th></tr>
            </thead>
            <tbody>
              {years.map((row) => (
                <tr key={row.year}>
                  <td>Year {row.year}</td>
                  <td>{rupees(row.paid)}</td>
                  <td>{rupees(row.interest)}</td>
                  <td>{rupees(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
