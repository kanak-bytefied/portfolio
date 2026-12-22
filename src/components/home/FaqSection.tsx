"use client";

import { useState, useCallback } from "react";

const FAQ_ITEMS: Array<{ q: string; strong: boolean; a: string }> = [
  {
    q: "How can I start a project with Design Monks?",
    strong: true,
    a: "Starting a project with us is simple. Just reach out through our contact form or email, and share a brief about your needs. We’ll schedule a call to understand your goals, discuss the scope, and recommend the right approach tailored to your product or brand.",
  },
  {
    q: "Why is Design Monks different?",
    strong: false,
    a: "The team Design Monks prioritizes a perfect mix of creativity, client-focused strategy, and deep industry insights. We consistently deliver high-quality UI/UX design across branding, product design, and web design. Our collaborative process ensures designs align with your goals to help your brand grow and succeed. This is definitely a unique process that makes us different from others.",
  },
  {
    q: "How Long Does a Design Project Take?",
    strong: true,
    a: "Most projects take 2 to 12 weeks. A focused MVP or landing page usually takes 2 to 4 weeks, while a full product design with research and usability testing takes 6 to 12 weeks. We share a clear timeline after a short call about your scope.",
  },
  {
    q: "Is Design Monks a start-up-friendly agency?",
    strong: false,
    a: "Yes, Design Monks is a start-up-friendly agency. We understand the unique challenges start-ups face and offer affordable and flexible design solutions that fit your budget and needs. Our team is committed to helping your start-up build a strong brand and user-friendly digital presence from the ground up.",
  },
  {
    q: "What design tools do you use?",
    strong: false,
    a: "We use different industry-leading tools. For pixel-perfect UI/UX and Web designs, we swear by Figma and Figjam. When it comes to crafting visually stunning branding and product designs, our go-to is the Adobe suite, which includes Photoshop, Illustrator, and After Effects. And for seamless project documentation? Notion’s got our back. All are aimed at delivering top-quality results.",
  },
  {
    q: "Do you provide UX audits or redesigns for existing products?",
    strong: true,
    a: "Yes, we offer detailed UX audits as well as full redesign services. Whether your product needs usability improvements or a visual refresh, we analyze existing flows, identify issues, and create strategic design solutions. We manage everything to boost the user experience and performance of your platform.",
  },
];

const ICON_PATH =
  "M20.031 9.67655L12.531 17.1765C12.4614 17.2463 12.3787 17.3016 12.2876 17.3393C12.1966 17.3771 12.099 17.3965 12.0004 17.3965C11.9019 17.3965 11.8043 17.3771 11.7132 17.3393C11.6222 17.3016 11.5394 17.2463 11.4698 17.1765L3.96979 9.67655C3.82906 9.53582 3.75 9.34495 3.75 9.14592C3.75 8.9469 3.82906 8.75603 3.96979 8.6153C4.11052 8.47457 4.30139 8.39551 4.50042 8.39551C4.69944 8.39551 4.89031 8.47457 5.03104 8.6153L12.0004 15.5856L18.9698 8.6153C19.0395 8.54562 19.1222 8.49034 19.2132 8.45263C19.3043 8.41492 19.4019 8.39551 19.5004 8.39551C19.599 8.39551 19.6965 8.41492 19.7876 8.45263C19.8786 8.49034 19.9614 8.54562 20.031 8.6153C20.1007 8.68498 20.156 8.76771 20.1937 8.85875C20.2314 8.9498 20.2508 9.04738 20.2508 9.14592C20.2508 9.24447 20.2314 9.34205 20.1937 9.4331C20.156 9.52414 20.1007 9.60687 20.031 9.67655Z";

export default function FaqSection({ id = "faq" }: { id?: string }) {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = useCallback((index: number) => {
    setOpen((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section id={id} className="dm-faq-section" aria-labelledby="dm-faq-heading">
      <div className="dm-faq-wrapper">
        <div className="dm-faq-tag-wrapper">
          <div className="dm-faq-tag">Frequently Asked Questions</div>
        </div>
        <h2 id="dm-faq-heading" className="dm-faq-heading">
          FAQ
        </h2>
        <div className="dm-faq-card-wapper">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="dm-faq-qa-wrap"
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-controls={`dm-faq-panel-${i}`}
                aria-labelledby={`dm-faq-question-${i}`}
                onClick={() => toggle(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(i);
                  }
                }}
              >
                <div className="dm-faq-q-block">
                  <h3
                    id={`dm-faq-question-${i}`}
                    className="dm-faq-question"
                  >
                    {item.strong ? <strong>{item.q}</strong> : item.q}
                  </h3>
                  <div className="dm-faq-q-icon-wrap">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                      className={`dm-faq-icon ${isOpen ? "dm-faq-icon-open" : ""}`}
                    >
                      <path d={ICON_PATH} fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <div
                  id={`dm-faq-panel-${i}`}
                  role="region"
                  aria-hidden={!isOpen}
                  className="dm-faq-ans-block"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="dm-faq-ans-inner">
                    <div className="dm-faq-gap"></div>
                    <p className="dm-faq-answer">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
