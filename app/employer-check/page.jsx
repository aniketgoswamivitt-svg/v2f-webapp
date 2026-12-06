import EmployerCheck from "../../components/EmployerCheck";
import SectionIntro from "../../components/SectionIntro";

export const metadata = {
  title: "Employer Check | V2F Future Finance",
  description: "Search your company to see how banks and NBFCs categorise it for personal loans."
};

export default function EmployerCheckPage() {
  return (
    <section className="section soft">
      <SectionIntro
        level={1}
        eyebrow="Employer check"
        title="How do lenders rate your company?"
        body="Banks and NBFCs sort employers into categories that decide your rate and loan amount. Search yours to see where you stand."
        align="center"
      />
      <div className="employer-page">
        <EmployerCheck />
      </div>
    </section>
  );
}
