// Lead form fields and their validation, shared by the form (components/LeadForm.jsx)
// and the route that delivers each lead (app/api/leads/route.js).

export const CALLBACK_TIMES = [
  "9:00 AM - 11:00 AM",
  "11:00 AM - 1:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM"
];

export const LOAN_TYPES = ["Personal loan", "Home loan", "Loan against property", "Used car loan", "Business loan"];

export const APPLICANT_TYPES = [
  "Salaried",
  "Self-employed professional",
  "Self-employed business",
  "Proprietor",
  "Partnership or LLP",
  "Private or public limited company"
];

export const CONSENT_TEXT =
  "I consent to be contacted by V2F and to my details being used for loan eligibility screening and application assistance.";

const text = (value, max) => String(value ?? "").trim().slice(0, max);
const rupees = (value) => Number(String(value ?? "").replace(/[^\d.]/g, "")) || 0;

// Returns { lead } when every field is usable, else { errors } naming each field that is not.
export function parseLead(form) {
  const lead = {
    name: text(form.get("name"), 80),
    mobile: text(form.get("mobile"), 20).replace(/[\s-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, ""),
    company: text(form.get("company"), 100),
    companyId: text(form.get("companyId"), 40),
    location: text(form.get("location"), 80),
    monthlySalary: rupees(form.get("salary")),
    existingEmis: rupees(form.get("existingEmis")),
    loanAmount: rupees(form.get("amount")),
    callbackTime: text(form.get("callbackTime"), 40),
    loanType: text(form.get("loanType"), 40),
    applicantType: text(form.get("applicantType"), 40),
    balanceTransfer: form.get("balanceTransfer") === "yes",
    page: text(form.get("page"), 120),
    consent: form.get("consent") === "yes" ? CONSENT_TEXT : ""
  };

  const errors = {};
  if (lead.name.length < 2) errors.name = "Enter your full name.";
  if (!/^[6-9]\d{9}$/.test(lead.mobile)) errors.mobile = "Enter your 10-digit mobile number.";
  if (lead.company.length < 2) errors.company = "Enter your employer or company.";
  if (lead.location.length < 2) errors.location = "Enter your city or state.";
  if (lead.monthlySalary < 1000 || lead.monthlySalary > 100000000) errors.salary = "Enter your monthly in-hand salary.";
  if (lead.existingEmis > 100000000) errors.existingEmis = "Enter your total monthly EMIs.";
  if (lead.loanAmount < 1000 || lead.loanAmount > 1000000000) errors.amount = "Enter the loan amount you need.";
  if (lead.callbackTime && !CALLBACK_TIMES.includes(lead.callbackTime)) errors.callbackTime = "Choose a callback time.";
  if (lead.loanType && !LOAN_TYPES.includes(lead.loanType)) errors.loanType = "Choose a loan type.";
  if (lead.applicantType && !APPLICANT_TYPES.includes(lead.applicantType)) errors.applicantType = "Choose how you earn.";
  if (!lead.consent) errors.consent = "Tick the box so V2F can contact you.";

  return Object.keys(errors).length ? { errors } : { lead };
}
