"use client";
import React, { useState, useEffect } from "react";
import { FaList, FaFacebook, FaInstagram, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHATSAPP_HREF } from "./WhatsAppButton";

// Ekhane apnar asol page er link din
const FACEBOOK_URL = "https://www.facebook.com/";
const INSTAGRAM_URL = "https://www.instagram.com/";

const SECTIONS = ["home", "about", "projects", "products", "gallery", "contact", "faq"];

const SERVICE_LINKS = [
  ["Website Development", "products", "Custom responsive business websites."],
  ["Mobile App Development", "products", "Android and iOS-ready app solutions."],
  ["Software Solutions", "products", "Workflow tools for daily operations."],
  ["E-commerce Setup", "products", "Product catalogs, checkout and orders."],
  ["Maintenance Support", "products", "Updates, fixes and ongoing assistance."],
  ["Solar Setup", "solar-rooftop", "Rooftop power and solar lighting."],
  ["SWM Solutions", "swm-solutions", "Smart waste management systems."],
  ["Thermal Printer", "thermal-printer", "Fast and accurate receipt printing."],
  ["Sanitary Vending Machine", "sanitary-vending", "Automated napkin vending."],
  ["E-Cart Services", "e-cart-services", "Online store and order tracking."],
].map(([label, id, description]) => ({ label, href: `/#${id}`, description }));

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/#home" },
  {
    id: "pages",
    label: "Pages",
    href: "/#about",
    dropdown: [
      { label: "About Us", href: "/#about" },
      { label: "Projects", href: "/#projects" },
      { label: "Gallery", href: "/#gallery" },
      { label: "Services", href: "/#products" },
      { label: "Contact", href: "/#contact" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  { id: "services", label: "Services", href: "/#products", dropdown: SERVICE_LINKS },
  { id: "contact", label: "Contact", href: "/#contact", dropdownType: "contact" },
];

const Header = ({ data, links = {} }) => {
  const [navbarMobile, setNavbarMobile] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const socialItems = [
    { icon: <FaFacebook />, href: links?.facebook || FACEBOOK_URL, cls: "nav-social-fb", name: "Facebook" },
    { icon: <FaInstagram />, href: links?.instagram || INSTAGRAM_URL, cls: "nav-social-ig", name: "Instagram" },
  ];

  const contactEmail = data?.email || "amptechnologyoffice@gmail.com";
  const contactPhone = data?.mobile ? `+91 ${data.mobile}` : "+91 8697972001";
  const contactPhoneHref = data?.mobile ? `tel:${data.mobile}` : "tel:+918697972001";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      const line = window.innerHeight / 3;
      const current = SECTIONS.find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= line && rect.bottom > line;
      });
      setActiveSection(current || "home");
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0];
    if (navigation?.type === "reload" && window.location.hash) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      window.scrollTo(0, 0);
    }
  }, []);

  const handleScrollTo = (e) => {
    const sectionId = e.currentTarget.getAttribute("href").split("#")[1];
    setNavbarMobile(false);
    // onno page e thakle Link nijei home page e niye jabe
    if (!sectionId || pathname !== "/") return;
    e.preventDefault();

    const doScroll = (retries = 5) => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else if (retries > 0) setTimeout(() => doScroll(retries - 1), 200);
    };
    doScroll();
  };

  const isActive = (id) =>
    id === "services" ? activeSection === "products" : activeSection === id;

  const socialIcons = socialItems.map(({ icon, href, cls, name }) => (
    <a
      key={name}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      className={`amp-social-icon ${cls}`}
    >
      {icon}
    </a>
  ));

  return (
    <>
      <style>{`
        #amp-header {
          position: sticky;
          top: 0;
          z-index: 999;
          width: 100%;
          background: #fff;
          font-family: 'Open Sans', sans-serif;
          transition: box-shadow 0.3s ease;
        }
        #amp-header.scrolled { box-shadow: 0 4px 20px rgba(30, 80, 200, 0.10); }

        @keyframes amp-header-reveal {
          from { opacity: 0; transform: translateY(-12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes amp-nav-reveal {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .amp-inner {
          max-width: 1120px;
          height: 58px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          animation: amp-header-reveal 0.7s ease-out both;
        }
        .amp-brand { transition: transform 0.25s ease; }
        .amp-brand:hover { transform: scale(1.03); }

        .amp-nav {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .amp-nav-item { position: relative; }
        .amp-nav-link {
          display: inline-flex;
          align-items: center;
          padding: 5px 13px;
          border-radius: 5px;
          font-size: 15px;
          font-weight: 500;
          color: #161616;
          text-decoration: none;
          white-space: nowrap;
          transition: all 0.2s ease;
          animation: amp-nav-reveal 0.5s ease-out both;
        }
        .amp-nav li:nth-child(2) .amp-nav-link { animation-delay: 0.08s; }
        .amp-nav li:nth-child(3) .amp-nav-link { animation-delay: 0.16s; }
        .amp-nav li:nth-child(4) .amp-nav-link { animation-delay: 0.24s; }
        .amp-nav-link:hover,
        .amp-nav-link.active { color: #111; background: #f5f5f5; }

        .amp-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          left: 50%;
          min-width: 230px;
          padding: 12px;
          border-radius: 14px;
          background: #e8e8e8;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.14);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translate(-50%, 8px);
          transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
        }
        .amp-dropdown::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: -12px;
          height: 12px;
        }
        .amp-nav-item:hover .amp-dropdown,
        .amp-nav-item:focus-within .amp-dropdown {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translate(-50%, 0);
        }
        .amp-dropdown-link {
          display: block;
          padding: 9px 12px;
          border-radius: 8px;
          color: #111;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.25;
          text-decoration: none;
          white-space: nowrap;
        }
        .amp-dropdown-link:hover { background: rgba(255, 255, 255, 0.72); color: #bd5d00; }
        .amp-dropdown-link small {
          display: block;
          margin-top: 3px;
          color: #666;
          font-size: 12px;
          font-weight: 500;
          white-space: normal;
        }
        .amp-services-dropdown {
          min-width: 310px;
          max-height: calc(100vh - 80px);
          overflow-y: auto;
        }
        .amp-contact-dropdown {
          left: auto;
          right: 0;
          min-width: 320px;
          padding: 20px 24px;
          border-radius: 12px;
          transform: translate(0, 8px);
        }
        .amp-nav-item:hover .amp-contact-dropdown,
        .amp-nav-item:focus-within .amp-contact-dropdown { transform: translate(0, 0); }
        .amp-contact-dropdown a {
          display: block;
          color: #111;
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          overflow-wrap: anywhere;
        }
        .amp-contact-dropdown a + a { margin-top: 16px; }
        .amp-contact-dropdown a:hover { color: #bd5d00; }

        .amp-social-wrap {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-left: 4px;
          padding-left: 10px;
          border-left: 1.5px solid #e2e8f0;
        }
        .amp-social-icon {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #fff;
          font-size: 15px;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .amp-social-icon:hover { color: #fff; transform: translateY(-2px); filter: brightness(1.1); }
        .nav-social-fb { background: #1877f2; }
        .nav-social-ig { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }

        .amp-enquiry {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 69px;
          height: 38px;
          margin-left: 10px;
          padding: 0 10px;
          border-radius: 6px;
          background: #d66c00;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          animation: amp-nav-reveal 0.5s 0.3s ease-out both;
        }
        .amp-enquiry:hover {
          color: #fff;
          background: #bd5d00;
          transform: translateY(-2px);
          box-shadow: 0 5px 12px rgba(214, 108, 0, 0.25);
        }

        .amp-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          color: #111;
          font-size: 20px;
          border-radius: 8px;
        }
        .amp-toggle:hover { background: #f0f4ff; }

        .amp-mobile-menu {
          display: none;
          flex-direction: column;
          gap: 4px;
          padding: 12px 16px 16px;
          max-height: calc(100vh - 58px);
          overflow-y: auto;
          background: #fff;
          border-top: 2px solid #f0f4ff;
          box-shadow: 0 8px 24px rgba(30, 80, 200, 0.10);
        }
        .amp-mobile-menu.open { display: flex; }
        .amp-mobile-menu > * { flex-shrink: 0; }
        .amp-mobile-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          color: #1e50c8;
          text-decoration: none;
        }
        .amp-mobile-link:hover,
        .amp-mobile-link.active { background: #fff7ed; color: #f97316; }
        .amp-mobile-link .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
          flex-shrink: 0;
        }
        .amp-mobile-social {
          display: flex;
          gap: 8px;
          padding: 10px 14px 0;
          border-top: 1px solid #e2e8f0;
        }
        .amp-mobile-dropdown {
          display: grid;
          gap: 4px;
          margin: -2px 0 8px 22px;
          padding-left: 12px;
          border-left: 2px solid #eef2ff;
        }
        .amp-mobile-dropdown-link {
          display: block;
          padding: 8px 10px;
          border-radius: 8px;
          color: #334155;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
        }
        .amp-mobile-dropdown-link small {
          display: block;
          margin-top: 2px;
          color: #64748b;
          font-size: 12px;
          font-weight: 500;
        }
        .amp-mobile-dropdown-link:hover { background: #f8fafc; color: #f97316; }

        #projects, #products, #products article, #about, #gallery, #contact, #faq {
          scroll-margin-top: 70px;
        }

        @media (max-width: 1199px) {
          #amp-header { position: fixed; left: 0; right: 0; }
          .amp-desktop-nav { display: none !important; }
          .amp-toggle { display: flex; }
          body { padding-top: 58px; }
        }
        @media (min-width: 1200px) {
          .amp-mobile-menu { display: none !important; }
        }
      `}</style>

      <div id="amp-header" className={isScrolled ? "scrolled" : ""}>
        <div className="amp-inner">
          <Link
            href="/"
            className="amp-brand"
            style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0, textDecoration: "none" }}
          >
            <Image
              src="/logoimage.jpeg"
              alt="AMP Technology"
              width={60}
              height={56}
              style={{ width: "60px", height: "56px", objectFit: "contain", flexShrink: 0 }}
              priority
            />
            <span
              style={{
                fontSize: "clamp(4px, 3.2vw, 18px)",
                fontWeight: 800,
                letterSpacing: "0.3px",
                whiteSpace: "nowrap",
                color: "#2c4d9b",
              }}
            >
              AMP Technology
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="amp-desktop-nav" style={{ display: "flex", alignItems: "center", gap: "2px" }}>
            <ul className="amp-nav">
              {NAV_ITEMS.map(({ id, label, href, dropdown, dropdownType }) => (
                <li key={id} className="amp-nav-item">
                  <Link
                    href={href}
                    className={`amp-nav-link ${isActive(id) ? "active" : ""}`}
                    onClick={handleScrollTo}
                  >
                    {label}
                  </Link>
                  {dropdown && (
                    <div className={`amp-dropdown ${id === "services" ? "amp-services-dropdown" : ""}`}>
                      {dropdown.map((item) => (
                        <Link key={item.label} href={item.href} className="amp-dropdown-link" onClick={handleScrollTo}>
                          {item.label}
                          {item.description && <small>{item.description}</small>}
                        </Link>
                      ))}
                    </div>
                  )}
                  {dropdownType === "contact" && (
                    <div className="amp-dropdown amp-contact-dropdown">
                      <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                      <a href={contactPhoneHref}>{contactPhone}</a>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="amp-enquiry">
              Enquiry
            </a>
            <div className="amp-social-wrap">{socialIcons}</div>
          </nav>

          {/* Mobile toggle */}
          <button className="amp-toggle" onClick={() => setNavbarMobile((prev) => !prev)} aria-label="Toggle menu">
            {navbarMobile ? <FaTimes /> : <FaList />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`amp-mobile-menu ${navbarMobile ? "open" : ""}`}>
          {NAV_ITEMS.map(({ id, label, href, dropdown, dropdownType }) => (
            <React.Fragment key={id}>
              <Link
                href={href}
                className={`amp-mobile-link ${isActive(id) ? "active" : ""}`}
                onClick={handleScrollTo}
              >
                <span className="dot" />
                {label}
              </Link>
              {dropdown && (
                <div className="amp-mobile-dropdown">
                  {dropdown.map((item) => (
                    <Link key={item.label} href={item.href} className="amp-mobile-dropdown-link" onClick={handleScrollTo}>
                      {item.label}
                      {item.description && <small>{item.description}</small>}
                    </Link>
                  ))}
                </div>
              )}
              {dropdownType === "contact" && (
                <div className="amp-mobile-dropdown">
                  <a href={`mailto:${contactEmail}`} className="amp-mobile-dropdown-link">{contactEmail}</a>
                  <a href={contactPhoneHref} className="amp-mobile-dropdown-link">{contactPhone}</a>
                </div>
              )}
            </React.Fragment>
          ))}
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="amp-mobile-link">
            Enquiry
          </a>
          <div className="amp-mobile-social">{socialIcons}</div>
        </div>
      </div>
    </>
  );
};

export default Header;