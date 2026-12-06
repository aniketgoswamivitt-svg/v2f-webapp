import { ClipboardCheck, Handshake, Shield } from "lucide-react";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "About | V2F Future Finance"
};

export default function AboutPage() {
  return (
    <section className="section">
      <SectionIntro
        level={1}
        eyebrow="About V2F"
        title="A modern DSA experience for loan comparison"
        body="Vitt Future Finance helps customers compare multiple offers and pursue the best approval route with transparent assistance."
      />
      <div className="grid three">
        <article className="feature-card"><Handshake size={25} /><h3>Customer-first comparison</h3><p>Compare banks and NBFCs with clarity around fit, process and next action.</p></article>
        <article className="feature-card"><ClipboardCheck size={25} /><h3>Guided operations</h3><p>Use profile review, lender recommendation and document guidance to reduce manual friction.</p></article>
        <article className="feature-card"><Shield size={25} /><h3>Trust by design</h3><p>Consent, security and transparent communication are core to the application path.</p></article>
      </div>
    </section>
  );
}
