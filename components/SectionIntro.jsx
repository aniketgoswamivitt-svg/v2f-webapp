// level 1 for the page title; sections inside a page use the default h2.
export default function SectionIntro({ eyebrow, title, body, align = "left", level = 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className={`section-intro ${align === "center" ? "center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading>{title}</Heading>
      {body && <p>{body}</p>}
    </div>
  );
}
