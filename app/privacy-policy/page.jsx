import { Database, LockKeyhole, UserCheck } from "lucide-react";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Privacy Policy | V2F Future Finance"
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <SectionIntro
        level={1} eyebrow="Policy" title="Privacy Policy" body="What we collect when you ask for a loan, why we need it and how we look after it." />
      <div className="grid three">
        <article className="policy-card"><span className="card-icon"><Database size={22} aria-hidden="true" /></span><h3>Data collected</h3><p>Name, mobile, city, employment, salary, existing obligations and loan requirement may be collected to support lender matching.</p></article>
        <article className="policy-card"><span className="card-icon"><UserCheck size={22} aria-hidden="true" /></span><h3>Use of data</h3><p>Information is used to compare offers, estimate eligibility, contact applicants and process customer requests with consent.</p></article>
        <article className="policy-card"><span className="card-icon"><LockKeyhole size={22} aria-hidden="true" /></span><h3>Security</h3><p>The website runs over SSL, and your details are shared only with the V2F team and the lenders you choose to apply with.</p></article>
      </div>
    </section>
  );
}
