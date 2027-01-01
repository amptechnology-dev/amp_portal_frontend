"use client";
import { useEffect, useRef, useState } from "react";
import styles from "../styles/faq.module.css";

const questions = [
  [
    "How do I install ClayAI?",
    "Send us your requirement through the contact section and our team will guide you through the setup process.",
  ],
  [
    "Is VAT included in the prices?",
    "Our team shares a clear quotation for every project, including applicable taxes and service details.",
  ],
  [
    "Can I add more users to a plan?",
    "Yes. We can scale users, modules and access levels based on your business workflow.",
  ],
  [
    "Can I share my login with a colleague?",
    "We recommend separate logins for better security, tracking and user-specific access control.",
  ],
  [
    "Do I get an invoice for ClayAI?",
    "Yes. AMP Technology provides proper billing documentation for confirmed services.",
  ],
];

export default function Faq() {
  const [active, setActive] = useState(-1);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--rotate-x", `${y * -5}deg`);
    event.currentTarget.style.setProperty("--rotate-y", `${x * 5}deg`);
  };

  const resetPointer = (event) => {
    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "50%");
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };

  return (
    <section ref={sectionRef} className={`${styles.faqSection} ${isVisible ? styles.visible : ""}`} id="faq">
      <style>{`
        .faqSection .faqIntro > *,
        .faqSection .questions > .question {
          opacity: 0;
        }
        .faqSection.visible .faqIntro .badge {
          animation: faq-heading-in 1s 0.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .faqSection.visible .faqIntro h2 {
          animation: faq-heading-in 1s 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .faqSection.visible .faqIntro p {
          animation: faq-heading-in 1s 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .faqSection.visible .questions .question:nth-child(1) {
          animation: faq-question-in 0.8s 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .faqSection.visible .questions .question:nth-child(2) {
          animation: faq-question-in 0.8s 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .faqSection.visible .questions .question:nth-child(3) {
          animation: faq-question-in 0.8s 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .faqSection.visible .questions .question:nth-child(4) {
          animation: faq-question-in 0.8s 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .faqSection.visible .questions .question:nth-child(5) {
          animation: faq-question-in 0.8s 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes faq-heading-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes faq-question-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .faqSection .faqIntro > *,
          .faqSection .questions > .question {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
      <div className={styles.faqLayout}>
        <div className={styles.faqIntro}>
          <span className={styles.badge}>FAQs</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            In the digital age, your voice on social media is your brand&apos;s
            heartbeat.
          </p>
        </div>

        <div className={styles.questions}>
          {questions.map(([question, answer], index) => (
            <div
              className={`${styles.question} ${active === index ? styles.open : ""}`}
              key={question}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetPointer}
            >
              <button
                type="button"
                onClick={() => setActive(active === index ? -1 : index)}
                aria-expanded={active === index}
              >
                <span>{question}</span>
                <b aria-hidden="true">{active === index ? "-" : "+"}</b>
              </button>
              {active === index && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}