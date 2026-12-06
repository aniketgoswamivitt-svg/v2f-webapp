import SectionIntro from "../../components/SectionIntro";
import BankLogo from "../../components/BankLogo";
import { lenderLogos } from "../../data/site";

export const metadata = {
  title: "Partner Banks | V2F Future Finance"
};

export default function PartnerBanksPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="Partners"
        title="Banks and NBFCs in the comparison universe"
        body="Policy notes remain configurable because rates, approval criteria and documentation rules change frequently."
        align="center"
      />
      <div className="logo-grid">
        {lenderLogos.map((lender) => (
          <article className="lender-logo-card" style={{ "--bank-accent": lender.accent }} key={lender.name}>
            <BankLogo lender={lender} />
          </article>
        ))}
      </div>
    </section>
  );
}
