"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "../styles/floatingMenu.module.css";

const items = [
  { label: "Solar", href: "/#solar-rooftop", image: "/menuIcon1.png", enquiryHref: "/#solar-rooftop" },
  { label: "SWM Solutions", href: "/#swm-solutions", image: "/menuIcon2.png", enquiryHref: "/#swm-solutions" },
  { label: "Thermal Printer", href: "/#thermal-printer", image: "/menuIcon3.png", enquiryHref: "/#thermal-printer" },
  { label: "E-Cart", href: "/#e-cart-services", image: "/menuIcon4.png", enquiryHref: "/#e-cart-services" },
  { label: "Sanitary Vending Machine", href: "/#sanitary-vending", image: "/menuIcon5.png", enquiryHref: "/#sanitary-vending" },
];

export default function FloatingMenu() {
  const [active, setActive] = useState(null);

  const handlePointerMove = (event, index) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
    event.currentTarget.style.setProperty("--pointer-x", `${x}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${y}px`);
    setActive(index);
  };

  const resetPointer = (event) => {
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
    setActive(null);
  };

  return (
    <nav className={styles.rail} aria-label="Quick navigation">
      {items.map(({ label, href, image, enquiryHref }, index) => (
        <Link
          className={`${styles.item} ${active === index ? styles.active : ""}`}
          href={href}
          key={label}
          aria-label={label}
          onPointerEnter={() => setActive(index)}
          onPointerMove={(event) => handlePointerMove(event, index)}
          onPointerLeave={resetPointer}
          onFocus={() => setActive(index)}
          onBlur={() => setActive(null)}
        >
          <span className={styles.icon}>
            <Image
              src={image}
              alt={label}
              width={28}
              height={28}
              style={{ objectFit: "contain" }}
            />
          </span>
          <div className={styles.labelContainer}>
            <span className={styles.label}>{label.toUpperCase()}</span>
            <Link className={styles.enquiryButton} href={enquiryHref}>
              Enquiry
            </Link>
          </div>
        </Link>
      ))}
    </nav>
  );
}