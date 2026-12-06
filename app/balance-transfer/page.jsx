import SectionIntro from "../../components/SectionIntro";
import TransferCalculator from "../../components/TransferCalculator";

export const metadata = {
  title: "Balance Transfer Calculator | V2F Future Finance",
  description: "Check whether moving your loan to a lower rate saves money once foreclosure and processing fees are counted."
};

export default function BalanceTransferPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="Balance transfer"
        title="Move your loan to a lower rate, if it pays"
        body="A lower rate only helps if it beats the foreclosure charge and the new fees. Compare the full cost, and see a top-up as the extra loan it is."
        align="center"
      />
      <TransferCalculator />
    </section>
  );
}
