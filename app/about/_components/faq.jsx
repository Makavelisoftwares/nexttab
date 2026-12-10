"use client";

import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";

const faqs = [
  {
    q: "What makes NextTab different from other software companies?",
    a: "NextTab stands out due to our innovative approach, expert team, and commitment to delivering tailored solutions that drive real business value. We combine cutting-edge technology with deep industry insights.",
  },
  {
    q: "How does NextTab ensure the quality of its software?",
    a: "We maintain high standards through rigorous testing, code reviews, and continuous integration. Our team follows industry best practices to ensure every product we deliver is robust, secure, and scalable.",
  },
  {
    q: "What industries does NextTab serve?",
    a: "NextTab serves finance, healthcare, e-commerce, education, and more. Our versatile expertise allows us to adapt our solutions to the unique challenges of various sectors.",
  },
  {
    q: "How does NextTab approach project management?",
    a: "We employ agile methodologies — flexibility, transparency, and continuous delivery. This lets us adapt quickly to changing requirements and deliver value throughout the development process.",
  },
];

export function Faq() {
  return (
    <div className="max-w-3xl">
      <CollapsibleGroup type="single" hasDividers density="spacious">
        {faqs.map((faq) => (
          <Collapsible key={faq.q} value={faq.q} trigger={faq.q}>
            <p className="text-ink/70">{faq.a}</p>
          </Collapsible>
        ))}
      </CollapsibleGroup>
    </div>
  );
}
