import SectionIntro from "../../components/SectionIntro";
import { lenderLogos } from "../../data/site";

export const metadata = {
  title: "Partner Banks | V2F Future Finance"
};

export default function PartnerBanksPage() {
  return (
    <section className="section soft">
      <SectionIntro
        eyebrow="Partners"
        title="Banks and NBFCs in the comparison universe"
        body="Policy notes remain configurable because rates, approval criteria and documentation rules change frequently."
        align="center"
      />
      <div className="logo-grid">
        {lenderLogos.map((lender) => (
          <article className="lender-logo-card" key={lender.name}>
            <span className="lender-mark" style={{ "--brand": lender.color, "--accent": lender.accent }}>
              {lender.mark}
            </span>
            <strong>{lender.name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
