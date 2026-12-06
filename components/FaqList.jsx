import { ChevronDown, CircleHelp } from "lucide-react";

// Questions open one at a time on tap, so the list stays short and scannable.
export default function FaqList({ faqs }) {
  return (
    <div className="faq-list">
      {faqs.map((faq, index) => (
        <details className="faq-item" key={faq.question} open={index === 0}>
          <summary>
            <span className="faq-icon"><CircleHelp size={18} aria-hidden="true" /></span>
            <span className="faq-question">{faq.question}</span>
            <ChevronDown className="faq-chevron" size={20} aria-hidden="true" />
          </summary>
          <p className="faq-answer">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
