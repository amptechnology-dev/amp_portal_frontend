"use client";
import { useState } from "react";

const questions = [
  [
    "What products and services does AMP Technology offer?",
    "We provide customized software, mobile app and website development, billing and inventory systems, solar rooftop and solar light solutions, thermal POS printers, waste collection e-carts and 10-litre dustbins.",
  ],
  [
    "Where is your office located?",
    "Our office is at Green Park, 33/A, Belghoria, Kolkata, West Bengal 700056.",
  ],
  [
    "What are your working hours?",
    "We are open daily from 9:00 AM to 9:00 PM.",
  ],
  [
    "How can I contact support or request a quote?",
    "Call or WhatsApp us at +91 8697972001, email amptechnologyoffice@gmail.com, or use the enquiry form in our contact section.",
  ],
  [
    "Do you offer ongoing support for your software?",
    "Yes. You can contact our team directly for technical troubleshooting and maintenance of any software or product we develop.",
  ],
  [
    "Are there job openings at AMP Technology?",
    "We hire periodically for roles such as Field Sales Executive, open to freshers and experienced candidates who have passed Class 12. Contact us to check current openings.",
  ],
];

export default function Faq() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="amp-faq">
      <style>{`
        .amp-faq {
          padding: 80px 20px;
          background: linear-gradient(135deg, #f0f4ff 0%, #fff7ed 100%);
        }
        .amp-faq-wrap {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 48px;
          align-items: start;
        }
        .amp-faq-badge {
          display: inline-block;
          padding: 6px 16px;
          border: 1.5px solid #f97316;
          border-radius: 100px;
          color: #f97316;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
        }
        .amp-faq h2 {
          margin: 16px 0;
          color: #1e3a8a;
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 800;
          line-height: 1.2;
        }
        .amp-faq-intro p { color: #64748b; line-height: 1.7; }
        .amp-faq-cta {
          display: inline-block;
          margin-top: 8px;
          padding: 12px 22px;
          border-radius: 8px;
          background: #d66c00;
          color: #fff;
          font-weight: 700;
          text-decoration: none;
        }
        .amp-faq-cta:hover { background: #bd5d00; color: #fff; }
        .amp-faq-list { display: grid; gap: 12px; }
        .amp-faq-item {
          overflow: hidden;
          background: #fff;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .amp-faq-item.open {
          border-color: #f97316;
          box-shadow: 0 10px 28px rgba(30, 80, 200, 0.10);
        }
        .amp-faq-item button {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 20px;
          border: 0;
          background: none;
          color: #1e3a8a;
          font-size: 16px;
          font-weight: 700;
          text-align: left;
          cursor: pointer;
        }
        .amp-faq-icon {
          flex-shrink: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #eff6ff;
          font-size: 20px;
          transition: transform 0.3s, background 0.3s;
        }
        .open .amp-faq-icon { background: #f97316; color: #fff; transform: rotate(45deg); }
        .amp-faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          visibility: hidden;
          transition: grid-template-rows 0.3s, visibility 0.3s;
        }
        .open .amp-faq-answer { grid-template-rows: 1fr; visibility: visible; }
        .amp-faq-answer > div { overflow: hidden; }
        .amp-faq-answer p {
          margin: 0;
          padding: 0 20px 20px;
          color: #64748b;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }
        @media (max-width: 800px) {
          .amp-faq { padding: 56px 16px; }
          .amp-faq-wrap { grid-template-columns: 1fr; gap: 28px; }
        }
      `}</style>

      <div className="amp-faq-wrap">
        <div className="amp-faq-intro">
          <span className="amp-faq-badge">FAQs</span>
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about our products, services and support.</p>
          <a
            className="amp-faq-cta"
            href="https://wa.me/918697972001"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask us on WhatsApp
          </a>
        </div>

        <div className="amp-faq-list">
          {questions.map(([question, answer], index) => (
            <div key={question} className={`amp-faq-item ${active === index ? "open" : ""}`}>
              <button
                type="button"
                onClick={() => setActive(active === index ? -1 : index)}
                aria-expanded={active === index}
              >
                <span>{question}</span>
                <span className="amp-faq-icon" aria-hidden="true">+</span>
              </button>
              <div className="amp-faq-answer">
                <div><p>{answer}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}