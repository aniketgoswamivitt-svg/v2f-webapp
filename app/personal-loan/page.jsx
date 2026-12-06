import Link from "next/link";
import { ArrowRight, Clock3, FileText, IndianRupee, ShieldCheck } from "lucide-react";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Personal Loan | V2F Future Finance"
};

export default function PersonalLoanPage() {
  const cards = [
    ["Profile fit", "Match salary, city, employer and obligations to lender appetite.", IndianRupee],
    ["Fast flow", "Move from eligibility estimate to callback and document checklist.", Clock3],
    ["Documents", "Prepare identity, income, employment and banking records.", FileText],
    ["Transparent route", "Understand why an offer is suggested before applying.", ShieldCheck]
  ];

  return (
    <section className="section">
      <SectionIntro
        level={1}
        eyebrow="Primary focus"
        title="Personal loans with guided comparison"
        body="V2F is positioned around personal loans first, while still supporting other loan products when available."
      />
      <div className="grid four">
        {cards.map(([title, body, Icon]) => (
          <article className="feature-card" key={title}>
            <Icon size={24} />
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <div className="card-actions" style={{ marginTop: 28 }}>
        <Link className="primary-action" href="/eligibility-calculator">Check eligibility <ArrowRight size={18} /></Link>
        <Link className="ghost-action" href="/emi-calculator">Calculate EMI</Link>
      </div>
    </section>
  );
}
