import LenderMatch from "../../components/LenderMatch";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Lender Match | V2F Future Finance",
  description: "See which banks and NBFCs are likely to approve your personal loan, and roughly how much each may offer."
};

export default function LenderMatchPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="Lender match"
        title="Which lenders will say yes?"
        body="Each lender has its own rules on salary, credit score, employer and how much of your income can go to EMIs. We check yours against all of them in one go."
        align="center"
      />
      <LenderMatch />
    </section>
  );
}
