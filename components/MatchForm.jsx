"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import CompanyAutocomplete from "./CompanyAutocomplete";
import { CIBIL_BANDS } from "../lib/lenderMatch";

const TIERS = [
  ["T1", "Metro (Delhi NCR, Mumbai, Bengaluru, Chennai, Hyderabad, Pune, Kolkata)"],
  ["T2", "Other large city"],
  ["T3", "Smaller city"],
  ["T4", "Town or rural area"]
];

const blank = {
  salary: "",
  existingEmis: "",
  cardOutstanding: "",
  cardMinDue: "",
  goldOutstanding: "",
  age: "",
  tier: "T1",
  cibil: "",
  enquiries30: "",
  wanted: "",
  government: false,
  spouseSalaried: false,
  coApplicantIncome: "",
  bounces3m: "",
  jobMonths: "",
  pgAccommodation: false
};

// The applicant profile used by Lender match (public) and the DSA desk (extended = staff fields).
export default function MatchForm({ extended = false, busy = false, submitLabel = "Find my lenders", onSubmit }) {
  const [values, setValues] = useState(blank);
  const [employer, setEmployer] = useState(null);
  const set = (field) => (event) =>
    setValues((current) => ({ ...current, [field]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ ...values, employer });
  };

  return (
    <form className="match-form" onSubmit={submit}>
      <div className="input-grid three">
        <label>
          Net monthly salary
          <input required type="number" min="1000" inputMode="numeric" value={values.salary} onChange={set("salary")} placeholder="In-hand salary" />
        </label>
        <label>
          Existing loan EMIs
          <input type="number" min="0" inputMode="numeric" value={values.existingEmis} onChange={set("existingEmis")} placeholder="Total per month" />
        </label>
        <label>
          Amount you need
          <input type="number" min="0" inputMode="numeric" value={values.wanted} onChange={set("wanted")} placeholder="Loan amount" />
        </label>
        <label>
          Credit card outstanding
          <input type="number" min="0" inputMode="numeric" value={values.cardOutstanding} onChange={set("cardOutstanding")} placeholder="All cards, if any" />
        </label>
        <label>
          Card minimum due
          <input type="number" min="0" inputMode="numeric" value={values.cardMinDue} onChange={set("cardMinDue")} placeholder="Per month, if any" />
        </label>
        <label>
          Gold loan outstanding
          <input type="number" min="0" inputMode="numeric" value={values.goldOutstanding} onChange={set("goldOutstanding")} placeholder="If any" />
        </label>
        <label>
          Your age
          <input type="number" min="18" max="75" inputMode="numeric" value={values.age} onChange={set("age")} placeholder="Years" />
        </label>
        <label>
          Credit score
          <select value={values.cibil} onChange={set("cibil")}>
            <option value="">Not sure</option>
            {CIBIL_BANDS.map((band) => <option key={band.id} value={band.id}>{band.label}</option>)}
          </select>
        </label>
        <label>
          Loan enquiries, last 30 days
          <input type="number" min="0" inputMode="numeric" value={values.enquiries30} onChange={set("enquiries30")} placeholder="Applications made" />
        </label>
        <label className="wide-field">
          Where you live
          <select value={values.tier} onChange={set("tier")}>
            {TIERS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        {extended && (
          <>
            <label>
              Co-applicant income
              <input type="number" min="0" inputMode="numeric" value={values.coApplicantIncome} onChange={set("coApplicantIncome")} placeholder="Spouse, parent or son" />
            </label>
            <label>
              Bounces, last 3 months
              <input type="number" min="0" inputMode="numeric" value={values.bounces3m} onChange={set("bounces3m")} placeholder="EMI or cheque" />
            </label>
            <label>
              Months in current job
              <input type="number" min="0" inputMode="numeric" value={values.jobMonths} onChange={set("jobMonths")} placeholder="Months" />
            </label>
          </>
        )}
      </div>

      <label className="employer-label">
        Your employer
        <CompanyAutocomplete
          name="matchEmployer"
          placeholder="Search your company (recommended)"
          onSelect={(company) => setEmployer({ id: company.id, name: company.name })}
          onTextChange={(text) => setEmployer((current) => (current && current.name === text ? current : null))}
        />
      </label>

      <div className="match-toggles">
        <label className="consent">
          <input type="checkbox" checked={values.government} onChange={set("government")} /> I work for the government
        </label>
        <label className="consent">
          <input type="checkbox" checked={values.spouseSalaried} onChange={set("spouseSalaried")} /> My spouse is salaried
        </label>
        {extended && (
          <label className="consent">
            <input type="checkbox" checked={values.pgAccommodation} onChange={set("pgAccommodation")} /> Lives in PG or hostel
          </label>
        )}
      </div>

      <button className="primary-action full" type="submit" disabled={busy}>
        <Search size={18} /> {busy ? "Checking lenders..." : submitLabel}
      </button>
    </form>
  );
}
