"use client";

import { useMemo, useState } from "react";
import { Calculator, CheckCircle2 } from "lucide-react";

export default function EligibilityCalculator({ compact = false }) {
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [mobile, setMobile] = useState("");
  const [salary, setSalary] = useState(75000);
  const [amount, setAmount] = useState(800000);

  const handleSalaryChange = (e) => {
    const val = e.target.value;
    setSalary(val === '' ? 0 : Number(val));
  };

  const handleAmountChange = (e) => {
    const val = e.target.value;
    setAmount(val === '' ? 0 : Number(val));
  };

  const result = useMemo(() => {
    const eligibleLakhs = Math.max(0, (salary * 0.7) / 2000);
    const eligibleLoan = eligibleLakhs * 100000;
    const fitScore = amount ? Math.min(100, Math.round((eligibleLoan / amount) * 100)) : 0;
    return { eligibleLakhs, eligibleLoan, fitScore };
  }, [salary, amount]);

  return (
    <div className={compact ? "calc-card compact" : "calc-card"}>
      <div className="calc-title">
        <Calculator size={22} />
        <div>
          <h2>Instant Eligibility</h2>
          <p>Estimate using V2F's briefed approximation.</p>
        </div>
      </div>
      <div className="input-grid">
        <label>
          Company name
          <input value={company} placeholder="Your employer or business" onChange={(e) => setCompany(e.target.value)} />
        </label>
        <label>
          Location
          <input value={location} placeholder="City or state" onChange={(e) => setLocation(e.target.value)} />
        </label>
        <label>
          Mobile number
          <input value={mobile} type="tel" inputMode="tel" placeholder="10 digit mobile" onChange={(e) => setMobile(e.target.value)} />
        </label>
        <label>
          Monthly in-hand salary
          <input value={salary || ''} type="number" min="0" onChange={handleSalaryChange} placeholder="Enter monthly salary" />
        </label>
        <label>
          Required loan amount
          <input value={amount || ''} type="number" min="0" onChange={handleAmountChange} placeholder="Enter required amount" />
        </label>
      </div>
      <div className="result-grid">
        <div>
          <span>Formula result</span>
          <strong>{result.eligibleLakhs.toFixed(2)} L</strong>
        </div>
        <div>
          <span>Estimated eligible loan</span>
          <strong>Rs. {Math.round(result.eligibleLoan).toLocaleString("en-IN")}</strong>
        </div>
        <div>
          <span>Requirement fit</span>
          <strong>{result.fitScore}%</strong>
        </div>
      </div>
      <p className="disclaimer">
        <CheckCircle2 size={16} />
        Formula used: monthly salary x 70% / 2000. Final eligibility depends on lender policy, credit score, employer profile, age and banking history.
      </p>
    </div>
  );
}
