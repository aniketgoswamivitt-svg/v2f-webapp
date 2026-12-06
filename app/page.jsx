import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CheckCircle2,
  House,
  Landmark,
  Quote,
  Repeat2,
  ShieldCheck,
  TimerReset
} from "lucide-react";
import EligibilityCalculator from "../components/EligibilityCalculator";
import EmployerCheck from "../components/EmployerCheck";
import FaqList from "../components/FaqList";
import Icon from "../components/Icon";
import BankLogo from "../components/BankLogo";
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
  Building2,
  Calculator,
  House,
  Landmark,
  Repeat2,
  ShieldCheck
};

export default function HomePage() {
  return (
    <>
      <section className="hero marketplace-hero">
        <div className="hero-glow" aria-hidden="true">
          <span className="glow glow-orange" data-parallax="-0.25" />
          <span className="glow glow-navy" data-parallax="-0.14" />
          <span className="glow glow-mint" data-parallax="0.12" />
        </div>
        <div className="hero-copy">
          <h1>
            Find the right loan for
            <span>your next step.</span>
          </h1>
          <p>
            Compare personal loan offers from leading banks and NBFCs, understand
            your EMI and apply through a guided V2F process.
          </p>
          <div className="hero-benefits">
            <span><CheckCircle2 size={18} /> Compare multiple lenders</span>
            <span><TimerReset size={18} /> Clear, guided application</span>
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

        <div className="offer-visual" aria-label="Lender comparison preview" data-parallax="0.06">
          <div className="offer-preview">
            <div className="offer-preview-header">
              <div>
                <span>Personal loan marketplace</span>
                <strong>Offers from leading lenders</strong>
              </div>
              <em>Rates from 9.99% p.a.</em>
            </div>
            <div className="offer-bank-list">
              {lenderLogos.slice(0, 4).map((lender) => (
                <div className="offer-bank-row" key={lender.name}>
                  <BankLogo lender={lender} compact />
                  <div>
                    <strong>{lender.name}</strong>
                    <span>Personal loan offers</span>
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
            const TileIcon = iconMap[item.icon] ?? BadgeIndianRupee;
            return (
              <Link key={item.title} href={item.href} className={`product-tile tone-${item.tone}`}>
                <span className="product-icon"><TileIcon size={31} /></span>
                <strong>{item.title}</strong>
                <small>{item.badge}</small>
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
            body="Estimate how much you can borrow from your monthly income and existing EMIs, then ask a V2F expert to match you with lenders."
          />
          <EligibilityCalculator compact />
        </div>
      </section>

      <section className="section soft">
        <div className="two-column">
          <SectionIntro
            eyebrow="Employer check"
            title="Your company decides more than you think"
            body="Lenders sort employers into categories that set your interest rate and loan amount. Search your company to see how each lender rates it."
          />
          <EmployerCheck compact />
        </div>
      </section>

      <section className="section soft">
        <SectionIntro
          eyebrow="Partner coverage"
          title="Banks and NBFCs you already know"
          body="Compare offers from well-known lenders side by side, with a V2F expert to explain each one."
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

      <section className="section">
        <SectionIntro
          eyebrow="Platform features"
          title="Built around the real loan journey"
          body="From your first eligibility check to the lender's decision, every step is explained before you take it."
        />
        <div className="grid three">
          {features.slice(0, 6).map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="card-icon"><Icon name={feature.icon} size={22} /></span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section trust-band">
        <span className="band-glow" aria-hidden="true" data-parallax="-0.35" />
        <SectionIntro
          eyebrow="Trust"
          title="Consent-first, transparent and secure"
          body="We call only when you ask us to, explain every offer in plain words and use your details only to find you a loan."
        />
        <div className="trust-list">
          {trustItems.map((item) => (
            <span key={item.label}><Icon name={item.icon} size={18} /> {item.label}</span>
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
              <Quote className="quote-icon" size={28} aria-hidden="true" />
              <p>{item.quote}</p>
              <strong>{item.name}</strong>
              <span>{item.meta}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionIntro eyebrow="FAQ" title="Common loan questions" />
        <FaqList faqs={faqs} />
      </section>
    </>
  );
}
