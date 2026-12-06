import LeadForm from "../../components/LeadForm";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Apply Now | V2F Future Finance"
};

export default function ApplyNowPage() {
  return (
    <section className="section">
      <SectionIntro
        level={1}
        eyebrow="Apply now"
        title="Start lender matching"
        body="Share a few details and a V2F loan expert will call you to compare offers from lenders that suit your profile."
        align="center"
      />
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <LeadForm />
      </div>
    </section>
  );
}
