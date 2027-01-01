"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/development.module.css";

const announcements = [
  "Website Development",
  "Mobile App Development",
  "Software Solutions",
  "E-commerce Setup",
  "Maintenance Support",
  "Solar Setup",
  "SWM Solutions",
  "Thermal Printer",
  "Sanitary Vending Machine",
  "E-Cart Services",
];

const announcementLoop = Array.from({ length: 4 }, () => announcements).flat();

const AnnouncementRow = ({ reverse = false }) => (
  <div className={styles.announcementBar} aria-label="Product highlights">
    <div className={styles.announcementViewport}>
      <div className={`${styles.announcementTrack} ${reverse ? styles.reverse : ""}`}>
        {announcementLoop.map((announcement, index) => (
          <span className={styles.announcementItem} key={`${announcement}-${index}`}>
            <span className={styles.announcementIcon} aria-hidden="true">
              {index % 4 === 0 ? "\u2665" : index % 4 === 1 ? "\u25cf" : index % 4 === 2 ? "\u2605" : "\u25c6"}
            </span>
            {announcement}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ProductBadge = () => <span className={styles.productBadge}>Products</span>;

const DevelopmentSection = () => {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
  <section ref={sectionRef} className={`${styles.development} ${isVisible ? styles.isVisible : ""}`} id="development">
    <div className={styles.trustedBlock}>
      
      <AnnouncementRow />
      <AnnouncementRow reverse />
    </div>

    <div className={styles.developmentContent}>
      <article className={styles.developmentRow}>
        <div className={styles.copyBlock}>
          <ProductBadge />
          <h2>Websites And Applications</h2>
          <p>
            Build a powerful online presence with custom-designed websites
            tailored to your brand, business goals, and customers.
          </p>
          <ul>
            <li>Fully customizable designs</li>
            <li>Mobile &amp; tablet responsive</li>
            <li>Fast &amp; SEO-friendly</li>
            <li>Easy content management</li>
            <li>Secure &amp; scalable</li>
          </ul>
          <Link href="#contact" className={styles.enquiryButton}>Enquiry</Link>
        </div>
        <div className={styles.artwork}>
          <Image className={styles.backgroundArt} src="/bgimage2.png" alt="Abstract website background" fill sizes="(max-width: 800px) 90vw, 38vw" />
          <div className={styles.codeArt}>
            <Image src="/codeimage2.png" alt="Website development code" fill sizes="(max-width: 800px) 70vw, 30vw" />
          </div>
        </div>
      </article>

      <article className={`${styles.developmentRow} ${styles.mobileRow}`}>
        <div className={styles.artwork}>
          <Image className={styles.backgroundArt} src="/bgimage3.png" alt="Abstract mobile app background" fill sizes="(max-width: 800px) 90vw, 38vw" />
          <div className={styles.codeArt}>
            <Image src="/codeimage3.png" alt="Mobile app development code" fill sizes="(max-width: 800px) 70vw, 30vw" />
          </div>
        </div>
        <div className={styles.copyBlock}>
          <ProductBadge />
          <h2>Mobile Apps</h2>
          <div className={styles.stats}>
            <div>
              <strong>#1</strong>
              <b>Custom Built</b>
              <p>Create an app that works exactly the way your business needs. From UI/UX to features and functionality, everything can be customized.</p>
            </div>
            <div>
              <strong>100%</strong>
              <b>Scalable Solutions</b>
              <p>Launch with the features you need today and easily add more as your business grows.</p>
            </div>
          </div>
          <Link href="#contact" className={styles.enquiryButton}>Enquiry</Link>
        </div>
      </article>
    </div>
  </section>
  );
};

export default DevelopmentSection;
