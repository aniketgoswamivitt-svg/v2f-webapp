import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Privacy Policy | V2F Future Finance"
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <SectionIntro eyebrow="Policy" title="Privacy Policy" body="A practical starter policy page for the loan lead journey." />
      <div className="grid three">
        <article className="policy-card"><h3>Data collected</h3><p>Name, mobile, city, employment, salary, existing obligations and loan requirement may be collected to support lender matching.</p></article>
        <article className="policy-card"><h3>Use of data</h3><p>Information is used to compare offers, estimate eligibility, contact applicants and process customer requests with consent.</p></article>
        <article className="policy-card"><h3>Security</h3><p>The intended experience includes SSL, secure lead storage, consent records and OTP-ready verification.</p></article>
      </div>
    </section>
  );
}
