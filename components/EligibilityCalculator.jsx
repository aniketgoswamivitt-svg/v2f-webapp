"use client";

import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import ToolIcon from "./ToolIcon";

// From the V2F brief: up to 70% of in-hand salary can go to EMIs, and every Rs. 1,800 of
// monthly EMI supports about Rs. 1 lakh of loan (roughly 6-7 years at 11%).
const SALARY_SHARE = 0.7;
const EMI_PER_LAKH = 1800;

export default function EligibilityCalculator({ compact = false }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [mobile, setMobile] = useState("");
  const [salary, setSalary] = useState(75000);
  const [existingEmis, setExistingEmis] = useState(12000);
  const [amount, setAmount] = useState(800000);

  const handleSalaryChange = (e) => {
    const val = e.target.value;
    setSalary(val === '' ? 0 : Number(val));
  };

  const handleAmountChange = (e) => {
    const val = e.target.value;
    setAmount(val === '' ? 0 : Number(val));
  };

  const handleExistingEmisChange = (e) => {
    const val = e.target.value;
    setExistingEmis(val === '' ? 0 : Number(val));
  };

  const result = useMemo(() => {
    const availableEmiCapacity = Math.max(0, salary * SALARY_SHARE - existingEmis);
    const eligibleLoan = (availableEmiCapacity / EMI_PER_LAKH) * 100000;
    const eligibleLakhs = eligibleLoan / 100000;
    const fitScore = amount ? Math.min(100, Math.round((eligibleLoan / amount) * 100)) : 0;
    return { availableEmiCapacity, eligibleLakhs, eligibleLoan, fitScore };
  }, [salary, existingEmis, amount]);

  return (
    <div className={compact ? "calc-card compact" : "calc-card"}>
      <div className="calc-title">
        <span className="tool-icon eligibility"><ToolIcon name="eligibility" size={44} /></span>
        <div>
          <h2>Instant Eligibility</h2>
          <p>Estimate using income, active EMI obligations and requested amount.</p>
        </div>
      </div>
      <div className="input-grid">
        <label>
          Name
          <input value={name} placeholder="Your full name" onChange={(e) => setName(e.target.value)} />
        </label>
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
          Existing monthly EMIs
          <input value={existingEmis || ''} type="number" min="0" onChange={handleExistingEmisChange} placeholder="Current EMI obligations" />
        </label>
        <label>
          Required loan amount
          <input value={amount || ''} type="number" min="0" onChange={handleAmountChange} placeholder="Enter required amount" />
        </label>
      </div>
      <div className="result-grid">
        <div>
          <span>Available EMI capacity</span>
          <strong>Rs. {Math.round(result.availableEmiCapacity).toLocaleString("en-IN")}</strong>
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
        Formula used: available EMI capacity = 70% of in-hand salary minus existing EMIs; estimated loan = Rs. 1 lakh for every Rs. 1,800 of available EMI capacity. Final eligibility depends on lender policy, credit score, employer profile, age and banking history.
      </p>
    </div>
  );
}
