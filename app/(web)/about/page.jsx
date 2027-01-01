"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/about.module.css";

const stats = [
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Projects Done" },
];

const features = [
  { title: "Custom Solutions", desc: "Tailored software for your unique business needs" },
  { title: "Modern Stack", desc: "Latest technologies for scalable applications" },
  { title: "End-to-End", desc: "From concept to deployment and support" },
  { title: "Security First", desc: "Enterprise-grade security in every solution" },
];

function Counter({ value, suffix, delay = 0 }) {
  const [count, setCount] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsActive(true);
      const duration = 2000;
      const startTime = Date.now();
      const startValue = 0;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(startValue + (value - startValue) * eased);
        setCount(current);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };
      animate();
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <div className={styles.statNumber}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function AboutPage() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [countActive, setCountActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        setCountActive(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`${styles.about} ${isVisible ? styles.visible : ""}`} id="about">
      <div className={styles.aboutBackground} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.header} style={{ animationDelay: "0ms" }}>
          <span className={styles.badge}>About Us</span>
          <h2 className={styles.title}>
            Building Digital Solutions
            <br />
            <span className={styles.titleHighlight}>That Drive Growth</span>
          </h2>
          <div className={styles.divider} />
        </div>

        <div className={styles.grid}>
          <div className={styles.contentColumn} style={{ animationDelay: "100ms" }}>
            <p className={styles.description}>
              Established in 2017, AMP Technology transforms how businesses operate through intelligent automation.
            </p>

            <div className={styles.features}>
              {features.map((feature, index) => (
                <div key={feature.title} className={styles.feature} style={{ animationDelay: `${300 + index * 100}ms` }}>
                  <div className={styles.featureIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.stats}>
              {stats.map((stat, index) => (
                <div key={stat.label} className={styles.stat} style={{ animationDelay: `${500 + index * 100}ms` }}>
                  <Counter value={stat.value} suffix={stat.suffix} delay={index * 200} />
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>

            <Link className={styles.ctaButton} href="#contact" style={{ animationDelay: "800ms" }}>
              Start Your Project
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className={styles.visualColumn} style={{ animationDelay: "200ms" }}>
            <div className={styles.visualWrapper}>
              <Image
                src="/about.png"
                alt="AMP Technology team and software solutions"
                fill
                sizes="(max-width: 800px) 92vw, 44vw"
                className={styles.visualImage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}