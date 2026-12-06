import { BadgeCheck, RefreshCw, Scale } from "lucide-react";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Terms | V2F Future Finance"
};

export default function TermsPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1} eyebrow="Terms" title="Terms and Conditions" body="The basics of how V2F helps you compare and apply for loans." />
      <div className="grid three">
        <article className="policy-card"><span className="card-icon"><Scale size={22} aria-hidden="true" /></span><h3>Loan comparison</h3><p>V2F helps customers compare loan options and submit applications through lender or partner processes.</p></article>
        <article className="policy-card"><span className="card-icon"><BadgeCheck size={22} aria-hidden="true" /></span><h3>Approval disclaimer</h3><p>Loan approval, rate, tenure and amount are decided by the lender based on its latest policy and assessment.</p></article>
        <article className="policy-card"><span className="card-icon"><RefreshCw size={22} aria-hidden="true" /></span><h3>Policy changes</h3><p>Bank and NBFC policies change often, so an estimate on this site can differ from the lender's final offer.</p></article>
      </div>
    </section>
  );
}
