// Per-lender personal-loan estimate. Pure logic: the lender rules come in as `policy`
// (loaded server-side by lib/policy.js and never shipped to the browser).
//
// For each lender: check the hard rules (age, salary, CIBIL, employer listing, enquiries, bounces),
// then size the loan as the lowest of
//   FOIR amount     - (salary x FOIR band - obligations) turned into a principal at the lender's rate
//   multiplier      - (salary, or salary minus obligations) x the lender's multiplier
//   caps            - lender maximum, category cap, new-to-credit cap, low-CIBIL cap
import { principalFor, emiFor } from "./eligibility";

export const CATEGORIES = ["SA", "A", "B", "C", "D", "G", "U"];
export const CATEGORY_LABELS = { SA: "Super A", A: "Cat A", B: "Cat B", C: "Cat C", D: "Cat D", G: "Government", U: "Unlisted" };

// CIBIL choices: the lower bound of each band is what the rules are checked against.
export const CIBIL_BANDS = [
  { id: "ntc", label: "No credit history yet", min: null },
  { id: "lt650", label: "Below 650", min: 600 },
  { id: "650", label: "650 to 699", min: 650 },
  { id: "700", label: "700 to 724", min: 700 },
  { id: "725", label: "725 to 749", min: 725 },
  { id: "750", label: "750 to 774", min: 750 },
  { id: "775", label: "775 or more", min: 775 }
];

// Lenders name employer categories differently; this maps their labels onto one scale.
export function categoryFromLabel(label) {
  const raw = String(label ?? "").toUpperCase().replace(/\s+/g, " ").trim();
  if (!raw || raw === "UNLISTED") return null;
  if (/DELIST|NOT QUALIFIED|NEGATIVE|BLACKLIST/.test(raw)) return "X";
  if (/SUPER|ELITE|DIAMOND|PLATINUM|GROUP EMPLOYER/.test(raw)) return "SA";
  const core = raw.replace(/^(CATEGORY|CATG|CAT|UPC)[\s-]*/, "");
  if (/^(SA|A\+|A1)$/.test(core)) return "SA";
  if (/^A$/.test(core)) return "A";
  if (/^(B\+?|GOLD|B1)$/.test(core)) return "B";
  if (/^(C|SILVER)$/.test(core)) return "C";
  if (/^(D|E|OPEN MARKET)$/.test(core)) return "D";
  return "C";
}

const ORDER = ["SA", "A", "G", "B", "C", "D", "U"];

// The category most lenders give an employer, used for lenders the employer data does not cover.
export function consensusCategory(categories) {
  const known = categories.filter((cat) => cat && cat !== "X");
  if (!known.length) return null;
  const sorted = [...known].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  return sorted[Math.floor(sorted.length / 2)];
}

const byCat = (table, cat) => (table ? table[cat] ?? table.default : undefined);

function bandValue(bands, salary) {
  for (const [upTo, value] of bands) if (upTo === null || salary <= upTo) return value;
  return bands[bands.length - 1][1];
}

function foirFor(lender, defaults, salary, cat, spouseSalaried) {
  let foir;
  if (lender.foirBands) foir = bandValue(lender.foirBands, salary);
  else {
    const [lo, hi] = lender.foir ?? defaults.foir;
    const step = (hi - lo) / 3;
    foir = salary <= 30000 ? lo : salary <= 50000 ? lo + step : salary <= 75000 ? lo + 2 * step : hi;
  }
  if (lender.foirCatCDMax && ["C", "D", "U"].includes(cat)) foir = Math.min(foir, lender.foirCatCDMax);
  if (spouseSalaried && lender.spouseKicker) foir += lender.spouseKicker;
  return Math.round(foir * 1000) / 1000;
}

function minSalaryFor(lender, tier, cat, age) {
  const rule = lender.minSalary ?? {};
  const found = [rule.byCategory?.[cat], rule.byTier?.[tier], rule.byTierCategory?.[tier]?.[cat]].filter((v) => v !== undefined);
  let value = found.length ? Math.max(...found) : rule.default ?? 0;
  if (rule.ageOver40 && age > 40) value = Math.max(value, rule.ageOver40);
  return value;
}

function tenureFor(lender, defaults, salary, cat, age, wanted) {
  const t = lender.tenure ?? {};
  let months = t.byCategory?.[cat] ?? t.default ?? defaults.tenure;
  if (t.highSalary && salary > t.highSalary[0]) months = Math.max(months, t.highSalary[1]);
  if (t.longIf && months > 60) {
    const ok = salary > t.longIf.minSalary && age >= t.longIf.minAge && (!wanted || wanted > t.longIf.minAmount);
    if (!ok) months = 60;
  }
  const [, maxAge] = lender.age ?? defaults.age;
  if (age) months = Math.min(months, Math.max(0, (maxAge - age) * 12));
  return months;
}

/**
 * profile: { salary, existingEmis, cardOutstanding, cardMinDue, goldOutstanding, age, tier ("T1".."T4"),
 *            cibil (band id), enquiries30, bounces3m, spouseSalaried, coApplicantIncome, government,
 *            wanted, jobMonths, pgAccommodation }
 * employerCategories: { [apiCode]: category } from the employer data, or {} if no employer chosen.
 */
export function matchLenders(policy, profile, employerCategories = {}) {
  const defaults = policy.defaults ?? {};
  const salary = Math.max(0, profile.salary || 0);
  const cibilBand = CIBIL_BANDS.find((band) => band.id === profile.cibil) ?? null;
  const ntc = cibilBand?.id === "ntc";
  const consensus = consensusCategory(Object.values(employerCategories));

  const results = policy.lenders.map((lender) => {
    const checks = [];
    const add = (label, ok, detail) => checks.push({ label, ok, detail });

    // Employer category for this lender
    let cat;
    let catSource;
    if (profile.government) {
      cat = "G";
      catSource = "government";
    } else if (lender.apiCode && employerCategories[lender.apiCode] !== undefined) {
      cat = employerCategories[lender.apiCode] ?? "U";
      catSource = "lender list";
    } else if (consensus) {
      cat = consensus;
      catSource = "other lenders";
    } else {
      cat = "C";
      catSource = "assumed";
    }
    if (cat === "X") add("Employer", false, "Employer delisted or not qualified with this lender");
    else if (lender.listedOnly && cat === "U") add("Employer", false, "Lender funds listed companies only");
    else add("Employer", catSource === "lender list" || catSource === "government" ? true : null, `${CATEGORY_LABELS[cat] ?? cat} (${catSource})`);

    // Income
    const coIncome = lender.coApplicant ? Math.max(0, profile.coApplicantIncome || 0) : 0;
    const income = salary + coIncome;
    const needed = minSalaryFor(lender, profile.tier, cat, profile.age);
    add("Minimum salary", salary >= needed, `Needs ₹${needed.toLocaleString("en-IN")} net; you have ₹${salary.toLocaleString("en-IN")}`);

    // Age
    const [minAge, maxAge] = lender.age ?? defaults.age;
    if (profile.age) add("Age", profile.age >= minAge && profile.age < maxAge, `${minAge} to ${maxAge} at maturity`);

    // Credit score and history
    if (ntc) {
      const ntcCap = byCat(lender.ntcCap, cat);
      if (lender.ntcAllowed || ntcCap) add("New to credit", true, ntcCap ? `Allowed up to ₹${(ntcCap / 100000).toFixed(1)} lakh` : "Allowed");
      else add("New to credit", null, "Not stated; confirm with the lender");
    } else if (cibilBand && lender.cibilMin) {
      add("CIBIL", cibilBand.min >= lender.cibilMin, `Needs ${lender.cibilMin}+`);
    } else if (cibilBand) {
      add("CIBIL", cibilBand.min >= 700 ? true : null, "Lender minimum not stated; 700+ assumed safe");
    }
    if (lender.maxEnquiries30 !== undefined && profile.enquiries30 !== undefined && profile.enquiries30 !== null) {
      add("Enquiries (30 days)", profile.enquiries30 <= lender.maxEnquiries30, `At most ${lender.maxEnquiries30}`);
    }
    if (lender.maxBounces3m !== undefined && profile.bounces3m) {
      add("Bounces (3 months)", profile.bounces3m <= lender.maxBounces3m, `At most ${lender.maxBounces3m}`);
    }
    if (lender.minJobMonths && profile.jobMonths !== undefined && profile.jobMonths !== null) {
      add("Job stability", profile.jobMonths >= lender.minJobMonths, `${lender.minJobMonths}+ months`);
    }
    if (lender.noPgAccommodation && profile.pgAccommodation) add("Accommodation", false, "No PG or hostel residents");

    // Obligations, lender's way
    const cardPct = lender.cardPct ?? defaults.cardPct;
    const card = Math.max(profile.cardMinDue || 0, (profile.cardOutstanding || 0) * cardPct);
    const goldBase = lender.goldThreshold && (profile.goldOutstanding || 0) <= lender.goldThreshold ? 0 : profile.goldOutstanding || 0;
    const gold = (goldBase / 100000) * (lender.goldPerLakh ?? defaults.goldPerLakh);
    const obligations = (profile.existingEmis || 0) + card + gold;

    // Sizing
    const foir = foirFor(lender, defaults, income, cat, profile.spouseSalaried);
    const rate = lender.rate ?? defaults.rate;
    const tenure = tenureFor(lender, defaults, income, cat, profile.age, profile.wanted);
    const emiRoom = income * foir - obligations;
    const byFoir = principalFor(emiRoom, rate, tenure);

    let byMultiplier = Infinity;
    if (lender.multiplier) {
      const m = lender.multiplier;
      const inList = !m.categories || m.categories.includes(cat);
      const factor = inList ? bandValue(m.bands, income) : m.other ?? bandValue(m.bands, income);
      byMultiplier = Math.max(0, (m.onNetOfObligations ? income - obligations : income) * factor);
    }

    // A higher "elite" tier (salary and category) replaces the normal category cap.
    const elite = (lender.eliteCaps ?? []).find((e) => income >= e.minSalary && e.categories.includes(cat));
    const categoryCap = elite ? elite.cap : byCat(lender.capByCategory, cat) ?? Infinity;
    const caps = [lender.maxAmount ?? Infinity, categoryCap, lender.capByTier?.[profile.tier] ?? Infinity];
    if (ntc) caps.push(byCat(lender.ntcCap, cat) ?? (lender.ntcAllowed ? Infinity : 0));
    if (lender.below700Cap && cibilBand && cibilBand.min !== null && cibilBand.min < 700) caps.push(lender.below700Cap);
    const cap = Math.min(...caps.filter((c) => c !== undefined));

    let amount = Math.max(0, Math.min(byFoir, byMultiplier, cap));
    amount = Math.floor(amount / 10000) * 10000;
    const limitedBy = amount <= 0 ? "room" : byFoir <= Math.min(byMultiplier, cap) ? "FOIR" : byMultiplier <= cap ? "multiplier" : "cap";

    if (emiRoom <= 0) add("EMI room", false, "Existing EMIs use up this lender's limit");
    if (lender.minAmount && amount > 0 && amount < lender.minAmount) add("Minimum loan", false, `Lender starts at ₹${(lender.minAmount / 100000).toFixed(2)} lakh`);

    const failed = checks.some((c) => c.ok === false) || amount <= 0;
    const unsure = checks.some((c) => c.ok === null) || (lender.assumed ?? []).length > 0;
    const status = failed ? "unlikely" : unsure ? "possible" : "likely";

    return {
      id: lender.id,
      name: lender.name,
      type: lender.type,
      status,
      category: cat,
      categorySource: catSource,
      amount: failed ? 0 : amount,
      tenure,
      rate,
      emi: failed ? 0 : emiFor(amount, rate, tenure),
      foir,
      obligations,
      limitedBy,
      checks,
      assumed: lender.assumed ?? [],
      bt: lender.bt ?? null,
      foreclosure: lender.foreclosure ?? null,
      notes: lender.notes ?? [],
      documents: lender.documents ?? []
    };
  });

  const rank = { likely: 0, possible: 1, unlikely: 2 };
  results.sort((a, b) => rank[a.status] - rank[b.status] || b.amount - a.amount);
  return results;
}

// What the public page may see: lender, rough amount and tenure, and a plain reason. No thresholds.
export function publicView(results) {
  const reasonFor = (check) =>
    ({
      "Minimum salary": "Salary is below this lender's minimum",
      CIBIL: "Credit score is below this lender's minimum",
      Employer: "Employer is not on this lender's list",
      Age: "Age is outside this lender's range",
      "Enquiries (30 days)": "Too many recent loan enquiries",
      "Bounces (3 months)": "Recent EMI or cheque bounces",
      "Job stability": "Not long enough in the current job",
      Accommodation: "This lender does not fund PG or hostel residents",
      "EMI room": "Existing EMIs leave no room",
      "Minimum loan": "Amount is below this lender's minimum"
    })[check.label] ?? "Does not meet this lender's rules";

  return results.map((r) => ({
    id: r.id,
    name: r.name,
    type: r.type,
    status: r.status,
    amount: r.status === "unlikely" ? 0 : Math.floor(r.amount / 50000) * 50000,
    tenure: r.tenure,
    reasons: r.checks.filter((c) => c.ok === false).map(reasonFor).slice(0, 2)
  }));
}
