import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Terms | V2F Future Finance"
};

export default function TermsPage() {
  return (
    <section className="section soft">
      <SectionIntro eyebrow="Terms" title="Terms and Conditions" body="Use this page as the site-level terms scaffold before legal review." />
      <div className="grid three">
        <article className="policy-card"><h3>Loan comparison</h3><p>V2F helps customers compare loan options and submit applications through lender or partner processes.</p></article>
        <article className="policy-card"><h3>Approval disclaimer</h3><p>Loan approval, rate, tenure and amount are decided by the lender based on its latest policy and assessment.</p></article>
        <article className="policy-card"><h3>Policy changes</h3><p>Bank and NBFC policies change frequently, so eligibility rules should remain configurable and reviewed often.</p></article>
      </div>
    </section>
  );
}
