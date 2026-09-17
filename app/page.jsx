import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  BarChart3,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  House,
  Landmark,
  Repeat2,
  ShieldCheck,
  TimerReset
} from "lucide-react";
import EligibilityCalculator from "../components/EligibilityCalculator";
import SectionIntro from "../components/SectionIntro";
import StatStrip from "../components/StatStrip";
import {
  faqs,
  features,
  lenderLogos,
  productTiles,
  testimonials,
  trustItems
} from "../data/site";

const iconMap = {
  BadgeIndianRupee,
  BriefcaseBusiness,
  Calculator,
  CreditCard,
  House,
  Landmark,
  Repeat2,
  ShieldCheck
};

export default function HomePage() {
  return (
    <>
      <section className="hero marketplace-hero">
        <div className="hero-copy">
          <span className="eyebrow"><Landmark size={15} /> Loan comparison platform</span>
          <h1>India's trusted platform for loans, cards and financial decisions</h1>
          <p>
            V2F Future Finance helps customers compare lender routes, estimate
            eligibility, plan EMI and connect with a loan expert before applying.
          </p>
          <div className="hero-benefits">
            <span><CheckCircle2 size={18} /> One stop financial solutions</span>
            <span><TimerReset size={18} /> Quick, guided and hassle free</span>
          </div>
          <div className="hero-actions">
            <Link className="primary-action" href="/apply-now">
              Check My Offer <ArrowRight size={18} />
            </Link>
            <Link className="outline-action" href="/compare-loans">
              Compare Loans
            </Link>
          </div>
        </div>

        <div className="offer-visual" aria-label="Lender comparison preview">
          <div className="offer-preview">
            <div className="offer-preview-header">
              <span>Popular lender routes</span>
              <strong>9.99% onward</strong>
            </div>
            <div className="offer-bank-list">
              {lenderLogos.slice(0, 4).map((lender) => (
                <div className="offer-bank-row" key={lender.name}>
                  <span className="lender-mark compact" style={{ "--brand": lender.color, "--accent": lender.accent }}>
                    {lender.mark}
                  </span>
                  <div>
                    <strong>{lender.name}</strong>
                    <span>Personal loan route available</span>
                  </div>
                  <Link href="/apply-now">Apply</Link>
                </div>
              ))}
            </div>
            <div className="offer-preview-footer">
              <span>Compare rate, tenure, fees and fit before applying.</span>
              <Link href="/compare-loans">Compare offers <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="section-heading-row">
          <h2>Loans and Cards</h2>
          <Link href="/compare-loans">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {productTiles.map((item) => {
            const Icon = iconMap[item.icon] ?? BadgeIndianRupee;
            return (
              <Link key={item.title} href={item.href} className={`product-tile tone-${item.tone}`}>
                <span className="offer-ribbon">{item.badge}</span>
                <span className="product-icon"><Icon size={31} /></span>
                <strong>{item.title}</strong>
              </Link>
            );
          })}
        </div>
      </section>

      <StatStrip />

      <section className="section">
        <div className="two-column">
          <SectionIntro
            eyebrow="Instant pre-check"
            title="Know your comfort before applying"
            body="Estimate loan capacity using monthly income and existing obligations, then send the same details to the V2F team for lender matching."
          />
          <EligibilityCalculator compact />
        </div>
      </section>

      <section className="section soft">
        <SectionIntro
          eyebrow="Partner coverage"
          title="Recognizable lenders in one comparison universe"
          body="V2F can keep bank policy rules configurable while customers see familiar names and clear next steps."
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

      <section className="section">
        <SectionIntro
          eyebrow="Platform features"
          title="Built around the real loan journey"
          body="V2F brings lender recommendation, eligibility guidance, document checklist, WhatsApp handoff, CRM visibility and call booking into one flow."
        />
        <div className="grid three">
          {features.slice(0, 6).map((feature, index) => {
            const icons = [Landmark, BarChart3, FileCheck2, TimerReset, ShieldCheck, BadgeIndianRupee];
            const Icon = icons[index];
            return (
              <article className="feature-card" key={feature.title}>
                <Icon size={24} />
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section trust-band">
        <SectionIntro
          eyebrow="Trust"
          title="Consent-first, transparent and secure"
          body="Clear comparison messaging, consent capture and secure lead handling keep the experience professional from first click to callback."
        />
        <div className="trust-list">
          {trustItems.map((item) => (
            <span key={item}><ShieldCheck size={18} /> {item}</span>
          ))}
        </div>
      </section>

      <section className="section soft">
        <SectionIntro
          eyebrow="Customer voice"
          title="Professional support without guesswork"
          align="center"
        />
        <div className="grid three">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <p>"{item.quote}"</p>
              <strong>{item.name}</strong>
              <span>{item.meta}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionIntro eyebrow="FAQ" title="Common loan questions" />
        <div className="grid two">
          {faqs.map((faq) => (
            <article className="faq-card" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
