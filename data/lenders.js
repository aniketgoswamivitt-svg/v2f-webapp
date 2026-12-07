// Lenders and products, from the "India Bank & NBFC Loan Eligibility Handbook", research edition
// of 6 December 2026. Criteria below are the lenders' own public statements as recorded there,
// not their internal credit policy. Refresh this file when the handbook is updated.

export const POLICY_DATE = "6 December 2026";

// yes: publicly offered; verify: a route exists but the exact product must be confirmed;
// unknown: not publicly confirmed (it does not mean the lender never offers it).
export const PRODUCT_KEYS = ["personal", "home", "lap", "usedCar", "business"];

export const lenders = [
  {
    id: "hdfc",
    name: "HDFC Bank",
    type: "Bank",
    logo: "/bank-logos/hdfc.webp",
    logoClass: "logo-square",
    accent: "#004c8f",
    products: { personal: "yes", home: "yes", lap: "yes", usedCar: "yes", business: "yes" },
    highlights: [
      "Personal loan: salaried, age 21 to 60, net income from ₹25,000 a month, 2 years' total experience and 1 year with the current employer.",
      "Used car: salaried age 21 to 60 at maturity, 2 years' experience, 1 year with the current employer, ₹2.5 lakh yearly income.",
      "Business loan: age 21 to 65, ₹3 lakh yearly income, ₹40 lakh turnover, 3 years in the current business and 2 years of profit.",
      "Loan against property: salaried and self-employed, up to 15 years within retirement age."
    ],
    sources: [
      "https://www.hdfc.bank.in/personal-loan/eligibility-criteria",
      "https://www.hdfc.bank.in/used-car-loan/eligibility",
      "https://www.hdfc.bank.in/business-loan"
    ]
  },
  {
    id: "icici",
    name: "ICICI Bank",
    type: "Bank",
    logo: "/bank-logos/icici.png",
    logoClass: "logo-square logo-icici",
    accent: "#d84b25",
    products: { personal: "yes", home: "yes", lap: "verify", usedCar: "verify", business: "yes" },
    highlights: [
      "Home loan: age, income, existing EMIs, credit score and property value all count; a joint applicant can raise eligibility; a CIBIL score of 700+ is generally preferred."
    ],
    sources: ["https://www.icici.bank.in/personal-banking/loans/home-loan/faqs"]
  },
  {
    id: "axis",
    name: "Axis Bank",
    type: "Bank",
    logo: null,
    accent: "#97144d",
    products: { personal: "yes", home: "yes", lap: "verify", usedCar: "verify", business: "yes" },
    highlights: [
      "Home loan eligibility depends on income, age, existing EMIs and the property.",
      "Business loans need financials, business vintage, turnover and a banking review.",
      "Its loan against a car you own is a different product from a used-car purchase loan."
    ],
    sources: ["https://www.axisbank.com/"]
  },
  {
    id: "kotak",
    name: "Kotak Mahindra Bank",
    type: "Bank",
    logo: "/bank-logos/kotak.jpg",
    logoClass: "logo-square logo-kotak",
    accent: "#ed1c24",
    products: { personal: "yes", home: "yes", lap: "yes", usedCar: "verify", business: "yes" },
    highlights: [
      "Loan against property (through Kotak Mahindra Prime): salaried from age 18, income ₹30,000 a month, 3 years' experience with 6 months at the current employer, up to 15 years and up to 80% of the property value."
    ],
    sources: ["https://www.primeloans.kotak.com/loanAgainstProperty.htm"]
  },
  {
    id: "indusind",
    name: "IndusInd Bank",
    type: "Bank",
    logo: "/bank-logos/indusind.jpg",
    accent: "#9e302d",
    products: { personal: "yes", home: "yes", lap: "verify", usedCar: "verify", business: "yes" },
    highlights: [
      "Each product has its own checks: for personal loans, age at maturity, net income, employer list, PIN code, experience, credit history and EMI share of income."
    ],
    sources: ["https://www.indusind.com/"]
  },
  {
    id: "idfc",
    name: "IDFC FIRST Bank",
    type: "Bank",
    logo: "/bank-logos/idfc.png",
    accent: "#a0252b",
    products: { personal: "yes", home: "yes", lap: "verify", usedCar: "verify", business: "verify" },
    highlights: [
      "Debt consolidation loan can combine personal loans, credit-card dues and BNPL: ₹50,000 to ₹15 lakh over 9 to 60 months, advertised from 9.99% with nil foreclosure fee on that route."
    ],
    sources: ["https://www.idfcfirst.bank.in/personal-banking/loans/personal-loan/debt-consolidation-loan"]
  },
  {
    id: "bajaj",
    name: "Bajaj Finance",
    type: "NBFC",
    logo: "/bank-logos/bajaj.jpg",
    accent: "#0b72b8",
    products: { personal: "yes", home: "verify", lap: "yes", usedCar: "verify", business: "verify" },
    highlights: [
      "Personal loan: Indian nationals aged 21 to 80 working in public, private or MNC companies, CIBIL 650+.",
      "Loan against property: tenure up to 15 years."
    ],
    sources: ["https://www.bajajfinserv.in/personal-loan", "https://www.bajajfinserv.in/loan-against-property-form"]
  },
  {
    id: "tata",
    name: "Tata Capital",
    type: "NBFC",
    logo: "/bank-logos/tata.png",
    accent: "#0d579e",
    products: { personal: "yes", home: "yes", lap: "yes", usedCar: "verify", business: "yes" },
    highlights: [
      "Loan against property: salaried age 23 to 65, self-employed 23 to 70, CIBIL 700+.",
      "Balance transfer of an existing personal loan is offered; outstanding and remaining tenure decide it."
    ],
    sources: ["https://www.tatacapital.com/loan-against-property.html"]
  },
  {
    id: "abfl",
    name: "Aditya Birla Capital",
    type: "NBFC",
    logo: "/bank-logos/abfl.jpg",
    accent: "#d9282a",
    products: { personal: "yes", home: "yes", lap: "verify", usedCar: "verify", business: "yes" },
    highlights: [
      "Personal loan: salaried, age commonly 21 to 60, CIBIL around 650+.",
      "Home loan: up to age 60 at maturity if salaried, 70 if self-employed, CIBIL 650+; up to 90% of value for loans up to ₹30 lakh, 80% for ₹30 to 75 lakh, 75% above ₹75 lakh.",
      "Business loan: 2 years' business vintage and CIBIL 675+."
    ],
    sources: [
      "https://www.adityabirlacapital.com/loans/personal-finance/personal-loan/eligibility-criteria",
      "https://www.adityabirlacapital.com/abcd/housing-finance/home-loan",
      "https://www.adityabirlacapital.com/loans/business-loan"
    ]
  },
  {
    id: "piramal",
    name: "Piramal Finance",
    type: "NBFC",
    logo: null,
    accent: "#00467f",
    products: { personal: "yes", home: "yes", lap: "yes", usedCar: "yes", business: "yes" },
    highlights: [
      "Loan against property up to ₹2 crore with tenure up to 15 years; some products need a co-applicant.",
      "Also offers housing, used-car, salaried personal and unsecured business loans."
    ],
    sources: ["https://www.piramalfinance.com/business-loan/loan-against-property"]
  },
  {
    id: "poonawalla",
    name: "Poonawalla Fincorp",
    type: "NBFC",
    logo: "/bank-logos/poonawala.png",
    accent: "#183b7a",
    products: { personal: "yes", home: "unknown", lap: "yes", usedCar: "yes", business: "yes" },
    highlights: [
      "Offers personal, pre-owned car, business and property loans; current age, income, city and amount rules are confirmed with the lender before an offer."
    ],
    sources: ["https://poonawallafincorp.com/"]
  },
  {
    id: "incred",
    name: "InCred Finance",
    type: "NBFC",
    logo: "/bank-logos/incred.jpg",
    accent: "#f58220",
    products: { personal: "yes", home: "verify", lap: "verify", usedCar: "verify", business: "verify" },
    highlights: [
      "Criteria depend on whether you are routed to a personal, business or secured product, so each case is confirmed first."
    ],
    sources: ["https://www.incred.com/"]
  },
  {
    id: "chola",
    name: "Cholamandalam",
    type: "NBFC",
    logo: "/bank-logos/chola.png",
    accent: "#d84031",
    products: { personal: "verify", home: "verify", lap: "verify", usedCar: "verify", business: "verify" },
    highlights: [
      "A vehicle, property and business (MSME) lender; whether a product is available depends on your PIN code."
    ],
    sources: ["https://www.cholamandalam.com/"]
  },
  {
    id: "yes",
    name: "YES BANK",
    type: "Bank",
    logo: null,
    accent: "#0060aa",
    products: { personal: "yes", home: "unknown", lap: "unknown", usedCar: "unknown", business: "unknown" },
    highlights: ["Personal loans for salaried applicants, including balance transfer and top-up after a few EMIs."],
    sources: []
  },
  {
    id: "bandhan",
    name: "Bandhan Bank",
    type: "Bank",
    logo: null,
    accent: "#c8102e",
    products: { personal: "yes", home: "unknown", lap: "unknown", usedCar: "unknown", business: "unknown" },
    highlights: ["Salaried personal loans for government and private-sector employees."],
    sources: []
  },
  {
    id: "lnt",
    name: "L&T Finance",
    type: "NBFC",
    logo: null,
    accent: "#0a4ea2",
    products: { personal: "yes", home: "unknown", lap: "unknown", usedCar: "unknown", business: "unknown" },
    highlights: ["Personal loans for salaried employees of companies, government, colleges and schools."],
    sources: []
  },
  {
    id: "muthoot",
    name: "Muthoot Finance",
    type: "NBFC",
    logo: null,
    accent: "#b3121f",
    products: { personal: "yes", home: "unknown", lap: "unknown", usedCar: "unknown", business: "unknown" },
    highlights: ["Salaried personal loans, with higher limits for well-paid employees of top companies and government."],
    sources: []
  },
  {
    id: "finnable",
    name: "Finnable",
    type: "NBFC",
    logo: null,
    accent: "#5b2bd6",
    products: { personal: "yes", home: "unknown", lap: "unknown", usedCar: "unknown", business: "unknown" },
    highlights: ["Personal loans for salaried people, including first-time borrowers and smaller cities."],
    sources: []
  },
  {
    id: "fibe",
    name: "Fibe",
    type: "NBFC",
    logo: null,
    accent: "#00a37a",
    products: { personal: "yes", home: "unknown", lap: "unknown", usedCar: "unknown", business: "unknown" },
    highlights: ["Small, fully digital personal loans for young salaried professionals."],
    sources: []
  }
];

export const initialsOf = (name) =>
  name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

// Shape the older components expect (BankLogo and the logo grids).
export const lenderLogos = lenders.map((lender) => ({
  name: lender.name,
  mark: lender.id.toUpperCase(),
  logo: lender.logo,
  logoClass: lender.logoClass,
  accent: lender.accent
}));
