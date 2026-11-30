// Loan maths shared by the eligibility check and the EMI calculator.

export const ASSUMED_RATE = 11.5; // % a year, used only for the eligibility estimate
export const ASSUMED_MONTHS = 60;
export const SALARY_SHARE = 0.7; // share of in-hand salary a lender lets EMIs take (from the V2F brief)

export function emiFor(principal, annualRate, months) {
  if (!principal || !months) return 0;
  const r = annualRate / 12 / 100;
  if (!r) return principal / months;
  const growth = (1 + r) ** months;
  return (principal * r * growth) / (growth - 1);
}

// The loan a monthly EMI can repay at a given rate and tenure (the EMI formula solved for principal).
export function loanFor(emi, annualRate, months) {
  if (!emi || !months) return 0;
  const r = annualRate / 12 / 100;
  if (!r) return emi * months;
  const growth = (1 + r) ** months;
  return (emi * (growth - 1)) / (r * growth);
}

export function eligibility(salary, existingEmis, wanted) {
  const capacity = Math.max(0, salary * SALARY_SHARE - existingEmis);
  const loan = Math.floor(loanFor(capacity, ASSUMED_RATE, ASSUMED_MONTHS) / 1000) * 1000;
  const fit = wanted > 0 ? Math.min(100, Math.round((loan / wanted) * 100)) : 0;
  return { capacity, loan, fit };
}

export function schedule(principal, annualRate, months) {
  const emi = emiFor(principal, annualRate, months);
  const r = annualRate / 12 / 100;
  const rows = [];
  let balance = principal;
  for (let month = 1; month <= months; month += 1) {
    const interest = balance * r;
    const paid = Math.min(balance, emi - interest);
    balance = Math.max(0, balance - paid);
    rows.push({ month, interest, paid, balance });
  }
  return { emi, total: emi * months, interest: emi * months - principal, rows };
}

export const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// The schedule summed by year: what a borrower reads, and short enough to show whole.
export function yearly(rows) {
  const years = [];
  for (const row of rows) {
    const i = Math.ceil(row.month / 12) - 1;
    years[i] ??= { year: i + 1, paid: 0, interest: 0, balance: 0 };
    years[i].paid += row.paid;
    years[i].interest += row.interest;
    years[i].balance = row.balance;
  }
  return years;
}
