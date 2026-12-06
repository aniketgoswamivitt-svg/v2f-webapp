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
        level={1}
        eyebrow="Customer access"
        title="Continue your V2F loan journey"
        body="Online accounts are coming soon. Until then, a V2F expert can pick up your application by phone."
        align="center"
      />
      <div className="two-column">
        <div className="feature-card">
          <LockKeyhole size={28} />
          <h3>Need help with your application?</h3>
          <p>
            Call us, or leave your details and we will call you back at the time
            you choose to update you on your loan.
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
