"use client";

import { Send } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CompanyAutocomplete from "./CompanyAutocomplete";
import ToolIcon from "./ToolIcon";
import { contact } from "../data/site";
import { APPLICANT_TYPES, CALLBACK_TIMES, CONSENT_TEXT, LOAN_TYPES } from "../lib/leads";

export default function LeadForm({ title = "Start your application", showTiming = false }) {
  const pathname = usePathname();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [fieldErrors, setFieldErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    const body = new FormData(event.currentTarget);
    setStatus("sending");
    setFieldErrors({});
    try {
      const res = await fetch("/api/leads", { method: "POST", body });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.status === 422 && data.fields) {
        setFieldErrors(data.fields);
        setStatus("idle");
        return;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-card success" role="status">
        <h2>Details sent</h2>
        <p>
          Thank you. A V2F loan expert will call you{showTiming ? " in the time slot you chose" : ""} to
          go through your loan options.
        </p>
      </div>
    );
  }

  const errorFor = (field) =>
    fieldErrors[field] && <small className="field-error">{fieldErrors[field]}</small>;

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-title">
        <span className="tool-icon form"><ToolIcon name="phone" size={44} /></span>
        <h2>{title}</h2>
      </div>
      <div className="input-grid">
        <label>Loan type
          <select name="loanType" required defaultValue="" aria-invalid={!!fieldErrors.loanType}>
            <option value="">Choose a loan</option>
            {LOAN_TYPES.map((type) => <option key={type}>{type}</option>)}
          </select>
          {errorFor("loanType")}
        </label>
        <label>You are
          <select name="applicantType" required defaultValue="" aria-invalid={!!fieldErrors.applicantType}>
            <option value="">Choose one</option>
            {APPLICANT_TYPES.map((type) => <option key={type}>{type}</option>)}
          </select>
          {errorFor("applicantType")}
        </label>
        <label>Name
          <input name="name" required autoComplete="name" placeholder="Your name" aria-invalid={!!fieldErrors.name} />
          {errorFor("name")}
        </label>
        <label>Mobile
          <input
            name="mobile"
            required
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            pattern="[6-9][0-9]{9}"
            title="Enter your 10-digit mobile number"
            placeholder="10 digit mobile"
            aria-invalid={!!fieldErrors.mobile}
          />
          {errorFor("mobile")}
        </label>
        <label>Company name
          <CompanyAutocomplete name="company" required placeholder="Employer or company" invalid={!!fieldErrors.company} />
          {errorFor("company")}
        </label>
        <label>Location
          <input name="location" required autoComplete="address-level2" placeholder="City or state" aria-invalid={!!fieldErrors.location} />
          {errorFor("location")}
        </label>
        <label>Monthly salary
          <input name="salary" required type="number" min="0" placeholder="In-hand salary" aria-invalid={!!fieldErrors.salary} />
          {errorFor("salary")}
        </label>
        <label>Existing EMIs
          <input name="existingEmis" type="number" min="0" placeholder="Monthly obligations" aria-invalid={!!fieldErrors.existingEmis} />
          {errorFor("existingEmis")}
        </label>
        <label>Required amount
          <input name="amount" required type="number" min="0" placeholder="Loan amount" aria-invalid={!!fieldErrors.amount} />
          {errorFor("amount")}
        </label>
        {showTiming && (
          <label>
            Preferred callback timing
            <select name="callbackTime" required aria-invalid={!!fieldErrors.callbackTime}>
              <option value="">Choose a time</option>
              {CALLBACK_TIMES.map((time) => <option key={time}>{time}</option>)}
            </select>
            {errorFor("callbackTime")}
          </label>
        )}
      </div>
      <input type="hidden" name="page" value={`${pathname} - ${title}`} />
      <div className="form-trap" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="consent">
        <input name="balanceTransfer" value="yes" type="checkbox" />
        I want to explore a balance transfer or debt consolidation for my existing loans or cards.
      </label>
      <label className="consent">
        <input name="consent" value="yes" required type="checkbox" />
        {CONSENT_TEXT}
      </label>
      {errorFor("consent")}
      {status === "failed" && (
        <p className="form-error" role="alert">
          We could not send your request just now. Please call us on{" "}
          <a href={`tel:${contact.phone}`}>{contact.phone}</a> instead.
        </p>
      )}
      <button className="primary-action full" type="submit" disabled={status === "sending"}>
        <Send size={18} />
        {status === "sending" ? "Sending..." : "Send my details"}
      </button>
    </form>
  );
}
