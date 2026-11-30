import LeadForm from "../../components/LeadForm";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Callback | V2F Future Finance"
};

export default function CallbackPage() {
  return (
    <section className="section soft">
      <SectionIntro
        eyebrow="Callback"
        title="Arrange a callback"
        body="Choose a time that works for you and a V2F expert will call to discuss your loan requirements."
        align="center"
      />
      <div className="two-column">
        <div className="feature-card">
          <h3>What we need</h3>
          <p>Share your company, location and mobile number, then select a suitable callback window.</p>
        </div>
        <LeadForm title="Request a callback" showTiming />
      </div>
    </section>
  );
}
