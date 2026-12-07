// Server-side: turns a lender-match request body into a profile, looks up the employer's
// category with each lender, and runs the match. Shared by the public and the staff routes.
import { fetchCompany } from "./employer";
import { CIBIL_BANDS, categoryFromLabel, matchLenders } from "./lenderMatch";
import { loadPolicy } from "./policy";

const ID = /^[0-9a-f-]{36}$/i;
const num = (value, max = 1e9) => {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : 0;
};
const optionalNum = (value, max) => (value === "" || value === null || value === undefined ? null : num(value, max));

export function parseProfile(body) {
  const profile = {
    salary: num(body.salary, 1e8),
    existingEmis: num(body.existingEmis, 1e8),
    cardOutstanding: num(body.cardOutstanding, 1e9),
    cardMinDue: num(body.cardMinDue, 1e8),
    goldOutstanding: num(body.goldOutstanding, 1e9),
    coApplicantIncome: num(body.coApplicantIncome, 1e8),
    age: optionalNum(body.age, 100),
    tier: ["T1", "T2", "T3", "T4"].includes(body.tier) ? body.tier : "T2",
    cibil: CIBIL_BANDS.some((band) => band.id === body.cibil) ? body.cibil : null,
    enquiries30: optionalNum(body.enquiries30, 100),
    bounces3m: num(body.bounces3m, 20),
    jobMonths: optionalNum(body.jobMonths, 600),
    spouseSalaried: body.spouseSalaried === true,
    government: body.government === true,
    pgAccommodation: body.pgAccommodation === true,
    wanted: num(body.wanted, 1e9)
  };
  const employer =
    body.employer && ID.test(body.employer.id ?? "") && String(body.employer.name ?? "").trim().length >= 2
      ? { id: body.employer.id, name: String(body.employer.name).trim().slice(0, 120) }
      : null;
  return { profile, employer };
}

// Returns { results, employer } or { error, status }.
export async function runMatch(body) {
  const policy = await loadPolicy();
  if (!policy) return { error: "Lender matching is not set up yet.", status: 503 };

  const { profile, employer } = parseProfile(body ?? {});
  if (profile.salary < 1000) return { error: "Enter your net monthly salary.", status: 422 };

  let categories = {};
  let employerName = null;
  if (employer) {
    try {
      const company = await fetchCompany(employer.id, employer.name);
      if (company) {
        employerName = company.companyName.replace(/\s+/g, " ").trim();
        for (const bank of company.banks ?? []) {
          if (bank.status === "APPROVED") categories[bank.bankCode] = categoryFromLabel(bank.category);
        }
      }
    } catch (error) {
      console.error("Employer lookup failed during match:", error.message);
      categories = {};
    }
  }

  return { results: matchLenders(policy, profile, categories), employer: employerName, profile };
}
