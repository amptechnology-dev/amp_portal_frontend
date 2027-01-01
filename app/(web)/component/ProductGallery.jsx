"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/products.module.css";

const products = [
  {
    eyebrow: "Clean Energy",
    title: "Solar Rooftop & Solar Light",
    description: "Efficient rooftop power and solar lighting for homes, businesses and institutions seeking lower energy costs.",
    bullets: ["Rooftop power systems", "Independent solar lighting", "Site-specific guidance"],
    image: "/solar.jpg",
  },
  {
    eyebrow: "Waste Management",
    title: "SWM Solutions",
    description: "Smart Waste Management systems with IoT-enabled bins, route optimization, and real-time monitoring. Modernize waste collection for municipalities and enterprises.",
    bullets: ["IoT-enabled smart bins", "Route optimization", "Real-time monitoring"],
    image: "/dustbin.jpg",
  },
  {
    eyebrow: "Print Systems",
    title: "Thermal Printer",
    description: "Fast, accurate receipt printing for billing, tax collection, retail stores and field operations.",
    bullets: ["Reliable daily operation", "Compact counter footprint", "Fast receipt output"],
    image: "/thermal printer.jpg",
  },
  {
    eyebrow: "Electric Mobility",
    title: "E-Cart Services",
    description: "Full-featured e-commerce platforms with product catalogs, secure checkout, inventory management, and order tracking. Launch your online store quickly.",
    bullets: ["Product catalog management", "Secure checkout", "Inventory tracking"],
    image: "/wastecart.jpg",
  },
  {
    eyebrow: "Hygiene Solutions",
    title: "Sanitary Vending Machine",
    description: "Automated sanitary napkin vending machines with digital payment, inventory tracking, and remote monitoring. Promoting hygiene accessibility in schools, offices, and public spaces.",
    bullets: ["Digital payment options", "Inventory tracking", "Remote monitoring"],
    image: "/sanitary.png",
  },
];

function ProductCard({ product, index, isVisible }) {
  const imageFirst = index % 2 === 0;
  const cardIds = ["solar-rooftop", "swm-solutions", "thermal-printer", "e-cart-services", "sanitary-vending"];
  return (
    <article id={cardIds[index]} className={`${styles.productCard} ${imageFirst ? styles.imageFirst : styles.textFirst} ${isVisible ? styles.cardVisible : ""}`}>
      <div className={styles.productImage}>
        <Image src={product.image} alt={product.title} fill sizes="(max-width: 800px) 92vw, 47vw" />
        <span className={styles.productIndex}>{String(index + 1).padStart(2, "0")} / 05</span>
      </div>
      <div className={styles.productContent}>
        <span className={styles.productEyebrow}>{product.eyebrow}</span>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <ul>
          {product.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        <div className={styles.productActions}>
          <Link href="#contact" className={styles.enquiryButton}>Enquire <span aria-hidden="true">◌</span></Link>
          <Link href="#contact" className={styles.viewButton}>View product <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}

export default function ProductGallery() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="products" className={`${styles.products} ${isVisible ? styles.sectionVisible : ""}`}>
      <header className={styles.productsHeader}>
        <span className={styles.sectionBadge}>Latest Insights</span>
        <h2>More Services</h2>
        <p>Practical technology, clean energy and dependable systems for everyday operations.</p>
      </header>
      <div className={styles.productList}>
        {products.map((product, index) => <ProductCard key={product.title} product={product} index={index} isVisible={isVisible} />)}
      </div>
    </section>
  );
}