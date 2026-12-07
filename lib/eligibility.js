// Eligibility screening maths. Method from the eligibility handbook (6 December 2026):
//   FOIR = (existing obligations + new EMI) / recognised income
//   fresh EMI capacity = income x FOIR cap - existing obligations
//   principal = EMI x [1 - (1 + r)^-n] / r
// Sizing follows how lenders' personal-loan policies work in practice: the EMI share rises with
// salary, obligations count card dues and gold loans, and the amount is the lowest of the FOIR
// amount, a salary multiplier and a cap. The figures below are typical, rounded values, not any
// single lender's policy. Everything here is an indicative screen, never a lender's decision.

// Typical EMI share (FOIR) by net monthly salary.
export const FOIR_BANDS = [
  [30000, 0.5],
  [50000, 0.6],
  [75000, 0.65],
  [null, 0.7]
];
// Handbook Category A rule: 75% when the employer is Category A and salary is above this.
export const CAT_A_FOIR = 0.75;
export const CAT_A_MIN_SALARY = 80000;

// Typical personal-loan multiplier on net salary, and the largest unsecured amount we show.
export const MULTIPLIER_BANDS = [
  [75000, 21],
  [125000, 25],
  [null, 30]
];
export const PERSONAL_MAX = 5000000;

// How lenders count other repayments.
export const CARD_OUTSTANDING_SHARE = 0.05; // of card outstanding, each month
export const GOLD_PER_LAKH = 1000; // per lakh of gold loan, each month

export const PRODUCTS = {
  personal: { label: "Personal loan", tenures: [48, 60, 72, 84], rate: 16 },
  home: { label: "Home loan", tenures: [180, 240, 300], rate: 9, secured: "home" },
  lap: { label: "Loan against property", tenures: [120, 180], rate: 11, secured: "lap" }
};

// LAP has no single published ratio; this is a cautious screening share of property value.
export const LAP_LTV = 0.6;

export const CREDIT_BANDS = [
  { id: "", label: "Not sure" },
  { id: "ntc", label: "No credit history yet" },
  { id: "lt650", label: "Below 650" },
  { id: "650", label: "650 to 699" },
  { id: "700", label: "700 to 749" },
  { id: "750", label: "750 or more" }
];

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

const band = (bands, value) => (bands.find(([upTo]) => upTo === null || value <= upTo) ?? bands[bands.length - 1])[1];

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

export function obligationsOf({ existingEmis = 0, cardOutstanding = 0, cardMinDue = 0, goldOutstanding = 0 }) {
  const card = Math.max(cardMinDue, cardOutstanding * CARD_OUTSTANDING_SHARE);
  const gold = (goldOutstanding / 100000) * GOLD_PER_LAKH;
  return { loans: existingEmis, card, gold, total: existingEmis + card + gold };
}

/**
 * @param {object} input
 *   product: "personal" | "home" | "lap"
 *   netSalary, existingEmis, cardOutstanding, cardMinDue, goldOutstanding, rate, propertyValue, wanted
 *   employerCategoryA: true | false | null (null = not checked)
 *   credit: a CREDIT_BANDS id; enquiries30: number of loan enquiries in the last 30 days
 *   spouseSalaried: boolean
 */
export function assess(input) {
  const product = PRODUCTS[input.product] ?? PRODUCTS.personal;
  const salary = Math.max(0, input.netSalary || 0);
  const rate = input.rate > 0 ? input.rate : product.rate;
  const obligations = obligationsOf({
    existingEmis: Math.max(0, input.existingEmis || 0),
    cardOutstanding: Math.max(0, input.cardOutstanding || 0),
    cardMinDue: Math.max(0, input.cardMinDue || 0),
    goldOutstanding: Math.max(0, input.goldOutstanding || 0)
  });
  const categoryA = input.employerCategoryA === true && salary > CAT_A_MIN_SALARY;
  const personal = !product.secured;
  const propertyLimit = product.secured ? propertyCap(input.product, input.propertyValue || 0) : Infinity;
  const multiplierLimit = personal ? salary * band(MULTIPLIER_BANDS, salary) : Infinity;
  const cap = Math.min(propertyLimit, personal ? PERSONAL_MAX : Infinity);

  const build = (id, label, foir, maxTenure) => {
    const budget = salary * foir;
    const capacity = budget - obligations.total;
    const amounts = product.tenures.map((months) => {
      if (months > maxTenure) return { months, amount: null };
      const byIncome = principalFor(capacity, rate, months);
      const amount = Math.max(0, Math.min(byIncome, multiplierLimit, cap));
      const limitedBy = byIncome <= Math.min(multiplierLimit, cap) ? null : multiplierLimit <= cap ? "multiplier" : product.secured ? "property" : "cap";
      return { months, amount, limitedBy };
    });
    return { id, label, foir, budget, capacity, amounts };
  };

  // Personal loans: 72 months is common above ₹30K salary; 84 mostly for top-category employers.
  const typicalMax = personal ? (salary > 30000 ? 72 : 60) : Infinity;
  const scenarios = [build("typical", "Typical lender", band(FOIR_BANDS, salary), typicalMax)];
  if (categoryA) scenarios.push(build("agency", "Category A employer", CAT_A_FOIR, personal ? 84 : Infinity));

  const best = Math.max(0, ...scenarios.flatMap((s) => s.amounts.map((a) => a.amount ?? 0)));
  const notes = [];
  if (salary > 0 && salary < 20000) notes.push("Most lenders need at least ₹20,000 to ₹25,000 net salary a month.");
  if (scenarios.every((s) => s.capacity <= 0)) notes.push("Your current repayments already use the whole budget. A balance transfer or debt consolidation may help: ask an expert.");
  if (scenarios.some((s) => s.amounts.some((a) => a.limitedBy === "multiplier"))) notes.push("Capped by a typical salary multiple: lenders lend the lower of the EMI-based amount and a multiple of your salary.");
  if (input.employerCategoryA === true && !categoryA) notes.push(`Your employer is Category A with some lenders; the 75% case applies above ₹${CAT_A_MIN_SALARY.toLocaleString("en-IN")} net salary.`);
  if (product.secured && !input.propertyValue) notes.push("Add the property value: the loan is limited by it as well as by your income.");
  if (input.spouseSalaried) notes.push("Some lenders allow 5% more of your salary for EMIs when your spouse is salaried. Lender match shows which.");
  if (input.credit === "ntc") notes.push("No credit history: several lenders still lend to first-time borrowers, usually up to ₹4 to 10 lakh.");
  if (input.credit === "lt650") notes.push("Very few lenders accept a score below 650. Building it up first gives you far more options.");
  if (input.credit === "650") notes.push("Only a few lenders accept scores under 700, often with lower amounts.");
  if (input.credit === "700") notes.push("Most lenders accept this score; a few want 750 or more.");
  if (input.enquiries30 > 4) notes.push("More than 4 loan enquiries in 30 days puts off many lenders. Wait a few weeks and apply through one channel.");

  return {
    product: input.product,
    rate,
    categoryA,
    obligations,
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
