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
        body="Enter income, existing EMIs and required amount to estimate capacity before a V2F expert maps lender fit."
      />
      <div className="two-column">
        <EligibilityCalculator />
        <LeadForm title="Send details for lender matching" />
      </div>
    </section>
  );
}
