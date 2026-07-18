import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Calculator, FileCheck2, Landmark, ShieldCheck, Sparkles } from "lucide-react";
import EligibilityCalculator from "../components/EligibilityCalculator";
import SectionIntro from "../components/SectionIntro";
import StatStrip from "../components/StatStrip";
import { faqs, features, partners, trustItems } from "../data/site";

const homeCards = [
  { title: "FAQ", body: "Find answers to common questions", icon: Sparkles, href: "/faq" },
  { title: "EMI Calculator", body: "Calculate EMI instantly", icon: Calculator, href: "/emi-calculator" },
  { title: "Eligibility", body: "Check loan eligibility", icon: Building2, href: "/eligibility-calculator" },
  { title: "Banks", body: "Explore our lender partners", icon: Landmark, href: "/partner-banks" },
  { title: "Contact", body: "Talk to the V2F team", icon: BadgeCheck, href: "/contact" },
  { title: "Callback", body: "Request a callback slot", icon: Sparkles, href: "/callback" }
];

export default function HomePage() {
  const featureIcons = [Sparkles, FileCheck2, BadgeCheck];

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={15} /> Loan DSA comparison platform</span>
          <h1>V2F Future Finance</h1>
          <p>
            Compare personal loan offers, estimate eligibility and move toward a
            best-fit approval path across leading banks and NBFCs.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" href="/apply-now">
              Check My Offer <ArrowRight size={18} />
            </Link>
            <Link className="ghost-action" href="/faq">
              FAQ
            </Link>
          </div>
        </div>
        <div className="hero-panel" aria-label="Quick action cards">
          <div className="grid three home-card-grid">
            {homeCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.title} href={card.href} className="offer-ticket home-card">
                  <span className="ticket-icon"><Icon size={22} /></span>
                  <div>
                    <strong>{card.title}</strong>
                    <span>{card.body}</span>
                  </div>
                  <span className="rate-pill">Explore</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <StatStrip />

      <section className="section">
        <div className="two-column">
          <SectionIntro
            eyebrow="Instant pre-check"
            title="Know your loan comfort before applying"
            body="The eligibility estimate now uses the updated V2F rule: monthly salary x 70% divided by 2000, shown as estimated loan eligibility in lakhs."
          />
          <EligibilityCalculator compact />
        </div>
      </section>

      <section className="section soft">
        <SectionIntro
          eyebrow="Service features"
          title="Built around the real loan journey"
          body="V2F can combine comparison, guided documentation, lender-fit recommendations and human callback support."
          align="center"
        />
        <div className="grid three">
          {features.map((feature, index) => {
            const Icon = featureIcons[index % featureIcons.length];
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

      <section className="section">
        <SectionIntro
          eyebrow="Partner coverage"
          title="Compare leading banks and NBFCs"
          body="The product brief names major lending partners and asks lender rules to remain configurable as policies change."
        />
        <div className="partner-cloud">
          {partners.map((partner) => <span key={partner}>{partner}</span>)}
        </div>
      </section>

      <section className="section dark">
        <SectionIntro
          eyebrow="Trust"
          title="A secure, consent-first application experience"
          body="The site is structured for transparent comparison, secure lead storage, OTP-ready verification and clear customer consent."
        />
        <div className="grid three">
          {trustItems.map((item) => (
            <div className="trust-card" key={item}>
              <ShieldCheck size={23} />
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionIntro eyebrow="FAQ" title="Common loan questions" />
        <div className="grid three">
          {faqs.map((faq) => (
            <article className="feature-card" key={faq.question}>
              <Building2 size={23} />
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
