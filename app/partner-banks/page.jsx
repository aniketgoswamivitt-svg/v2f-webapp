import Link from "next/link";
import { ArrowRight, Check, CircleHelp, ExternalLink, Minus } from "lucide-react";
import BankLogo from "../../components/BankLogo";
import SectionIntro from "../../components/SectionIntro";
import { POLICY_DATE, PRODUCT_KEYS, lenderLogos, lenders } from "../../data/lenders";
import { products } from "../../data/products";

export const metadata = {
  title: "Banks and NBFCs | V2F Future Finance",
  description: "Which lender offers which loan, and the eligibility criteria each one publishes."
};

const productFor = Object.fromEntries(products.map((product) => [product.key, product]));
const STATUS = {
  yes: { label: "Offered", Icon: Check },
  verify: { label: "Confirm route", Icon: CircleHelp },
  unknown: { label: "Not confirmed", Icon: Minus }
};

export default function PartnerBanksPage() {
  const logoFor = (lender) => lenderLogos.find((item) => item.name === lender.name);

  return (
    <>
      <section className="section soft">
        <SectionIntro
          level={1}
          eyebrow="Partners"
          title="Banks and NBFCs we compare"
          body="Which lender offers which loan, and what each one says publicly about who can apply. Policies change often, so we confirm the current rules before you apply."
          align="center"
        />

        <div className="matrix-wrap">
          <table className="lender-matrix">
            <caption>Loans offered by each lender (public information as of {POLICY_DATE})</caption>
            <thead>
              <tr>
                <th scope="col">Lender</th>
                {PRODUCT_KEYS.map((key) => (
                  <th scope="col" key={key}>
                    <Link href={`/loans/${productFor[key].slug}`}>{productFor[key].name.replace(" Loan", "")}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lenders.map((lender) => (
                <tr key={lender.id}>
                  <th scope="row">
                    <span className="matrix-lender">
                      <BankLogo lender={logoFor(lender)} compact />
                      <span>{lender.name}<small>{lender.type}</small></span>
                    </span>
                  </th>
                  {PRODUCT_KEYS.map((key) => {
                    const { label, Icon } = STATUS[lender.products[key]];
                    return (
                      <td key={key} className={`status-${lender.products[key]}`}>
                        <Icon size={16} aria-hidden="true" /> <span>{label}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="matrix-key">
          <span className="status-yes"><Check size={15} aria-hidden="true" /> Offered publicly</span>
          <span className="status-verify"><CircleHelp size={15} aria-hidden="true" /> A route exists; we confirm the exact product for you</span>
          <span className="status-unknown"><Minus size={15} aria-hidden="true" /> Not publicly confirmed</span>
        </p>
      </section>

      <section className="section">
        <SectionIntro eyebrow="Lender notes" title="What each lender publishes" body="Highlights from each lender's own pages, with links so you can read the source." />
        <div className="lender-cards">
          {lenders.map((lender) => (
            <article className="lender-card" key={lender.id} style={{ "--bank-accent": lender.accent }}>
              <header>
                <BankLogo lender={logoFor(lender)} compact />
                <div>
                  <h3>{lender.name}</h3>
                  <small>{lender.type}</small>
                </div>
              </header>
              <ul>
                {lender.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {lender.sources.length > 0 && (
                <footer>
                  {lender.sources.map((url) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                      {new URL(url).hostname.replace(/^www\./, "")} <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ))}
                </footer>
              )}
            </article>
          ))}
        </div>
        <p className="disclaimer">
          Public criteria noted on {POLICY_DATE}; they are not a lender&apos;s internal credit policy and can change without
          notice. Final approval, rate and amount are always the lender&apos;s decision.
        </p>
        <div className="card-actions" style={{ marginTop: 20 }}>
          <Link className="primary-action" href="/eligibility-calculator">Check my eligibility <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
