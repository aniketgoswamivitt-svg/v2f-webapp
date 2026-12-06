import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, FileText, Phone } from "lucide-react";
import BankLogo from "./BankLogo";
import SectionIntro from "./SectionIntro";
import ToolIcon from "./ToolIcon";
import { contact } from "../data/site";
import { POLICY_DATE, lenderLogos, lenders } from "../data/lenders";

// One loan product: who it's for, what lenders check, how the amount is worked out,
// documents, and which of our lenders offer it (content from data/products.js).
export default function ProductPage({ product }) {
  const offering = lenders.filter((lender) => lender.products[product.key] === "yes");
  const toConfirm = lenders.filter((lender) => lender.products[product.key] === "verify");
  const logoFor = (lender) => lenderLogos.find((item) => item.name === lender.name);
  const business = product.key === "business";

  return (
    <>
      <section className="section soft product-hero">
        <div className="product-hero-icon"><ToolIcon name={product.tool} size={88} /></div>
        <SectionIntro level={1} eyebrow={product.short} title={product.name} body={product.intro} />
        <div className="card-actions">
          <Link className="primary-action" href={product.cta.href}>{product.cta.label} <ArrowRight size={18} /></Link>
          <a className="outline-action" href={`tel:${contact.phone}`}><Phone size={17} /> Call an expert</a>
        </div>
      </section>

      <section className="section product-body">
        <div className="product-columns">
          <article className="feature-card">
            <h2 className="card-heading"><CheckCircle2 size={22} aria-hidden="true" /> What lenders check</h2>
            <ul className="icon-list check-list">
              {product.checks.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article className="feature-card">
            <h2 className="card-heading"><Calculator size={22} aria-hidden="true" /> How the amount is worked out</h2>
            <p>{product.amount}</p>
            {product.key === "personal" || product.key === "home" || product.key === "lap" ? (
              <Link className="tag" href="/eligibility-calculator">Try the eligibility check <ArrowRight size={15} /></Link>
            ) : (
              <Link className="tag" href="/emi-calculator">Work out the EMI <ArrowRight size={15} /></Link>
            )}
          </article>
        </div>

        <h2 className="product-subhead"><FileText size={22} aria-hidden="true" /> Documents to keep ready</h2>
        <div className="product-columns">
          <article className="feature-card">
            <h3>{business ? "Promoters and guarantors" : "Salaried"}</h3>
            <ul className="icon-list doc-list">{product.documents.salaried.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="feature-card">
            <h3>{business ? "The business" : "Self-employed"}</h3>
            <ul className="icon-list doc-list">{product.documents.selfEmployed.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        </div>

        <h2 className="product-subhead">Lenders for this loan</h2>
        <div className="logo-grid product-lenders">
          {offering.map((lender) => (
            <article className="lender-logo-card" style={{ "--bank-accent": lender.accent }} key={lender.id}>
              <BankLogo lender={logoFor(lender)} />
              <span className="lender-caption">{lender.name}</span>
            </article>
          ))}
        </div>
        {toConfirm.length > 0 && (
          <p className="employer-hint product-confirm">
            Also possible, to be confirmed for your city and profile: {toConfirm.map((lender) => lender.name).join(", ")}.
          </p>
        )}
        <p className="disclaimer">
          <CheckCircle2 size={16} />
          Based on lenders&apos; public information as of {POLICY_DATE}. Final eligibility, rate and amount are decided by the
          lender after its own checks.
        </p>
      </section>
    </>
  );
}
