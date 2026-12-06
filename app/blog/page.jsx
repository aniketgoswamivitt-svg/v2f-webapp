import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "../../components/Icon";
import SectionIntro from "../../components/SectionIntro";
import { blogPosts } from "../../data/site";

export const metadata = {
  title: "Blog | V2F Future Finance"
};

export default function BlogPage() {
  return (
    <section className="section">
      <SectionIntro
        level={1}
        eyebrow="Learning center"
        title="Loan guides in plain words"
        body="Short, practical guides to comparing offers, checking eligibility and borrowing responsibly."
      />
      <div className="grid three">
        {blogPosts.map((post) => (
          <article className="blog-card" key={post.slug}>
            <span className="card-icon"><Icon name={post.icon} size={22} /></span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <Link className="tag" href={post.href}>{post.cta} <ArrowRight size={15} /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
