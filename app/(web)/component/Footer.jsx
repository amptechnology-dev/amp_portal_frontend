import Image from "next/image";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Gallery", href: "#gallery" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <style>{`
        .footer-root {
          background: linear-gradient(135deg, #f0f4ff 0%, #fff7ed 100%);
          color: #000;
          padding-top: 34px;
          font-family: 'Open Sans', sans-serif;
        }

        .footer-section-title {
          font-size: 15px;
          font-weight: 600;
          color: #000;
          margin-bottom: 14px;
        }

        .footer-company-name {
          font-size: 24px;
          font-weight: 700;
          color: #000;
          margin-bottom: 10px;
        }

        .footer-tagline {
          color: #575757;
          font-size: 16px;
          line-height: 1.5;
          margin-bottom: 0;
          max-width: 230px;
        }

        .footer-nav-link {
          color: #575757;
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-nav-link:hover {
          color: #000;
        }

        .footer-text {
          color: #575757;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.45;
          margin: 0 0 12px;
          max-width: 280px;
        }

        .footer-contact-link {
          color: #575757;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .footer-contact-link:hover {
          color: #000;
        }

        .footer-bottom {
          padding: 18px 0 28px;
        }

        .footer-bottom p {
          margin: 0;
          color: #000;
          font-size: 15px;
          font-weight: 500;
        }

        .footer-bottom-name {
          font-weight: 500;
        }

        @media (max-width: 767px) {
          .footer-root {
            padding-top: 30px;
          }

          .footer-company-name {
            font-size: 22px;
          }

          .footer-tagline,
          .footer-nav-link,
          .footer-text {
            font-size: 15px;
          }

          .footer-bottom {
            padding: 14px 0 24px;
          }
        }
      `}</style>

      <footer className="footer-root">
        <div className="container">
          <div className="row g-4 pb-3">
            <div className="col-lg-4 col-md-6">
              <div style={{ marginBottom: "10px" }}>
                <Image
                  src="/logoimage.jpeg"
                  alt="AMP Technology"
                  width={58}
                  height={42}
                  style={{ width: "58px", height: "42px", objectFit: "contain" }}
                />
              </div>

              <div className="footer-company-name">AMP Technology</div>

              <p className="footer-tagline">
                Providing reliable tech solutions since day one. Committed to
                quality, innovation, and customer satisfaction.
              </p>
            </div>

            <div className="col-lg-2 col-md-6 col-sm-6">
              <h6 className="footer-section-title">Quick Links</h6>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {quickLinks.map(({ label, href }) => (
                  <li key={label} style={{ marginBottom: "9px" }}>
                    <a href={href} className="footer-nav-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6">
              <h6 className="footer-section-title">Contact Us</h6>
              <p className="footer-text">
                Green Park, 33/A, Belghoria, Kolkata, West Bengal 700056
              </p>
              <p className="footer-text">
                <a
                  href="mailto:amptechnologyoffice@gmail.com"
                  className="footer-contact-link"
                >
                  amptechnologyoffice@gmail.com
                </a>
              </p>
              <p className="footer-text">
                <a href="tel:+918697972001" className="footer-contact-link">
                  +91 8697972001
                </a>
              </p>
            </div>

            <div className="col-lg-3 col-md-6">
              <h6 className="footer-section-title">Find Us</h6>
              <p className="footer-text">Green Park, 33/A</p>
              <p className="footer-text">Belghoria, Kolkata</p>
              <p className="footer-text">West Bengal 700056</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="footer-bottom-name">AMP Technology</span>. All
              Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
