import EligibilityCalculator from "../../components/EligibilityCalculator";
import LeadForm from "../../components/LeadForm";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Eligibility Calculator | V2F Future Finance"
};

export default function EligibilityPage() {
  return (
    <section className="section">
      <SectionIntro
        eyebrow="Eligibility"
        title="Estimate approval capacity"
        body="Enter monthly salary and required amount to estimate eligibility using the V2F rule: salary x 70% divided by 2000."
      />
      <div className="two-column">
        <EligibilityCalculator />
        <LeadForm title="Send details for lender matching" />
      </div>
    </section>
  );
}
