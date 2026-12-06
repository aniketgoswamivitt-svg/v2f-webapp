import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BankLogo from "../../components/BankLogo";
import Icon from "../../components/Icon";
import SectionIntro from "../../components/SectionIntro";
import { comparisonOffers, lenderLogos, loanTypeIcons, loanTypes } from "../../data/site";

export const metadata = {
  title: "Compare Loans | V2F Future Finance"
};

export default function CompareLoansPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="Compare loans"
        title="Shortlist the right lender route"
        body="Use rate, tenure and profile fit as starting signals. Final offers depend on lender checks and policy rules."
      />
      <div className="compare-table">
        {comparisonOffers.map((offer) => {
          const lender = lenderLogos.find((item) => item.mark === offer.logo);
          return (
          <div className="compare-row" key={offer.lender}>
            <div className="compare-logo">{lender && <BankLogo lender={lender} compact />}</div>
            <div><span>Route</span><strong>{offer.lender}</strong></div>
            <div><span>Rate</span><strong>{offer.rate}</strong></div>
            <div><span>Tenure</span><strong>{offer.tenure}</strong></div>
            <div><span>Best fit</span><strong>{offer.fit}</strong></div>
          </div>
          );
        })}
      </div>
      <div className="section-intro" style={{ marginTop: 34 }}>
        <h2>Supported products</h2>
        <div className="partner-cloud">
          {loanTypes.map((loan) => <span key={loan}><Icon name={loanTypeIcons[loan]} size={16} /> {loan}</span>)}
        </div>
      </div>
      <Link className="primary-action" href="/apply-now">
        Start comparison <ArrowRight size={18} />
      </Link>
    </section>
  );
}
