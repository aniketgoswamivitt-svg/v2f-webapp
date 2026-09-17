import Link from "next/link";
import { BadgeIndianRupee, LockKeyhole, Phone } from "lucide-react";
import LeadForm from "../../components/LeadForm";
import SectionIntro from "../../components/SectionIntro";
import { contact } from "../../data/site";

export const metadata = {
  title: "Sign In | V2F Future Finance"
};

export default function SignInPage() {
  return (
    <section className="section soft">
      <SectionIntro
        eyebrow="Customer access"
        title="Continue your V2F loan journey"
        body="Use the quick request flow while customer OTP and CRM login modules are connected."
        align="center"
      />
      <div className="two-column">
        <div className="feature-card">
          <LockKeyhole size={28} />
          <h3>Secure access flow</h3>
          <p>
            The brief calls for OTP-ready verification and consent-first lead
            handling. This page is ready to connect to that login experience.
          </p>
          <div className="card-actions" style={{ marginTop: 22 }}>
            <a className="primary-action" href={`tel:${contact.phone}`}>
              <Phone size={17} /> Talk to Expert
            </a>
            <Link className="outline-action" href="/apply-now">
              <BadgeIndianRupee size={17} /> Apply Now
            </Link>
          </div>
        </div>
        <LeadForm title="Request account help" showTiming />
      </div>
    </section>
  );
}
