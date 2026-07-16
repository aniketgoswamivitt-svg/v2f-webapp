import { Landmark } from "lucide-react";
import SectionIntro from "../../components/SectionIntro";
import { partners } from "../../data/site";

export const metadata = {
  title: "Partner Banks | V2F Future Finance"
};

export default function PartnerBanksPage() {
  return (
    <section className="section soft">
      <SectionIntro
        eyebrow="Partners"
        title="Banks and NBFCs in the comparison universe"
        body="Policy notes should be stored as configurable lender rules rather than hardcoded copy because rates and criteria change often."
      />
      <div className="grid four">
        {partners.map((partner) => (
          <article className="bank-card" key={partner}>
            <Landmark size={24} />
            <h3>{partner}</h3>
            <p>Configurable policy, rate and eligibility rules.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
