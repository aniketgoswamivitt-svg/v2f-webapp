import { Building2, Clock3, MapPin, Smartphone } from "lucide-react";
import LeadForm from "../../components/LeadForm";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Callback | V2F Future Finance"
};

export default function CallbackPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="Callback"
        title="Arrange a callback"
        body="Choose a time that works for you and a V2F expert will call to discuss your loan requirements."
        align="center"
      />
      <div className="two-column">
        <div className="feature-card">
          <h3>What we need</h3>
          <ul className="icon-list">
            <li><Building2 size={18} aria-hidden="true" /> Your employer or company</li>
            <li><MapPin size={18} aria-hidden="true" /> The city you live in</li>
            <li><Smartphone size={18} aria-hidden="true" /> A mobile number we can call</li>
            <li><Clock3 size={18} aria-hidden="true" /> A time slot that suits you</li>
          </ul>
        </div>
        <LeadForm title="Request a callback" showTiming />
      </div>
    </section>
  );
}
