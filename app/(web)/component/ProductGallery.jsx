"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import styles from "../styles/products.module.css";
import { WHATSAPP_HREF } from "./WhatsAppButton";

const products = [
  {
    id: "solar-rooftop",
    eyebrow: "Clean Energy",
    title: "Solar Rooftop & Solar Light",
    description: "Efficient rooftop power and solar lighting for homes, businesses and institutions seeking lower energy costs.",
    bullets: ["Rooftop power systems", "Independent solar lighting", "Site-specific guidance"],
    image: "/solar.jpg",
  },
  {
    id: "swm-solutions",
    eyebrow: "Waste Management",
    title: "SWM Solutions",
    description: "Smart Waste Management systems with IoT-enabled bins, route optimization, and real-time monitoring. Modernize waste collection for municipalities and enterprises.",
    bullets: ["IoT-enabled smart bins", "Route optimization", "Real-time monitoring"],
    image: "/dustbin.jpg",
  },
  {
    id: "thermal-printer",
    eyebrow: "Print Systems",
    title: "Thermal Printer",
    description: "Fast, accurate receipt printing for billing, tax collection, retail stores and field operations.",
    bullets: ["Reliable daily operation", "Compact counter footprint", "Fast receipt output"],
    image: "/thermal printer.jpg",
  },
  {
    id: "e-cart-services",
    eyebrow: "Electric Mobility",
    title: "E-Cart Services",
    description: "Full-featured e-commerce platforms with product catalogs, secure checkout, inventory management, and order tracking. Launch your online store quickly.",
    bullets: ["Product catalog management", "Secure checkout", "Inventory tracking"],
    image: "/wastecart.jpg",
  },
  {
    id: "sanitary-vending",
    eyebrow: "Hygiene Solutions",
    title: "Sanitary Vending Machine",
    description: "Automated sanitary napkin vending machines with digital payment, inventory tracking, and remote monitoring. Promoting hygiene accessibility in schools, offices, and public spaces.",
    bullets: ["Digital payment options", "Inventory tracking", "Remote monitoring"],
    image: "/sanitary.png",
  },
];

const enquiryLink = (title) =>
  `${WHATSAPP_HREF.split("?")[0]}?text=${encodeURIComponent(
    `Hello AMP Technology, I would like to enquire about ${title}.`
  )}`;

function ProductCard({ product, index, isVisible, onView }) {
  const imageFirst = index % 2 === 0;
  return (
    <article id={product.id} className={`${styles.productCard} ${imageFirst ? styles.imageFirst : styles.textFirst} ${isVisible ? styles.cardVisible : ""}`}>
      <div className={styles.productImage}>
        <Image src={product.image} alt={product.title} fill sizes="(max-width: 800px) 92vw, 47vw" />
        <span className={styles.productIndex}>
          {String(index + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
        </span>
      </div>
      <div className={styles.productContent}>
        <span className={styles.productEyebrow}>{product.eyebrow}</span>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <ul>
          {product.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        <div className={styles.productActions}>
          <a href={enquiryLink(product.title)} target="_blank" rel="noopener noreferrer" className={styles.enquiryButton}>
            Enquire <span aria-hidden="true">◌</span>
          </a>
          <a
            href={`#${product.id}`}
            role="button"
            className={styles.viewButton}
            onClick={(e) => {
              e.preventDefault();
              onView(product);
            }}
          >
            View product <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductModal({ product, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="pm-overlay" onClick={onClose}>
      <style>{`
        .pm-overlay {
          position: fixed; inset: 0; z-index: 100000;
          display: flex; align-items: center; justify-content: center;
          padding: 16px; background: rgba(10, 20, 45, 0.75);
          backdrop-filter: blur(6px); animation: pm-fade 0.25s ease;
        }
        .pm-box {
          position: relative; width: 100%; max-width: 940px; max-height: 90vh;
          overflow-y: auto; display: grid; grid-template-columns: 1.1fr 1fr;
          background: #fff; border-radius: 20px;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.35); animation: pm-up 0.35s ease;
        }
        .pm-image { position: relative; min-height: 420px; background: #f1f5f9; }
        .pm-info { padding: 44px 32px 32px; }
        .pm-tag { color: #f97316; font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
        .pm-info h3 { margin: 8px 0 14px; color: #1e3a8a; font-weight: 800; }
        .pm-info p { color: #64748b; line-height: 1.7; }
        .pm-info ul { list-style: none; padding: 0; margin: 20px 0 26px; }
        .pm-info li { padding: 8px 0; border-bottom: 1px solid #eef2f7; color: #334155; font-weight: 600; }
        .pm-info li::before { content: "✓"; margin-right: 10px; color: #16a34a; }
        .pm-wa {
          display: block; text-align: center; padding: 13px; border-radius: 10px;
          background: #25d366; color: #fff; font-weight: 700; text-decoration: none;
        }
        .pm-wa:hover { background: #1ebe5a; color: #fff; }
        .pm-close {
          position: absolute; top: 12px; right: 12px; z-index: 2;
          width: 36px; height: 36px; border: 0; border-radius: 50%;
          background: #fff; color: #111; font-size: 24px; line-height: 1;
          cursor: pointer; box-shadow: 0 3px 12px rgba(0, 0, 0, 0.2);
        }
        @media (max-width: 767px) {
          .pm-box { grid-template-columns: 1fr; }
          .pm-image { min-height: 260px; }
          .pm-info { padding: 24px 20px; }
        }
        @keyframes pm-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pm-up { from { opacity: 0; transform: translateY(30px) scale(0.96); } to { opacity: 1; transform: none; } }
      `}</style>

      <div className="pm-box" role="dialog" aria-modal="true" aria-label={product.title} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pm-close" onClick={onClose} aria-label="Close" autoFocus>×</button>
        <div className="pm-image">
          <Image src={product.image} alt={product.title} fill sizes="(max-width: 767px) 92vw, 500px" style={{ objectFit: "contain" }} />
        </div>
        <div className="pm-info">
          <span className="pm-tag">{product.eyebrow}</span>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <ul>
            {product.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
          <a href={enquiryLink(product.title)} target="_blank" rel="noopener noreferrer" className="pm-wa">
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function ProductGallery() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const [closeModal] = useState(() => () => setSelected(null));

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
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} isVisible={isVisible} onView={setSelected} />
        ))}
      </div>
      {selected && <ProductModal product={selected} onClose={closeModal} />}
    </section>
  );
}