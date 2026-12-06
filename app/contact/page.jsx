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
        level={1}
        eyebrow="Contact"
        title="Talk to V2F"
        body="Use the lead form or contact the team directly for loan comparison and application support."
      />
      <div className="two-column">
        <div className="grid">
          <article className="feature-card"><span className="tool-icon call"><Phone size={24} /></span><h3>Phone</h3><p><a href={`tel:${contact.phone}`}>{contact.phone}</a><br /><a href={`tel:${contact.phone2}`}>{contact.phone2}</a></p></article>
          <article className="feature-card"><span className="tool-icon mail"><Mail size={24} /></span><h3>Email</h3><p><a href={`mailto:${contact.email}`}>{contact.email}</a><br /><a href={`mailto:${contact.secondaryEmail}`}>{contact.secondaryEmail}</a></p></article>
        </div>
        <LeadForm title="Request a callback" />
      </div>
    </section>
  );
}
