import Footer from "../../components/Footer";
import Nav from "../../components/Nav";

export const metadata = {
  title: "Terms of the V2F loan comparison service",
  description: "What Vitt Future Finance does and does not do when it compares loans and files an application for you."
};

export default function TermsPage() {
  return (
    <>
      <Nav base="/" />
      <main id="top">
        <section className="section" aria-labelledby="terms-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="terms-h">Terms of the service</h1>
            </div>
            <div className="legal">
              <h2>Loan comparison</h2>
              <p>
                V2F compares loan offers from banks and NBFCs and submits applications through the
                lender’s own process. V2F does not lend money.
              </p>
              <h2>Approval is the lender’s decision</h2>
              <p>
                The lender decides approval, rate, tenure and amount from its current policy and its
                assessment of your profile.
              </p>
              <h2>Calculator figures are estimates</h2>
              <p>
                The eligibility and EMI figures on this site are estimates from the numbers you enter.
                They are not an offer.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
