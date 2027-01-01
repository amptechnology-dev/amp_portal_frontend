"use client";
import { useState } from "react";
import styles from "../styles/contact.module.css";

export default function MessageForm() {
  const [sent, setSent] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };
  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.formRow}>
        <label>Name<input name="name" required placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
      </div>
      <div className={styles.formRow}>
        <label>Phone<input name="phone" required placeholder="Your phone number" /></label>
        <label>Subject<input name="subject" required placeholder="How can we help?" /></label>
      </div>
      <label>Message<textarea name="message" required rows="6" placeholder="Tell us about your requirement" /></label>
      <button type="submit">Send Message <span aria-hidden="true">→</span></button>
      {sent && <p className={styles.success}>Thanks. Your message has been recorded for follow-up.</p>}
    </form>
  );
}
