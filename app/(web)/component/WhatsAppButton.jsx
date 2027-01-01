import { FaWhatsapp } from "react-icons/fa";
import styles from "../styles/floatButton.module.css";

const FALLBACK_WHATSAPP = "918697972001";
const WHATSAPP_MESSAGE = "Hello AMP Technology, I would like to enquire about your services.";

function normalizePhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 11) return `91${digits.slice(1)}`;
  if (digits.length === 10) return `91${digits}`;
  return FALLBACK_WHATSAPP;
}

const whatsapp = normalizePhone(process.env.NEXT_PUBLIC_WHATSAPP || FALLBACK_WHATSAPP);
export const WHATSAPP_HREF = `https://wa.me/${whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function WhatsAppButton() {
  return (
    <a
      className={styles.float}
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with AMP Technology on WhatsApp"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp className={styles.myFloat} aria-hidden="true" />
      <span className={styles.tooltip}>WhatsApp</span>
    </a>
  );
}