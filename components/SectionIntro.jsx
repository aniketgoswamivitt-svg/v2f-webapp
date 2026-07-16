export default function SectionIntro({ eyebrow, title, body, align = "left" }) {
  return (
    <div className={`section-intro ${align === "center" ? "center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {body && <p>{body}</p>}
    </div>
  );
}
