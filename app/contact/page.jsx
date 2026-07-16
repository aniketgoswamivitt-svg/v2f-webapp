import { Mail, Phone } from "lucide-react";
import LeadForm from "../../components/LeadForm";
import SectionIntro from "../../components/SectionIntro";
import { contact } from "../../data/site";

export const metadata = {
  title: "Contact | V2F Future Finance"
};

export default function ContactPage() {
  return (
    <section className="section soft">
      <SectionIntro
        eyebrow="Contact"
        title="Talk to V2F"
        body="Use the lead form or contact the team directly for loan comparison and application support."
      />
      <div className="two-column">
        <div className="grid">
          <article className="feature-card"><Phone size={24} /><h3>Phone</h3><p><a href={`tel:${contact.phone}`}>{contact.phone}</a></p></article>
          <article className="feature-card"><Mail size={24} /><h3>Email</h3><p><a href={`mailto:${contact.email}`}>{contact.email}</a><br /><a href={`mailto:${contact.secondaryEmail}`}>{contact.secondaryEmail}</a></p></article>
        </div>
        <LeadForm title="Request a callback" />
      </div>
    </section>
  );
}
