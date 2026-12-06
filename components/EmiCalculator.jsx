"use client";

import { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";
import ToolIcon from "./ToolIcon";

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (!principal || !months) return 0;
  if (!monthlyRate) return principal / months;
  return (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
}

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(800000);
  const [rate, setRate] = useState(11.5);
  const [tenure, setTenure] = useState("60");

  const handlePrincipalChange = (e) => {
    const val = e.target.value;
    setPrincipal(val === '' ? 0 : Number(val));
  };

  const handleRateChange = (e) => {
    const val = e.target.value;
    setRate(val === '' ? 0 : Number(val));
  };

  const handleTenureChange = (e) => {
    const val = e.target.value;
    if (val === "" || Number(val) >= 0) {
      setTenure(val);
    }
  };

  const result = useMemo(() => {
    const tenureMonths = Number(tenure) || 0;
    const emi = calculateEmi(principal, rate, tenureMonths);
    const totalPayment = emi * tenureMonths;
    // With no tenure there is no loan to repay yet, so show zero rather than minus the principal.
    const totalInterest = emi ? totalPayment - principal : 0;
    const rows = [];
    let balance = principal;
    const monthlyRate = rate / 12 / 100;

    for (let month = 1; month <= Math.min(tenureMonths, 12); month += 1) {
      const interest = balance * monthlyRate;
      const principalPaid = Math.max(0, emi - interest);
      balance = Math.max(0, balance - principalPaid);
      rows.push({ month, interest, principalPaid, balance });
    }

    return { emi, totalPayment, totalInterest, rows };
  }, [principal, rate, tenure]);

  return (
    <div className="calc-card wide">
      <div className="calc-title">
        <span className="tool-icon emi"><ToolIcon name="emi" size={44} /></span>
        <div>
          <h2>EMI Calculator</h2>
          <p>Model EMI, total interest and the first year schedule.</p>
        </div>
      </div>
      <div className="input-grid three">
        <label>
          Loan amount
          <input value={principal || ''} type="number" min="0" onChange={handlePrincipalChange} placeholder="Enter loan amount" />
        </label>
        <label>
          Interest rate (% p.a.)
          <input value={rate || ''} type="number" min="0" step="0.1" onChange={handleRateChange} placeholder="Enter interest rate" />
        </label>
        <label>
          Tenure (months)
          <input value={tenure} type="number" min="0" onChange={handleTenureChange} placeholder="Enter tenure" />
        </label>
      </div>
      <div className="result-grid">
        <div>
          <span>Monthly EMI</span>
          <strong>Rs. {Math.round(result.emi).toLocaleString("en-IN")}</strong>
        </div>
        <div>
          <span>Total interest</span>
          <strong>Rs. {Math.round(result.totalInterest).toLocaleString("en-IN")}</strong>
        </div>
        <div>
          <span>Total payment</span>
          <strong>Rs. {Math.round(result.totalPayment).toLocaleString("en-IN")}</strong>
        </div>
      </div>
      <div className="chart-panel">
        <div className="chart-heading"><BarChart3 size={18} /> First 12 months amortization</div>
        {!result.emi && <p className="chart-empty">Enter a loan amount and tenure to see the schedule.</p>}
        {!!result.emi && result.rows.map((row) => (
          <div className="schedule-row" key={row.month}>
            <span>Month {row.month}</span>
            <div className="bar">
              <i style={{ width: `${Math.min(100, (row.principalPaid / Math.max(result.emi, 1)) * 100)}%` }} />
            </div>
            <span>Rs. {Math.round(row.balance).toLocaleString("en-IN")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
