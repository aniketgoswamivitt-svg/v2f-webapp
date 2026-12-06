import Link from "next/link";
import FaqList from "../../components/FaqList";
import SectionIntro from "../../components/SectionIntro";
import { faqs } from "../../data/site";

export const metadata = {
  title: "FAQ | V2F Future Finance"
};

export default function FAQPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="FAQ"
        title="Frequently asked questions"
        body="Find quick answers to the most common questions about V2F, eligibility and callback support."
        align="center"
      />
      <FaqList faqs={faqs} />
      <div className="section-intro center" style={{ marginTop: "40px" }}>
        <p>
          Still have questions? <Link href="/callback">Request a callback</Link> and our team will call you at a time that works.
        </p>
      </div>
    </section>
  );
}
