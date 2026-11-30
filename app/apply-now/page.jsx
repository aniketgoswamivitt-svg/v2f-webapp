import LeadForm from "../../components/LeadForm";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Apply Now | V2F Future Finance"
};

export default function ApplyNowPage() {
  return (
    <section className="section">
      <SectionIntro
        eyebrow="Apply now"
        title="Start lender matching"
        body="Share basic profile details, confirm consent and let the V2F team continue the comparison workflow."
        align="center"
      />
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <LeadForm />
      </div>
    </section>
  );
}
