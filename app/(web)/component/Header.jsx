"use client";
import React, { useState, useEffect } from "react";
import {
  FaList,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaTimes,
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

const Header = ({ data, links = {} }) => {
  const [navbarMobile, setNavbarMobile] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const sections = [
    "home",
    "about",
    "products",
    "gallery",
    "services",
    "team",
    "recruitment",
    "contact",
  ];

  const socialItems = [
    { icon: <FaFacebook />, href: links?.facebook, cls: "nav-social-fb" },
    { icon: <FaTwitter />, href: links?.twitter, cls: "nav-social-tw" },
    { icon: <FaInstagram />, href: links?.instagram, cls: "nav-social-ig" },
    { icon: <FaLinkedin />, href: links?.linkedin, cls: "nav-social-li" },
    { icon: <FaYoutube />, href: links?.youtube, cls: "nav-social-yt" },
  ].filter((s) => s.href);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      let found = false;
      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            found = true;
            setActiveSection(section);
          }
        }
      });
      if (!found) setActiveSection("home");
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0];
    if (navigation?.type === "reload" && window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );
      window.scrollTo(0, 0);
    }
  }, []);

  const toggleMobileNav = () => setNavbarMobile((prev) => !prev);

  const handleScrollTo = (e) => {
    const href = e.currentTarget.getAttribute("href");
    if (href.startsWith("/") && !href.includes("#")) return;
    e.preventDefault();
    const sectionId = href.split("#")[1];
    if (!sectionId) return;

    const doScroll = (retries = 5) => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setNavbarMobile(false);
      } else if (retries > 0) {
        setTimeout(() => doScroll(retries - 1), 200);
      }
    };
    doScroll();
  };

  const navItems = [
    { id: "home", label: "Home", href: "/#home" },
    {
      id: "pages",
      label: "Pages",
      href: "/#about",
      dropdown: [
        { label: "About Us", href: "/#about" },
        { label: "Products", href: "/#products" },
        { label: "Gallery", href: "/#gallery" },
        { label: "Services", href: "/#services" },
        { label: "Team", href: "/#team" },
        { label: "Recruitment", href: "/#recruitment" },
        { label: "Contact", href: "/#contact" },
        { label: "FAQ", href: "/#faq" },
        { label: "Grievance", href: "/grievance" },
        { label: "Login", href: "/login" },
      ],
    },
    {
      id: "services",
      label: "Services",
      href: "/#services",
      dropdown: [
        { label: "Website Development", href: "/#services", description: "Custom responsive business websites." },
        { label: "Mobile App Development", href: "/#services", description: "Android and iOS-ready app solutions." },
        { label: "Software Solutions", href: "/#services", description: "Workflow tools for daily operations." },
        { label: "E-commerce Setup", href: "/#services", description: "Product catalogs, checkout and orders." },
        { label: "Maintenance Support", href: "/#services", description: "Updates, fixes and ongoing assistance." },
        { label: "Solar Setup", href: "/#services", description: "Updates, fixes and ongoing assistance." },
        { label: "SWM Solutions", href: "/#services", description: "Updates, fixes and ongoing assistance." },
        { label: "Thermal Printer", href: "/#services", description: "Updates, fixes and ongoing assistance." },
        { label: "sanitary Vending Machine", href: "/#services", description: "Updates, fixes and ongoing assistance." },
        { label: "E-Cart Services", href: "/#services", description: "Updates, fixes and ongoing assistance." },
      ],
    },
    {
      id: "contact",
      label: "Contact",
      href: "/#contact",
      dropdownType: "contact",
    },
  ];

  const contactEmail = data?.email || "amptechnologyoffice@gmail.com";
  const contactPhone = data?.mobile ? `+91 ${data.mobile}` : "+91 8697972001";
  const contactPhoneHref = data?.mobile ? `tel:${data.mobile}` : "tel:+918697972001";

  return (
    <>
      <style>{`
        /* ── Base header ── */
        #amp-header {
  position: sticky;
  top: 0;
  z-index: 999;
  background: #ffffff;
  border-bottom: 0;
          margin: 0;
          padding: 0;
  transition: box-shadow 0.3s ease;
  font-family: 'Open Sans', sans-serif;
  width: 100%;
}

@media (max-width: 1199px) {
  #amp-header {
    position: fixed;
    left: 0;
    right: 0;
  }
}
        #amp-header.scrolled {
          box-shadow: 0 4px 20px rgba(30, 80, 200, 0.10);
        }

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
          margin: 0 auto;
          padding: 0 20px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          animation: amp-header-reveal 0.7s ease-out both;
        }

        .amp-brand {
          transition: transform 0.25s ease;
        }
        .amp-brand:hover { transform: scale(1.03); }

        .amp-logo-title {
        color: #121212;
        }

        /* ── Nav links ── */
        .amp-nav {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .amp-nav-item {
          position: relative;
        }

        .amp-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 5px 13px;
          border-radius: 5px;
          font-size: 15px;
          font-weight: 500;
          color: #161616;
          text-decoration: none;
          transition: all 0.2s ease;
          white-space: nowrap;
          animation: amp-nav-reveal 0.5s ease-out both;
        }
        .amp-nav li:nth-child(2) .amp-nav-link { animation-delay: 0.08s; }
        .amp-nav li:nth-child(3) .amp-nav-link { animation-delay: 0.16s; }
        .amp-nav li:nth-child(4) .amp-nav-link { animation-delay: 0.24s; }
        .amp-nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%) scaleX(0);
          display: none;
          transition: transform 0.25s ease;
        }
        .amp-nav-link:hover {
          color: #111111;
          background: #f5f5f5;
        }
        .amp-nav-link:hover::after {
          transform: translateX(-50%) scaleX(1);
        }
        .amp-nav-link.active {
          color: #111111;
          background: #f5f5f5;
        }
        .amp-nav-link.active::after {
          transform: translateX(-50%) scaleX(1);
        }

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
          transform: translate(-50%, 8px);
          transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
          pointer-events: none;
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
          transform: translate(-50%, 0);
          pointer-events: auto;
        }
        .amp-dropdown-link {
          display: block;
          padding: 9px 12px;
          border-radius: 8px;
          color: #111111;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.25;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .amp-dropdown-link:hover {
          background: rgba(255, 255, 255, 0.72);
          color: #bd5d00;
        }
        .amp-dropdown-link small {
          display: block;
          margin-top: 3px;
          color: #666666;
          font-size: 12px;
          font-weight: 500;
          white-space: normal;
        }
        .amp-services-dropdown {
          min-width: 310px;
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
        .amp-nav-item:focus-within .amp-contact-dropdown {
          transform: translate(0, 0);
        }
        .amp-contact-dropdown a {
          display: block;
          color: #111111;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.4;
          text-decoration: none;
          overflow-wrap: anywhere;
        }
        .amp-contact-dropdown a + a {
          margin-top: 16px;
        }
        .amp-contact-dropdown a:hover {
          color: #bd5d00;
        }

        /* ── Contact + Social box ── */
        .amp-contact-box {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0;
          border: 0;
          border-radius: 0;
          background: transparent;
          flex-shrink: 0;
        }

        .amp-contact-link {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          font-weight: 600;
          color: #1e3a8a;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s;
        }
        .amp-contact-link:hover { color: #f97316; }
        .amp-contact-link svg { color: #1e50c8; font-size: 12px; flex-shrink: 0; }

        .amp-divider {
          width: 1px;
          height: 16px;
          background: #1e50c8;
          opacity: 0.3;
          flex-shrink: 0;
        }

        /* ── Social icons in nav ── */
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
  color: #fff;
  font-size: 13px;
  text-decoration: none;
  transition: all 0.25s ease;
  flex-shrink: 0;
}
.amp-social-icon:hover { transform: translateY(-2px); filter: brightness(1.1); }

.nav-social-fb { background: #1877f2; }
.nav-social-tw { background: #1da1f2; }
.nav-social-ig { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }
.nav-social-li { background: #0a66c2; }
.nav-social-yt { background: #ff0000; }
.nav-social-wa { background: #25d366; }

        /* ── Mobile toggle button ── */
        .amp-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          color: #111111;
          font-size: 20px;
          border-radius: 8px;
          transition: background 0.2s;
        }
        .amp-toggle:hover { background: #f0f4ff; }

        .amp-enquiry {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 69px;
          height: 38px;
          margin-left: 10px;
          border-radius: 6px;
          background: #d66c00;
          color: #ffffff;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
          animation: amp-nav-reveal 0.5s 0.3s ease-out both;
        }
        .amp-enquiry:hover { transform: translateY(-2px); box-shadow: 0 5px 12px rgba(214, 108, 0, 0.25); }
        .amp-enquiry:hover { color: #ffffff; background: #bd5d00; }

        .amp-desktop-nav > .amp-contact-box,
        .amp-desktop-nav > .amp-social-wrap { display: none; }

        /* ── Mobile menu ── */
        .amp-mobile-menu {
          display: none;
          flex-direction: column;
          background: #fff;
          border-top: 2px solid #f0f4ff;
          padding: 12px 16px 16px;
          gap: 4px;
          box-shadow: 0 8px 24px rgba(30,80,200,0.10);
        }
        .amp-mobile-menu.open { display: flex; }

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
          transition: all 0.2s ease;
        }
        .amp-mobile-link:hover,
        .amp-mobile-link.active {
          background: #fff7ed;
          color: #f97316;
        }
        .amp-mobile-link .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
          flex-shrink: 0;
        }

        .amp-mobile-contact {
          margin-top: 8px;
          padding: 12px 14px;
          border-radius: 10px;
          background: #f0f4ff;
          border: 1.5px solid #dbeafe;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .amp-mobile-social {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          padding-top: 4px;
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
        .amp-mobile-dropdown-link:hover {
          background: #f8fafc;
          color: #f97316;
        }

        /* ── Responsive ── */
        @media (max-width: 1199px) {
          .amp-desktop-nav { display: none !important; }
          .amp-toggle { display: flex; }
        }
        @media (min-width: 1200px) {
          .amp-mobile-menu { display: none !important; }
        }
       
        @media (max-width: 1199px) {
        body {
        padding-top: 58px;
        }
        }
      `}</style>

      <div id="amp-header" className={isScrolled ? "scrolled" : ""}>
        <div className="amp-inner">
          {/* Logo + Office Name */}
          <Link
            href="/"
            className="amp-brand"
            style={{
              flexShrink: 1,
              minWidth: 0,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
            }}
          >
            <Image
              src="/logoimage.jpeg"
              alt="AMP Technology"
              width={60}
              height={46}
              style={{
                width: "60px",
                  height: "56px",
                objectFit: "contain",
                flexShrink: 0,
              }}
              priority
            />
            <span
              className="amp-logo-title"
              style={{
                  fontSize: "clamp(4px, 3.2vw, 18px)",
                fontWeight: 800,
                letterSpacing: "0.3px",
                lineHeight: 1.1,
                whiteSpace: "nowrap",
                color: "#2c4d9b",
              }}
            >
              AMP Technology
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="amp-desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: "2px" }}
          >
            <ul className="amp-nav">
              {navItems.map(({ id, label, href, dropdown, dropdownType }) => (
                <li key={id} className="amp-nav-item">
                  <Link
                    href={href}
                    className={`amp-nav-link ${activeSection === id ? "active" : ""}`}
                    onClick={handleScrollTo}
                  >
                    {label}
                  </Link>
                  {dropdown?.length > 0 && (
                    <div className={`amp-dropdown ${id === "services" ? "amp-services-dropdown" : ""}`}>
                      {dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="amp-dropdown-link"
                          onClick={handleScrollTo}
                        >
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

            <Link href="/#contact" className="amp-enquiry" onClick={handleScrollTo}>
              Enquiry
            </Link>

            {/* Dynamic Social Icons */}
            {socialItems.length > 0 && (
              <div className="amp-social-wrap">
                {socialItems.map(({ icon, href, cls }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`amp-social-icon ${cls}`}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            )}
          </nav>

          {/* Mobile toggle */}
          <button
            className="amp-toggle"
            onClick={toggleMobileNav}
            aria-label="Toggle menu"
          >
            {navbarMobile ? <FaTimes /> : <FaList />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`amp-mobile-menu ${navbarMobile ? "open" : ""}`}>
          {navItems.map(({ id, label, href, dropdown, dropdownType }) => (
            <React.Fragment key={id}>
              <Link
                href={href}
                className={`amp-mobile-link ${activeSection === id ? "active" : ""}`}
                onClick={handleScrollTo}
              >
                <span className="dot" />
                {label}
              </Link>
              {dropdown?.length > 0 && (
                <div className="amp-mobile-dropdown">
                  {dropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="amp-mobile-dropdown-link"
                      onClick={handleScrollTo}
                    >
                      {item.label}
                      {item.description && <small>{item.description}</small>}
                    </Link>
                  ))}
                </div>
              )}
              {dropdownType === "contact" && (
                <div className="amp-mobile-dropdown">
                  <a href={`mailto:${contactEmail}`} className="amp-mobile-dropdown-link">
                    {contactEmail}
                  </a>
                  <a href={contactPhoneHref} className="amp-mobile-dropdown-link">
                    {contactPhone}
                  </a>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
};

export default Header;
