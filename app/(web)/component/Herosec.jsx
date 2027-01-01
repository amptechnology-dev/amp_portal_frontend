"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/hero.module.css";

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

const AnnouncementTrack = () => (
  <div className={styles.announcementBar} aria-label="Product highlights">
    <div className={styles.announcementViewport}>
      <div className={styles.announcementTrack}>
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

const HeroSection = () => {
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

  return (
    <section ref={sectionRef} className={`${styles.hero} ${isVisible ? styles.visible : ""}`} id="home">
      <video
        className={styles.videoBg}
        src="/videobg.mp4"
        autoPlay
        loop
        muted
        playsInline
        poster="/bgimage1.png"
        aria-hidden="true"
      />
      <AnnouncementTrack />
      <div className={styles.heroContent}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <span>New</span>
            Full-Stack Software Studio
          </div>
          <h1>
            Software Solutions
            <br />
            That Build The
            <br />
            Future
          </h1>
          <p>
            AMP Technology delivers innovative IT solutions, business software, web & mobile applications, and digital solutions designed to simplify operations, improve efficiency, and support business growth.
          </p>
          <p>
          Software Development | Web & Mobile Applications | IT Solutions | Digital Solutions | Solar Solutions
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="#services">
              Explore Our Solutions →
            </Link>
            <Link className={styles.secondaryButton} href="#contact">
              Contact Us
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual} aria-label="Software development workspace">
          <Image
            className={styles.backgroundImage}
            src="/bgimage1.png"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 90vw, 45vw"
          />
          <div className={styles.codeImageFrame}>
            <Image
              className={styles.codeImage}
              src="/codeimage1.png"
              alt="Code on a laptop"
              fill
              priority
              sizes="(max-width: 768px) 78vw, 31vw"
            />
          </div>
          <div className={styles.floatingCodeFrame}>
            <Image
              className={styles.floatingCodeImage}
              src="/codeimage4.jpg"
              alt="Floating code preview"
              fill
              priority
              sizes="(max-width: 768px) 50vw, 20vw"
            />
          </div>
        </div>
      </div>
      <p className={styles.trustedText}>Trusted by 67+ startups and agencies</p>
    </section>
  );
};

export default HeroSection;