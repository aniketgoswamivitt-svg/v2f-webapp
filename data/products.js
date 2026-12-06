// The five loan products, from the eligibility handbook (6 December 2026). Each one is assessed
// differently: never apply personal-loan salary rules to the other four.

export const products = [
  {
    slug: "personal-loan",
    key: "personal",
    tool: "personal",
    name: "Personal Loan",
    short: "Unsecured loan, mostly for salaried people.",
    intro:
      "No collateral: lenders decide on your salary, employer and credit history. Most routes are for salaried applicants; some lenders also accept self-employed borrowers.",
    checks: [
      "Your age when you apply and when the last EMI is due",
      "Net salary that reaches your bank account every month",
      "Your employer's category with each lender",
      "Total experience and time with your current employer",
      "Where you live (lenders serve specific PIN codes)",
      "Credit score and repayment history, including late payments and recent enquiries"
    ],
    amount:
      "Lenders set a share of your salary that EMIs may take (called FOIR), subtract the EMIs you already pay, and turn what is left into a loan amount at their rate and tenure.",
    documents: {
      salaried: ["PAN and KYC", "Last 3 months' salary slips", "3 to 6 months' salary bank statement", "Form 16", "Employment proof", "Consent for a credit bureau check"],
      selfEmployed: ["Where the lender accepts self-employed applicants: ITR", "Business proof", "Bank statements", "GST returns or financials"]
    },
    cta: { label: "Check my eligibility", href: "/eligibility-calculator" }
  },
  {
    slug: "home-loan",
    key: "home",
    tool: "home",
    name: "Home Loan",
    short: "Buy, build or move your home loan.",
    intro:
      "A home loan depends on two things at once: what you can repay, and the property itself. Lenders check both before they decide.",
    checks: [
      "Income, age at maturity, job or business stability and existing EMIs",
      "A co-applicant's income, which can raise the amount",
      "Credit score and repayment history",
      "Where your down payment comes from",
      "The property: approved plan, clear title, encumbrances, RERA approvals and the lender's own valuation"
    ],
    amount:
      "The loan is the lowest of four limits: what your income supports, a share of the lender's property valuation (commonly up to 90% for loans up to ₹30 lakh, 80% up to ₹75 lakh and 75% above), the product's maximum, and what your age allows.",
    documents: {
      salaried: ["KYC", "Salary slips", "Form 16 or ITR", "6 months' bank statements", "Co-applicant documents", "Proof of your down payment"],
      selfEmployed: ["2 to 3 years' ITR", "Audited or CA-certified financials", "6 to 12 months' bank statements", "Business proof", "Property title, approved plan, valuation and legal papers"]
    },
    cta: { label: "Talk to a home loan expert", href: "/callback" }
  },
  {
    slug: "loan-against-property",
    key: "lap",
    tool: "lap",
    name: "Loan Against Property",
    short: "Borrow against a home or shop you own.",
    intro:
      "You pledge a residential or commercial property you own. Lenders look at your repayment capacity and the property separately, then lend the lower of the two.",
    checks: [
      "Your income and repayment capacity (salaried or self-employed)",
      "Who owns the property, the title chain and co-owners",
      "Approved plan, completion or occupancy, property tax and any existing loan on it",
      "Property type, location, usage and any tenants",
      "What the money is for: business, personal use, debt consolidation or a balance transfer"
    ],
    amount:
      "Two limits are worked out side by side: what your income can repay, and a share of the lender's valuation of the property. You get the lower one, within the product's maximum.",
    documents: {
      salaried: ["KYC", "Salary slips or Form 16", "Bank statements", "Property ownership and title documents", "KYC of co-owners"],
      selfEmployed: ["ITR", "Profit and loss statement and balance sheet", "GST returns", "Bank statements", "Business vintage proof", "Title chain, approved plan, tax and encumbrance records"]
    },
    cta: { label: "Talk to an expert", href: "/callback" }
  },
  {
    slug: "used-car-loan",
    key: "usedCar",
    tool: "usedcar",
    name: "Used Car Loan",
    short: "Finance a pre-owned car.",
    intro:
      "A loan to buy a pre-owned car. This is different from a loan against a car you already own, which is a separate product.",
    checks: [
      "Your age, income, credit score and existing EMIs",
      "Make, model, year of manufacture and first registration",
      "Number of previous owners, kilometres and accident or flood history",
      "The car's age when the loan ends, which can shorten the tenure",
      "Valuation, insurance, RC and any existing hypothecation or challans"
    ],
    amount:
      "The lowest of: the lender's funding share of the car's assessed value (never the new-car price), the product's maximum, the seller's invoice, and what your income can repay.",
    documents: {
      salaried: ["KYC", "Income proof", "Salary bank statements", "Employment details", "Vehicle RC and insurance", "Valuation and seller or dealer documents"],
      selfEmployed: ["ITR or financials", "Bank statements", "Business proof", "RC and ownership chain", "Insurance, valuation and inspection report"]
    },
    cta: { label: "Talk to an expert", href: "/callback" }
  },
  {
    slug: "business-loan",
    key: "business",
    tool: "business",
    name: "Business Loan",
    short: "Funds for your business, secured or unsecured.",
    intro:
      "For proprietors, partnerships, LLPs, companies and professionals. Lenders judge the business's cash flow, not a salary.",
    checks: [
      "How the business is set up and who owns it",
      "Industry, years in business, turnover and GST status",
      "2 to 3 years of ITR and financials, and 6 to 12 months of bank statements",
      "Existing business loans and the credit history of the business and its owners",
      "What the money is for: term loan, working capital, machinery or overdraft"
    ],
    amount:
      "A term loan is sized on the cash the business generates against all its loan repayments (DSCR); working capital is sized on turnover and the operating cycle. A salary-style EMI share is not used.",
    documents: {
      salaried: ["Promoter KYC", "Promoter income proof and credit check", "Guarantor or co-applicant details where needed"],
      selfEmployed: ["Business KYC, PAN, GST and Udyam", "2 to 3 years' ITR and financials", "GST returns", "Bank statements", "Shareholding or partnership documents", "Existing loan schedule and invoices"]
    },
    cta: { label: "Talk to a business loan expert", href: "/callback" }
  }
];

export const productBySlug = Object.fromEntries(products.map((product) => [product.slug, product]));
