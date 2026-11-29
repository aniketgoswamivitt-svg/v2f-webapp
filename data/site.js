export const contact = {
  phone: "8448540586",
  phone2: "9354034587",
  whatsapp: "8448540586",
  email: "aniketgoswami@v2f.in",
  secondaryEmail: "nilesh.sharma@v2f.in",
  company: "Vitt Future Finance",
  brand: "V2F"
};

export const mainAction = "Request a callback";

export const navItems = [
  { href: "#emi", label: "Calculator" },
  { href: "#loans", label: "Loans" },
  { href: "#lenders", label: "Lenders" },
  { href: "#steps", label: "Steps" },
  { href: "#questions", label: "Questions" }
];

// Lenders with a logo file in public/bank-logos.
export const lenderLogos = [
  { name: "HDFC Bank", logo: "/bank-logos/hdfc.webp" },
  { name: "ICICI Bank", logo: "/bank-logos/icici.png" },
  { name: "Axis Finance", logo: "/bank-logos/axis-finance.jpg" },
  { name: "Kotak Mahindra Bank", logo: "/bank-logos/kotak.jpg" },
  { name: "IndusInd Bank", logo: "/bank-logos/indusind.jpg" },
  { name: "IDFC FIRST Bank", logo: "/bank-logos/idfc.png" },
  { name: "Bajaj Finance", logo: "/bank-logos/bajaj.jpg" },
  { name: "Tata Capital", logo: "/bank-logos/tata.png" },
  { name: "InCred Finance", logo: "/bank-logos/incred.jpg" },
  { name: "Poonawalla Fincorp", logo: "/bank-logos/poonawala.png" },
  { name: "Aditya Birla Finance", logo: "/bank-logos/abfl.jpg" },
  { name: "Cholamandalam", logo: "/bank-logos/chola.png" }
];

// Partner lenders from the brief that have no logo file yet.
export const otherLenders = ["Axis Bank", "Bandhan Bank", "Fullerton", "Finnable"];

export const faqs = [
  {
    question: "Does V2F approve the loan itself?",
    answer:
      "No. V2F compares lenders and handles the application with you. The lender decides, based on its policy, your credit score, employer, age and banking history."
  },
  {
    question: "How is my loan eligibility estimated?",
    answer:
      "We take 70% of your in-hand salary, subtract the EMIs you already pay, and work out the loan that amount repays at 11.5% over 60 months. A lender may offer more or less."
  },
  {
    question: "What details does a callback need?",
    answer:
      "Your name, mobile number, city, monthly in-hand salary and the amount you need. That is enough for a first lender match."
  },
  {
    question: "Does V2F charge a fee for the loan?",
    answer:
      "Ask the V2F expert on your call. Any fee, and every lender charge such as the processing fee, is told to you before an application is filed."
  }
];

// Every kind of loan V2F takes from the first call to the day the money arrives.
export const loanTypes = [
  { name: "Personal loans", line: "For salaried and self-employed applicants. The loan V2F handles most." },
  { name: "Business loans", line: "Working capital and expansion funding for business owners." },
  { name: "Home loans", line: "For a purchase, construction or moving a running home loan." },
  { name: "Loan against property", line: "A larger amount secured on a property you own." },
  { name: "Balance transfer", line: "Moves a running loan to a lender with a lower rate." },
  { name: "Top-up loans", line: "Extra funds on a loan you already repay." },
  { name: "Overdraft", line: "A limit you draw on, with interest only on what you use." }
];

export const documents = [
  { name: "Identity and address", line: "PAN and Aadhaar" },
  { name: "Income", line: "Recent salary slips, or ITRs if self-employed" },
  { name: "Employment", line: "Company ID or offer letter" },
  { name: "Banking", line: "Statements of the salary account" }
];
