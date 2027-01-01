"use client";
import { useEffect, useRef, useState } from "react";
import { getServiceIcon } from "@/app/lib/serviceIcons";

const SERVICES = [
  {
    name: "Solar Setup",
    description: "Complete solar energy solutions including design, installation, and maintenance for residential and commercial properties. Reduce energy costs with clean, renewable power.",
    logo: "solar",
  },
  {
    name: "SWM Solutions",
    description: "Smart Waste Management systems with IoT-enabled bins, route optimization, and real-time monitoring. Modernize waste collection for municipalities and enterprises.",
    logo: "swm",
  },
  {
    name: "Thermal Printer",
    description: "Bluetooth thermal printers for receipts, labels, and tickets. Compact, reliable, and compatible with POS systems. Ideal for retail, logistics, and field services.",
    logo: "thermal",
  },
  {
    name: "E-Cart Services",
    description: "Full-featured e-commerce platforms with product catalogs, secure checkout, inventory management, and order tracking. Launch your online store quickly.",
    logo: "ecart",
  },
  {
    name: "Sanitary Vending Machine",
    description: "Automated sanitary napkin vending machines with digital payment, inventory tracking, and remote monitoring. Promoting hygiene accessibility in schools, offices, and public spaces.",
    logo: "sanitary",
  },
];

const ACCENT_COLORS = [
  { bg: "#fff7ed", icon: "#ea580c", border: "#fed7aa" },
  { bg: "#f0f9ff", icon: "#0284c7", border: "#bae6fd" },
  { bg: "#fff7ed", icon: "#f97316", border: "#fed7aa" },
  { bg: "#eff6ff", icon: "#2563eb", border: "#dbeafe" },
  { bg: "#fefce8", icon: "#ca8a04", border: "#fef08a" },
];

export default function ServiceGrid() {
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
    <>
      <style>{`
        #services {
          background: linear-gradient(135deg, #fff7ed 0%, #f0f4ff 100%);
          padding: 80px 0;
          font-family: 'Open Sans', sans-serif;
        }
        .svc-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fff7ed;
          border: 1.5px solid #f97316;
          color: #f97316;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 14px;
        }
        .svc-badge::before {
          content: '';
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #f97316;
          flex-shrink: 0;
        }
        .svc-title {
          font-size: clamp(26px, 4vw, 38px);
          font-weight: 800;
          color: #1e3a8a;
          margin-bottom: 6px;
        }
        .svc-title span {
          background: linear-gradient(90deg, #f97316, #fb923c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .svc-divider {
          width: 48px; height: 4px;
          border-radius: 4px;
          background: linear-gradient(90deg, #1e50c8, #f97316);
          margin: 12px auto 48px;
        }
        .svc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .svc-card {
          background: #fff;
          border-radius: 18px;
          padding: 28px 24px;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 4px 14px rgba(30,80,200,0.06);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          display: block;
          opacity: 0;
          transform: translateY(30px);
        }
        .svc-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #1e50c8, #f97316);
        }
        .svc-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(30,80,200,0.15);
        }
        .svc-icon-wrap {
          width: 56px; height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          margin-bottom: 18px;
          border: 1.5px solid;
          transition: transform 0.4s ease;
        }
        .svc-card:hover .svc-icon-wrap {
          transform: scale(1.1) rotate(-4deg);
        }
        .svc-card-title {
          font-size: 17px;
          font-weight: 800;
          color: #1e3a8a;
          margin-bottom: 10px;
          line-height: 1.35;
        }
        .svc-card-desc {
          color: #64748b;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }
        .svc-card-arrow {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-top: 16px;
          font-size: 13px;
          font-weight: 700;
          color: #1e50c8;
          transition: gap 0.3s ease;
        }
        .svc-card:hover .svc-card-arrow {
          gap: 8px;
          color: #f97316;
        }

        /* Scroll animations */
        #services .svc-badge,
        #services .svc-title,
        #services .svc-divider {
          opacity: 0;
          transform: translateY(20px);
        }
        #services.visible .svc-badge {
          animation: svc-heading-in 1s 0.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        #services.visible .svc-title {
          animation: svc-heading-in 1s 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        #services.visible .svc-divider {
          animation: svc-divider-in 1s 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        #services .svc-card {
          opacity: 0;
          transform: translateY(30px);
        }
        #services.visible .svc-card {
          animation: svc-card-in 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        #services.visible .svc-card:nth-child(1) { animation-delay: 0.4s; }
        #services.visible .svc-card:nth-child(2) { animation-delay: 0.55s; }
        #services.visible .svc-card:nth-child(3) { animation-delay: 0.7s; }
        #services.visible .svc-card:nth-child(4) { animation-delay: 0.85s; }
        #services.visible .svc-card:nth-child(5) { animation-delay: 1s; }

        @keyframes svc-heading-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes svc-divider-in {
          from { opacity: 0; transform: scaleX(0); }
          to { opacity: 1; transform: scaleX(1); }
        }
        @keyframes svc-card-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          #services .svc-badge,
          #services .svc-title,
          #services .svc-divider,
          #services .svc-card {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <section ref={sectionRef} id="services" className={isVisible ? "visible" : ""}>
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div className="svc-badge">What We Do</div>
          </div>
          <h2 className="svc-title">Our <span>Services</span></h2>
          <div className="svc-divider" />
        </div>

        <div className="svc-grid">
          {SERVICES.map((item, index) => {
            const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
            const IconComp = getServiceIcon(item.logo);
            return (
              <div key={item.name} className="svc-card" style={{ color: "inherit" }}>
                <div
                  className="svc-icon-wrap"
                  style={{
                    background: accent.bg,
                    borderColor: accent.border,
                    color: accent.icon,
                  }}
                >
                  <IconComp />
                </div>
                <h4 className="svc-card-title">{item.name}</h4>
                <p className="svc-card-desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}