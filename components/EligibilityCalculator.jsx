"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, CheckCircle2, Info } from "lucide-react";
import CompanyAutocomplete from "./CompanyAutocomplete";
import ToolIcon from "./ToolIcon";
import { CAT_A_MIN_SALARY, CREDIT_BANDS, LAP_LTV, PRODUCTS, assess, inLakh, rupees } from "../lib/eligibility";

const number = (value) => (value === "" ? 0 : Number(value));

// Eligibility screen: EMI share (FOIR) by salary band, other repayments counted the way lenders
// count them, and the amount at each tenure capped by a salary multiple (see lib/eligibility.js).
export default function EligibilityCalculator({ compact = false }) {
  const [product, setProduct] = useState("personal");
  const [values, setValues] = useState({
    netSalary: "75000",
    existingEmis: "12000",
    cardOutstanding: "",
    cardMinDue: "",
    goldOutstanding: "",
    credit: "",
    enquiries30: "",
    spouseSalaried: false,
    rate: String(PRODUCTS.personal.rate),
    wanted: "800000",
    propertyValue: ""
  });
  const [employer, setEmployer] = useState({ status: "idle" });

  const set = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }));

  const chooseProduct = (key) => {
    setProduct(key);
    setValues((current) => ({ ...current, rate: String(PRODUCTS[key].rate) }));
  };

  const checkEmployer = async (company) => {
    setEmployer({ status: "loading", name: company.name });
    try {
      const res = await fetch(`/api/companies/${company.id}/lenders?name=${encodeURIComponent(company.name)}`);
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      const top = body.lenders.filter((lender) => lender.tier === "top").map((lender) => lender.name);
      setEmployer({ status: "done", name: body.company.name, top });
    } catch {
      setEmployer({ status: "error", name: company.name });
    }
  };

  const result = useMemo(
    () =>
      assess({
        product,
        netSalary: number(values.netSalary),
        existingEmis: number(values.existingEmis),
        cardOutstanding: number(values.cardOutstanding),
        cardMinDue: number(values.cardMinDue),
        goldOutstanding: number(values.goldOutstanding),
        credit: values.credit,
        enquiries30: number(values.enquiries30),
        spouseSalaried: values.spouseSalaried,
        rate: number(values.rate),
        wanted: number(values.wanted),
        propertyValue: number(values.propertyValue),
        employerCategoryA: employer.status === "done" ? employer.top.length > 0 : null
      }),
    [product, values, employer]
  );

  const config = PRODUCTS[product];
  const years = (months) => `${months / 12} yrs`;

  return (
    <div className={compact ? "calc-card compact eligibility-tool" : "calc-card eligibility-tool"}>
      <div className="calc-title">
        <span className="tool-icon eligibility"><ToolIcon name="eligibility" size={44} /></span>
        <div>
          <h2>Eligibility check</h2>
          <p>See roughly how much lenders may offer, from your salary and what you already repay.</p>
        </div>
      </div>

      <div className="segmented" role="radiogroup" aria-label="Loan type">
        {Object.entries(PRODUCTS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={product === key}
            className={product === key ? "active" : ""}
            onClick={() => chooseProduct(key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="input-grid">
        <label>
          Net monthly salary
          <input type="number" min="0" inputMode="numeric" value={values.netSalary} onChange={set("netSalary")} placeholder="In-hand salary" />
        </label>
        <label>
          Existing loan EMIs
          <input type="number" min="0" inputMode="numeric" value={values.existingEmis} onChange={set("existingEmis")} placeholder="Total per month" />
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
          Credit score
          <select value={values.credit} onChange={set("credit")}>
            {CREDIT_BANDS.map((band) => <option key={band.id} value={band.id}>{band.label}</option>)}
          </select>
        </label>
        <label>
          Loan enquiries, last 30 days
          <input type="number" min="0" inputMode="numeric" value={values.enquiries30} onChange={set("enquiries30")} placeholder="Applications made" />
        </label>
        <label>
          Assumed rate (% a year)
          <input type="number" min="0" step="0.1" inputMode="decimal" value={values.rate} onChange={set("rate")} />
        </label>
        <label>
          Amount you need
          <input type="number" min="0" inputMode="numeric" value={values.wanted} onChange={set("wanted")} placeholder="Loan amount" />
        </label>
        {config.secured && (
          <label>
            Property value
            <input type="number" min="0" inputMode="numeric" value={values.propertyValue} onChange={set("propertyValue")} placeholder="Lender's valuation, roughly" />
          </label>
        )}
      </div>

      <label className="consent spouse-toggle">
        <input
          type="checkbox"
          checked={values.spouseSalaried}
          onChange={(event) => setValues((current) => ({ ...current, spouseSalaried: event.target.checked }))}
        />
        My spouse is salaried
      </label>

      <label className="employer-label">
        Your employer (optional)
        <CompanyAutocomplete
          name="employer"
          placeholder="Search your company to check its category"
          onSelect={checkEmployer}
          onTextChange={(value) => !value.trim() && setEmployer({ status: "idle" })}
        />
      </label>
      {employer.status === "loading" && <p className="employer-status">Checking {employer.name}…</p>}
      {employer.status === "error" && <p className="employer-status">Could not check the category right now; results use the standard cases.</p>}
      {employer.status === "done" && (
        <p className={`employer-status ${employer.top.length ? "is-top" : ""}`}>
          {employer.top.length ? (
            <>
              <BadgeCheck size={16} aria-hidden="true" /> Category A with {employer.top.slice(0, 3).join(", ")}
              {employer.top.length > 3 ? ` and ${employer.top.length - 3} more` : ""}.
              {result.categoryA ? " The 75% case is included." : ` The 75% case needs a net salary above ₹${CAT_A_MIN_SALARY.toLocaleString("en-IN")}.`}
            </>
          ) : (
            <>Not in the top category with our lenders yet; the standard cases apply.</>
          )}
        </p>
      )}

      <div className="elig-result" aria-live="polite">
        <div className="elig-headline">
          <span>Indicative amount</span>
          <strong>{result.best > 0 ? `Up to ${inLakh(result.best)}` : "Not enough room yet"}</strong>
          {result.fit !== null && result.best > 0 && (
            <div className="fit-bar" aria-label={`Covers ${result.fit}% of the amount you need`}>
              <i style={{ width: `${result.fit}%` }} />
              <small>{result.fit}% of the amount you need</small>
            </div>
          )}
        </div>

        <div className="scenario-table" role="table" aria-label="Amount by scenario and tenure" style={{ "--cols": config.tenures.length }}>
          <div className="scenario-row head" role="row">
            <span role="columnheader">Case</span>
            {config.tenures.map((months) => <span role="columnheader" key={months}>{years(months)}</span>)}
          </div>
          {result.scenarios.map((scenario) => (
            <div className={`scenario-row ${scenario.id}`} role="row" key={scenario.id}>
              <span role="rowheader">
                <b>{scenario.label}</b>
                <small>EMI share {Math.round(scenario.foir * 100)}%, room {rupees(Math.max(0, scenario.capacity))}/month</small>
              </span>
              {scenario.amounts.map((cell) => (
                <span role="cell" key={cell.months} className={cell.limitedBy ? "capped" : ""} title={cell.limitedBy ? `Limited by ${cell.limitedBy}` : undefined}>
                  {cell.amount === null ? <small>n/a</small> : cell.amount > 0 ? inLakh(cell.amount) : "–"}
                </span>
              ))}
            </div>
          ))}
        </div>

        {result.notes.length > 0 && (
          <ul className="elig-notes">
            {result.notes.map((note) => <li key={note}><Info size={15} aria-hidden="true" /> {note}</li>)}
          </ul>
        )}

        <div className="card-actions">
          <Link className="primary-action" href="/lender-match">See which lenders fit you <ArrowRight size={18} /></Link>
        </div>
        <p className="disclaimer">
          <CheckCircle2 size={16} />
          Indicative only, at an assumed {result.rate}% rate. EMI shares and salary multiples are typical values, not any one lender&apos;s policy; card dues count at 5% of the outstanding and gold loans at â‚¹1,000 per lakh.
          {config.secured ? ` The property limit uses ${product === "home" ? "90% / 80% / 75% of value by loan size" : `${LAP_LTV * 100}% of value`}.` : ""}
          {" "}Lenders decide after checking your credit report, documents, employer and{config.secured ? " property" : " KYC"}.
        </p>
      </div>
    </div>
  );
}
