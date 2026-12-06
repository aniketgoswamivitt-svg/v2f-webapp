import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Quote,
  ChevronRight
} from "lucide-react";
import EligibilityCalculator from "../components/EligibilityCalculator";
import EmployerCheck from "../components/EmployerCheck";
import FaqList from "../components/FaqList";
import Icon from "../components/Icon";
import ToolIcon from "../components/ToolIcon";
import BankLogo from "../components/BankLogo";
import SectionIntro from "../components/SectionIntro";
import StatStrip from "../components/StatStrip";
import { initialsOf } from "../data/lenders";
import {
  faqs,
  features,
  lenderLogos,
  productTiles,
  testimonials,
  trustItems
} from "../data/site";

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
          <h1>Compare personal loans from 16+ banks and NBFCs</h1>
          <p className="hero-lede">
            Check your eligibility, see your EMI and apply with one V2F loan expert
            guiding every step.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" href="/eligibility-calculator">
              Check my eligibility <ArrowRight size={18} />
            </Link>
            <Link className="outline-action" href="/apply-now">
              Apply now
            </Link>
          </div>
          <ul className="hero-points">
            <li><CheckCircle2 size={18} aria-hidden="true" /> Instant eligibility estimate</li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> Rates from 9.99% p.a.</li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> One expert, start to finish</li>
          </ul>
        </div>

        <div className="hero-tools" aria-labelledby="hero-tools-title" data-parallax="0.04">
          <div className="hero-tools-head">
            <h2 id="hero-tools-title">Loans and tools</h2>
            <Link href="/compare-loans">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-tool-grid">
            {productTiles.map((item) => (
              <Link key={item.title} href={item.href} className={`product-tile hero-tile tone-${item.tone}`}>
                <span className="product-icon"><ToolIcon name={item.tool} size={42} /></span>
                <strong>{item.title}</strong>
                <small>{item.badge}</small>
              </Link>
            ))}
          </div>
        </div>

        <div className="hero-banks">
          <p className="hero-banks-label">Compare offers from 16+ banks and NBFCs, including</p>
          <div className="bank-marquee">
            {[0, 1].map((copy) => (
              <ul className="bank-track" key={copy} aria-hidden={copy === 1 || undefined}>
                {lenderLogos.map((lender) => (
                  <li className="bank-chip" key={lender.name} style={{ "--bank-accent": lender.accent }}>
                    {lender.logo ? (
                      <img src={lender.logo} alt="" loading="lazy" />
                    ) : (
                      <b className="bank-initials">{initialsOf(lender.name)}</b>
                    )}
                    <span>{lender.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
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
              <span className="card-icon"><ToolIcon name={feature.tool} size={40} /></span>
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
