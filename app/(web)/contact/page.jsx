"use client";
import { useEffect, useRef, useState } from "react";
import styles from "../styles/contact.module.css";

const address = "Green Park, 33/A, Belghoria, Kolkata, West Bengal 700056";
const email = "amptechnologyoffice@gmail.com";
const phone = "+91 8697972001";

export default function ContactSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState(null);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus("sending");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <section ref={sectionRef} className={`${styles.contact} ${isVisible ? styles.visible : ""}`} id="contact">
      <style>{`
        .contact.visible .contactContent > h2,
        .contact.visible .contactContent > .intro,
        .contact.visible .infoGrid > div,
        .contact.visible .mapCard,
        .contact.visible .formCard {
          opacity: 0;
          transform: translateY(30px);
        }
        .contact.visible .contactContent > h2 {
          animation: contact-heading-in 1s 0.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .contact.visible .contactContent > .intro {
          animation: contact-heading-in 1s 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .contact.visible .infoGrid > div:nth-child(1) {
          animation: contact-card-in 1s 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .contact.visible .infoGrid > div:nth-child(2) {
          animation: contact-card-in 1s 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .contact.visible .mapCard {
          animation: contact-card-in 1s 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .contact.visible .formCard {
          animation: contact-card-in 1s 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes contact-heading-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes contact-card-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .contact .contactContent > h2,
          .contact .contactContent > .intro,
          .contact .infoGrid > div,
          .contact .mapCard,
          .contact .formCard {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
      <div className={styles.contactLayout}>
        <div className={styles.contactContent}>
          <h2>Get in Touch</h2>
          <p className={styles.intro}>
            Get in touch with us using the contact form below. Our team will
            respond to your inquiries promptly.
          </p>

          <div className={styles.infoGrid}>
            <div>
              <h3>Address</h3>
              <p>{address}</p>
            </div>

            <div>
              <h3>Contact</h3>
              <a href={`mailto:${email}`}>{email}</a>
              <a href="tel:+918697972001">{phone}</a>
            </div>
          </div>
        </div>

        <div className={styles.mapCard}>
          <iframe
            title="AMP Technology location"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className={`${styles.formCard} ${isVisible ? styles.visible : ""}`}>
          <h3>Send Us A Message</h3>
          <form onSubmit={handleSubmit} className={styles.contactForm}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your Message"
                rows={5}
              />
            </div>
            <button type="submit" className={styles.submitBtn} disabled={submitStatus === "sending"}>
              {submitStatus === "sending" ? "Sending..." : "Send Message"}
            </button>
            {submitStatus === "success" && <p className={styles.successMsg}>Message sent successfully!</p>}
            {submitStatus === "error" && <p className={styles.errorMsg}>Failed to send message. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}