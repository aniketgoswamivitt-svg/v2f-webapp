import Footer from "../../components/Footer";
import Nav from "../../components/Nav";
import { contact } from "../../data/site";

export const metadata = {
  title: "Privacy at V2F: what the loan callback form collects",
  description: "Which details Vitt Future Finance asks for when you request a loan callback, and what they are used for."
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Nav base="/" />
      <main id="top">
        <section className="section" aria-labelledby="privacy-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="privacy-h">Privacy policy</h1>
            </div>
            <div className="legal">
              <h2>Details you send</h2>
              <p>
                The callback form asks for your name, mobile number, city, monthly salary, loan amount
                and a time to call. It opens your own email app; nothing is sent until you send that
                email to {contact.company}.
              </p>
              <h2>The calculators</h2>
              <p>
                The eligibility check and the EMI calculator run in your browser. The figures you type
                into them are not sent to V2F or stored.
              </p>
              <h2>Use of your details</h2>
              <p>
                V2F uses the details you email to call you, compare lenders for your profile and, with
                your consent, submit an application to the lender you choose.
              </p>
              <p><a className="link" href={`mailto:${contact.email}`}>Email {contact.email}</a></p>
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
