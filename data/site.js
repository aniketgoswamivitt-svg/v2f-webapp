export const contact = {
  phone: "8448540586",
  phone2: "9354034587",
  email: "aniketgoswami@v2f.in",
  secondaryEmail: "nilesh.sharma@v2f.in",
  company: "Vitt Future Finance",
  brand: "V2F"
};

export const navItems = [
  { href: "/", label: "Home", icon: "Home" },
  { href: "/compare-loans", label: "Compare Loans", icon: "SlidersHorizontal" },
  { href: "/personal-loan", label: "Personal Loan", icon: "BadgeIndianRupee" },
  { href: "/emi-calculator", label: "EMI Calculator", icon: "Calculator" },
  { href: "/eligibility-calculator", label: "Eligibility", icon: "ShieldCheck" },
  { href: "/partner-banks", label: "Banks", icon: "Building2" },
  { href: "/blog", label: "Blog", icon: "BookOpen" },
  { href: "/contact", label: "Contact", icon: "Mail" }
];

export const loanTypes = [
  "Personal Loans",
  "Business Loans",
  "Home Loans",
  "Loan Against Property",
  "Used Car Loans",
  "Balance Transfer",
  "Top-up Loans",
  "Overdraft"
];

export const productTiles = [
  { title: "Personal Loan", tool: "personal", badge: "Salaried", href: "/loans/personal-loan", tone: "blue" },
  { title: "Home Loan", tool: "home", badge: "Buy or transfer", href: "/loans/home-loan", tone: "violet" },
  { title: "Loan Against Property", tool: "lap", badge: "Secured", href: "/loans/loan-against-property", tone: "teal" },
  { title: "Used Car Loan", tool: "usedcar", badge: "Pre-owned", href: "/loans/used-car-loan", tone: "rose" },
  { title: "Business Loan", tool: "business", badge: "MSME", href: "/loans/business-loan", tone: "orange" },
  { title: "Balance Transfer", tool: "transfer", badge: "Cut your cost", href: "/balance-transfer", tone: "rose" },
  { title: "Eligibility Check", tool: "eligibility", badge: "Instant", href: "/eligibility-calculator", tone: "navy" },
  { title: "EMI Calculator", tool: "emi", badge: "Free tool", href: "/emi-calculator", tone: "green" },
  { title: "Employer Check", tool: "employer", badge: "Free check", href: "/employer-check", tone: "mint" },
  { title: "Compare Lenders", tool: "compare", badge: "13 lenders", href: "/partner-banks", tone: "blue" }
];

export const partners = [
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "IndusInd Bank",
  "IDFC FIRST Bank",
  "Bajaj Finance",
  "Aditya Birla Finance",
  "Axis Finance",
  "Fullerton",
  "Bandhan Bank",
  "Poonawalla Fincorp",
  "InCred",
  "Tata Capital",
  "Finnable",
  "Cholamandalam"
];

export { lenderLogos } from "./lenders";

export const features = [
  {
    title: "Lender matching",
    tool: "compare",
    body: "We shortlist lenders that suit your salary, city, loan amount and existing EMIs.",
    icon: "Landmark"
  },
  {
    title: "Eligibility estimate",
    tool: "eligibility",
    body: "See a realistic loan range before you apply, so you skip offers you are unlikely to get.",
    icon: "Gauge"
  },
  {
    title: "Document checklist",
    tool: "documents",
    body: "Know exactly which papers to keep ready, whether you are salaried or self-employed.",
    icon: "FileCheck2"
  },
  {
    title: "One expert, start to finish",
    tool: "phone",
    body: "The same V2F loan expert guides you from the first call to the lender's decision.",
    icon: "Headset"
  },
  {
    title: "Costs explained up front",
    tool: "receipt",
    body: "Rate, processing fee and total cost are laid out side by side before you choose.",
    icon: "ReceiptIndianRupee"
  },
  {
    title: "Callback at your time",
    tool: "calendar",
    body: "Pick a time slot and a loan expert calls you then, not in the middle of your workday.",
    icon: "CalendarClock"
  }
];

export const trustItems = [
  { label: "SSL-secured website", icon: "LockKeyhole" },
  { label: "We call only with your consent", icon: "PhoneCall" },
  { label: "Side-by-side comparison", icon: "Scale" },
  { label: "No hidden charges", icon: "BadgePercent" },
  { label: "Up-to-date lender rules", icon: "RefreshCw" },
  { label: "16+ banks and NBFCs", icon: "Building2" }
];

export const loanTypeIcons = {
  "Personal Loans": "BadgeIndianRupee",
  "Business Loans": "BriefcaseBusiness",
  "Home Loans": "House",
  "Loan Against Property": "Landmark",
  "Used Car Loans": "CarFront",
  "Balance Transfer": "Repeat2",
  "Top-up Loans": "TrendingUp",
  "Overdraft": "Wallet"
};

export const faqs = [
  {
    question: "Does V2F approve the loan directly?",
    answer: "V2F helps compare and process loan offers. Final approval depends on the lender's policy, bureau profile, employer profile, age and banking history."
  },
  {
    question: "How do I request a callback?",
    answer: "Use the callback tab or contact page to choose your preferred timing and a V2F expert will call you back."
  },
  {
    question: "What details should I share for eligibility?",
    answer: "Provide your company name, location, mobile number, monthly salary and loan amount so we can estimate lender fit more accurately."
  },
  {
    question: "Which banks are available on V2F?",
    answer: "V2F compares offers from leading banks and NBFCs, including HDFC, ICICI, Axis, Kotak, Bajaj Finance and more."
  },
  {
    question: "How much of my salary can go to EMIs?",
    answer: "Lenders cap the share of your net salary that all EMIs together may take (called FOIR). The cap depends on the lender, your salary and your employer's category, so our eligibility check shows a conservative and a standard case."
  },
  {
    question: "How is my credit card counted?",
    answer: "Not by its limit. Lenders look at what you owe and pay each month: the outstanding, the minimum due and any EMI on the card. Paying cards down before applying can raise the amount you get."
  },
  {
    question: "Does a good CIBIL score mean my loan is approved?",
    answer: "No. A score of 650 to 700+ is what many lenders look for, but they also check late payments, recent enquiries, how much credit you use, your income and your documents."
  },
  {
    question: "Should I move my loan to a lower rate?",
    answer: "Only if the saving beats the foreclosure charge and the new lender's fees. Our balance transfer check compares the full remaining cost and shows when the switch pays for itself."
  }
];

export const blogPosts = [
  {
    slug: "compare-personal-loans",
    title: "How to compare personal loan offers without getting lost",
    excerpt: "A practical checklist for interest rate, processing fees, tenure, EMI comfort and documentation.",
    href: "/compare-loans",
    cta: "Compare loans",
    icon: "Scale"
  },
  {
    slug: "eligibility-before-application",
    title: "Why checking eligibility first saves time",
    excerpt: "Understand salary buffers, active EMIs and lender policy fit before submitting applications.",
    href: "/eligibility-calculator",
    cta: "Check eligibility",
    icon: "Gauge"
  },
  {
    slug: "balance-transfer-signals",
    title: "When a loan balance transfer can make sense",
    excerpt: "Look beyond the lower rate and calculate charges, tenure changes and total interest.",
    href: "/emi-calculator",
    cta: "Work out your EMI",
    icon: "Repeat2"
  }
];

export const comparisonOffers = [
  {
    lender: "Prime salaried route",
    rate: "9.99% onward",
    tenure: "12-60 months",
    fit: "Salary account, strong bureau, stable employer",
    logo: "HDFC"
  },
  {
    lender: "Fast disbursal route",
    rate: "9.99% onward",
    tenure: "6-48 months",
    fit: "Urgent funds, clean bank statement, quick documentation",
    logo: "AXIS"
  },
  {
    lender: "High-ticket route",
    rate: "9.99% onward",
    tenure: "24-72 months",
    fit: "Higher income, larger requirement, lower obligation ratio",
    logo: "ICICI"
  }
];

export const testimonials = [
  {
    quote: "The team helped me understand EMI comfort before pushing any application.",
    name: "Salaried customer",
    meta: "Personal loan comparison"
  },
  {
    quote: "The documents were clear from the start, so the callback was productive.",
    name: "Business owner",
    meta: "Working capital route"
  },
  {
    quote: "I could compare routes instead of guessing which bank to approach first.",
    name: "Metro applicant",
    meta: "Lender fit review"
  }
];
