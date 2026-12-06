// Eligibility screening maths, following the eligibility handbook (6 December 2026):
//   FOIR = (existing obligations + new EMI) / recognised income
//   fresh EMI capacity = income x FOIR cap - existing obligations
//   principal = EMI x [1 - (1 + r)^-n] / r
// Everything here is an indicative screen, never a lender's decision.

// Screening scenarios. "standard" is the 70% rule from the V2F website brief; "agency" is the
// handbook's Category A rule, used only when the employer is Category A and net salary is above
// CAT_A_MIN_SALARY. Neither is any lender's published FOIR.
export const SCENARIOS = {
  conservative: { label: "Conservative", foir: 0.5 },
  standard: { label: "V2F standard", foir: 0.7 },
  agency: { label: "Category A scenario", foir: 0.75 }
};
export const CAT_A_MIN_SALARY = 80000;

// When only the card outstanding is known, assume this share of it is paid each month
// (the handbook asks for a labelled conservative assumption, never the whole limit).
export const CARD_OUTSTANDING_SHARE = 0.05;

export const PRODUCTS = {
  personal: { label: "Personal loan", tenures: [60, 72, 84], rate: 16 },
  home: { label: "Home loan", tenures: [180, 240, 300], rate: 9, secured: "home" },
  lap: { label: "Loan against property", tenures: [120, 180], rate: 11, secured: "lap" }
};

// LAP has no single published ratio; this is a cautious screening share of property value.
export const LAP_LTV = 0.6;

export function emiFor(principal, annualRate, months) {
  if (!principal || !months) return 0;
  const r = annualRate / 12 / 100;
  if (!r) return principal / months;
  const growth = (1 + r) ** months;
  return (principal * r * growth) / (growth - 1);
}

export function principalFor(emi, annualRate, months) {
  if (emi <= 0 || !months) return 0;
  const r = annualRate / 12 / 100;
  if (!r) return emi * months;
  return (emi * (1 - (1 + r) ** -months)) / r;
}

// Home loans: up to 90% of value for loans up to ₹30 lakh, 80% up to ₹75 lakh, 75% above.
export function homeLtvCap(value) {
  if (!value) return 0;
  const options = [Math.min(value * 0.9, 3000000)];
  if (value * 0.8 > 3000000) options.push(Math.min(value * 0.8, 7500000));
  if (value * 0.75 > 7500000) options.push(value * 0.75);
  return Math.max(...options);
}

export function propertyCap(product, propertyValue) {
  if (product === "home") return homeLtvCap(propertyValue);
  if (product === "lap") return propertyValue * LAP_LTV;
  return Infinity;
}

/**
 * @param {object} input
 *   product: "personal" | "home" | "lap"
 *   netSalary, existingEmis, cardOutstanding, cardMinDue, rate, propertyValue, wanted: numbers
 *   employerCategoryA: true | false | null (null = not checked)
 */
export function assess(input) {
  const product = PRODUCTS[input.product] ?? PRODUCTS.personal;
  const salary = Math.max(0, input.netSalary || 0);
  const loans = Math.max(0, input.existingEmis || 0);
  const outstanding = Math.max(0, input.cardOutstanding || 0);
  const minDue = Math.max(0, input.cardMinDue || 0);
  const rate = input.rate > 0 ? input.rate : product.rate;

  const actualObligations = loans + minDue;
  const cautiousObligations = loans + Math.max(minDue, outstanding * CARD_OUTSTANDING_SHARE);
  const categoryA = input.employerCategoryA === true && salary > CAT_A_MIN_SALARY;
  const cap = product.secured ? propertyCap(input.product, input.propertyValue || 0) : Infinity;

  const build = (id, obligations) => {
    const { label, foir } = SCENARIOS[id];
    const budget = salary * foir;
    const capacity = budget - obligations;
    const amounts = product.tenures.map((months) => {
      const byIncome = principalFor(capacity, rate, months);
      const amount = Math.max(0, Math.min(byIncome, cap));
      return { months, amount, limitedByProperty: byIncome > cap };
    });
    return { id, label, foir, obligations, budget, capacity, amounts };
  };

  const scenarios = [build("conservative", cautiousObligations), build("standard", actualObligations)];
  if (categoryA) scenarios.push(build("agency", actualObligations));

  const best = Math.max(...scenarios.flatMap((s) => s.amounts.map((a) => a.amount)));
  const notes = [];
  if (salary > 0 && salary < 25000) notes.push("Many lenders ask for at least ₹25,000 net salary a month for a personal loan.");
  if (outstanding > 0 && !minDue) notes.push(`Card dues: the conservative case assumes ${CARD_OUTSTANDING_SHARE * 100}% of your outstanding each month. Add your minimum due for a closer figure.`);
  if (scenarios.every((s) => s.capacity <= 0)) notes.push("Your current EMIs already use the whole budget. A balance transfer or debt consolidation may help: ask an expert.");
  if (input.employerCategoryA === true && !categoryA) notes.push(`Your employer is Category A with some lenders; the 75% case applies above ₹${CAT_A_MIN_SALARY.toLocaleString("en-IN")} net salary.`);
  if (product.secured && !input.propertyValue) notes.push("Add the property value: the loan is limited by it as well as by your income.");

  return {
    product: input.product,
    rate,
    categoryA,
    scenarios,
    best,
    fit: input.wanted > 0 ? Math.min(100, Math.round((best / input.wanted) * 100)) : null,
    notes
  };
}

export const inLakh = (amount) => {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} crore`;
  return `₹${(amount / 100000).toFixed(2)} lakh`;
};
export const rupees = (amount) => `₹${Math.round(amount).toLocaleString("en-IN")}`;
