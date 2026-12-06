import EmiCalculator from "../../components/EmiCalculator";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "EMI Calculator | V2F Future Finance"
};

export default function EmiCalculatorPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="Calculator"
        title="Plan EMI before you apply"
        body="Change loan amount, rate and tenure to see monthly EMI, total interest, total payment and a first-year amortization view."
        align="center"
      />
      <EmiCalculator />
    </section>
  );
}
