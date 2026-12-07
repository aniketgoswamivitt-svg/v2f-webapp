// Employer categories: each lender sorts employers into its own categories (CAT A, ELITE, GOLD...),
// which set the rate and amount a salaried borrower can get. Shared by the API routes and the UI.

// Server-side only: where company and lender-category data comes from (see .env.example).
export const COMPANY_API_URL = (process.env.COMPANY_DATA_API_URL || "https://api.nvit.space/api/v1").replace(/\/$/, "");

// Logos the site already ships, keyed by the data source's bank codes.
const LOCAL_LOGOS = {
  HDFC: "/bank-logos/hdfc.webp",
  ICICI: "/bank-logos/icici.png",
  "AXIS FINANCE": "/bank-logos/axis-finance.jpg",
  KOTAK: "/bank-logos/kotak.jpg",
  INDUSIND: "/bank-logos/indusind.jpg",
  IDFC: "/bank-logos/idfc.png",
  TATA: "/bank-logos/tata.png",
  POONAWALLA: "/bank-logos/poonawala.png",
  ABCL: "/bank-logos/abfl.jpg",
  BAJAJ: "/bank-logos/bajaj.jpg",
  INCRED: "/bank-logos/incred.jpg",
  CHOLA: "/bank-logos/chola.png"
};

export const TIERS = {
  top: "Top category",
  good: "Strong category",
  standard: "Listed",
  blocked: "Not eligible",
  unlisted: "Not listed"
};

// Lenders name their categories differently, so this groups them roughly for colour only;
// the lender's own label is always shown next to it.
export function tierOf(category) {
  const label = String(category ?? "").toUpperCase().replace(/\s+/g, " ").trim();
  if (!label || label === "UNLISTED") return "unlisted";
  if (/DELIST|NOT QUALIFIED|NEGATIVE|BLACKLIST|CAUTION/.test(label)) return "blocked";
  if (/ELITE|DIAMOND|PLATINUM|SUPER|GROUP EMPLOYER/.test(label)) return "top";
  const core = label.replace(/^(CATEGORY|CATG|CAT|UPC)[\s-]*/, "");
  if (/^(S?A\+?|A1|SA)$/.test(core)) return "top";
  if (/^(B\+?|GOLD|B1)$/.test(core)) return "good";
  return "standard";
}

const TIER_ORDER = { top: 0, good: 1, standard: 2, blocked: 3, unlisted: 4 };

const initials = (name) =>
  name
    .replace(/[^A-Za-z& ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

// Keeps only what the page shows. Lender apply links are dropped on purpose: in the source data
// they carry another agent's referral code.
export function toLender(bank) {
  const tier = tierOf(bank.category);
  return {
    name: bank.bankName,
    type: bank.bankType === "BANK" ? "Bank" : "NBFC",
    category: tier === "unlisted" ? null : String(bank.category).trim(),
    tier,
    logo: LOCAL_LOGOS[bank.bankCode] ?? null,
    initials: initials(bank.bankName)
  };
}

// Server-side: one company's record from the data source, or null if it is not found.
// The source searches by name, so the name finds the page and the id picks the company.
export async function fetchCompany(id, name) {
  const url = `${COMPANY_API_URL}/company/search?q=${encodeURIComponent(name)}&companyId=${id}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(10000)
  });
  if (!res.ok) throw new Error(`lender search answered ${res.status}`);
  const body = await res.json();
  return (body.data ?? []).find((item) => item.companyId === id) ?? null;
}

export function sortLenders(lenders) {
  return [...lenders].sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier] || a.name.localeCompare(b.name));
}
