"use client";

import { Send } from "lucide-react";
import { useState } from "react";

export default function LeadForm({ title = "Start your application", showTiming = false }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="form-card success">
        <h2>Request captured</h2>
        <p>A V2F loan expert can use this flow to call, verify consent and continue lender matching.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
      <div className="form-title">
        <span className="tool-icon form"><Send size={20} /></span>
        <h2>{title}</h2>
      </div>
      <div className="input-grid">
        <label>Name<input required placeholder="Your name" /></label>
        <label>Mobile<input required placeholder="10 digit mobile" inputMode="tel" /></label>
        <label>Company name<input required placeholder="Employer or company" /></label>
        <label>Location<input required placeholder="City or state" /></label>
        <label>Monthly salary<input required type="number" placeholder="In-hand salary" /></label>
        <label>Existing EMIs<input type="number" placeholder="Monthly obligations" /></label>
        <label>Required amount<input required type="number" placeholder="Loan amount" /></label>
        {showTiming && (
          <label>
            Preferred callback timing
            <select required>
              <option value="">Choose a time</option>
              <option>9:00 AM - 11:00 AM</option>
              <option>11:00 AM - 1:00 PM</option>
              <option>2:00 PM - 4:00 PM</option>
              <option>4:00 PM - 6:00 PM</option>
            </select>
          </label>
        )}
      </div>
      <label className="consent">
        <input required type="checkbox" />
        I consent to be contacted by V2F for loan comparison and application assistance.
      </label>
      <button className="primary-action full" type="submit">
        <Send size={18} />
        Submit Request
      </button>
    </form>
  );
}
