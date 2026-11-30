import { BookOpen, ArrowRight } from "lucide-react";
import SectionIntro from "../../components/SectionIntro";
import { blogPosts } from "../../data/site";

export const metadata = {
  title: "Blog | V2F Future Finance"
};

export default function BlogPage() {
  return (
    <section className="section">
      <SectionIntro
        eyebrow="Learning center"
        title="Loan clarity for high-intent customers"
        body="SEO-friendly topics that support comparison, eligibility and responsible borrowing."
      />
      <div className="grid three">
        {blogPosts.map((post) => (
          <article className="blog-card" key={post.slug}>
            <BookOpen size={24} />
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <span className="tag">Read guide <ArrowRight size={15} /></span>
          </article>
        ))}
      </div>
    </section>
  );
}
