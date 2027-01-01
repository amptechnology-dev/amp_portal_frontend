"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "../styles/recentProjects.module.css";

const projects = [
  ["E-commerce website", "Build secure, scalable online stores with smooth product browsing, shopping carts, payments, and order management.", "/Feature Icon1.png", null, "light"],
  ["Billing Software & Mobile apps solution", "Streamline billing, invoicing, payments, and business operations with reliable software and user-friendly mobile applications.", "/Feature Icon2.png", "/SaleW.png", "dark"],
  ["Attendance Management", "Simplify attendance tracking with organized records, automated reports, and easy-to-use tools for managing students and staff.", "/Feature Icon3.png", "/bilingW.png", "dark"],
  ["Student Management", "Manage student profiles, academic records, courses, and essential information through one centralized platform.", "/Feature Icon4.png", null, "light"],
];

function ProjectCard({ project }) {
  const [title, description, icon, image, tone] = project;
  const imageMotion = title.includes("Billing") ? styles.billingImage : title.includes("E-commerce") ? styles.saleImage : "";
  return (
    <article className={`${styles.projectCard} ${styles[tone]}`}>
      <Image className={styles.featureIcon} src={icon} alt="" width={42} height={42} />
      <h3>{title}</h3>
      <p>{description}</p>
      {image && (
        <div className={`${styles.projectImage} ${imageMotion}`}>
          <Image src={image} alt={`${title} preview`} fill sizes="(max-width: 800px) 90vw, 36vw" />
        </div>
      )}
    </article>
  );
}

export default function RecentProjectsSection() {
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
    <section ref={sectionRef} className={`${styles.projects} ${isVisible ? styles.isVisible : ""}`} id="recent-projects" aria-labelledby="recent-projects-title">
      <header className={styles.projectsHeader}>
        <span className={styles.projectsBadge}>Why Choose AMP Technology</span>
        <h2 id="recent-projects-title">Our Recent Projects</h2>
        <p>A showcase of real-world solutions we've built — from e-commerce platforms to management systems — reflecting our commitment to secure, scalable, and user-friendly software.</p>
      </header>
      <div className={styles.projectGrid}>
        <div className={styles.projectColumn}>
          <ProjectCard project={projects[0]} />
          <ProjectCard project={projects[2]} />
        </div>
        <div className={styles.projectColumn}>
          <ProjectCard project={projects[1]} />
          <ProjectCard project={projects[3]} />
        </div>
      </div>
    </section>
  );
}