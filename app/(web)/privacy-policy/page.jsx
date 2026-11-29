import Link from "next/link";
import {
  FaShieldAlt,
  FaUserCircle,
  FaCogs,
  FaCookieBite,
  FaShareAlt,
  FaLock,
  FaDatabase,
  FaExternalLinkAlt,
  FaUserCheck,
  FaChild,
  FaSyncAlt,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe,
  FaBuilding,
} from "react-icons/fa";

export const metadata = {
  title: "Privacy Policy | AMP Technology",
  description:
    "Read how AMP Technology collects, uses, stores and protects your personal information across our software development and solar energy services.",
  robots: "index, follow",
  alternates: { canonical: "https://amptechnology.in/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | AMP Technology",
    description:
      "Learn how AMP Technology protects your personal information.",
    url: "https://amptechnology.in/privacy-policy",
    type: "website",
  },
};

const EFFECTIVE_DATE = "November 29, 2026";

const sections = [
  {
    id: "introduction",
    icon: <FaShieldAlt />,
    title: "Introduction",
    content: (
      <>
        <p>
          Welcome to AMP Technology. We are committed to protecting your privacy
          and ensuring the security of your personal information.
        </p>
        <p>
          AMP Technology provides a range of services, including software
          development, web and mobile application development, IT solutions, and
          solar energy solutions. This Privacy Policy explains how we collect,
          use, store, process, and protect your personal information when you
          visit our website, use our services, or interact with our company.
        </p>
        <p>
          By accessing our website or using our services, you acknowledge that
          you have read and understood this Privacy Policy.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    icon: <FaUserCircle />,
    title: "Information We Collect",
    content: (
      <>
        <p>
          We may collect different types of information depending on how you
          interact with our website and services.
        </p>

        <h3 className="pp-sub">Personal Information</h3>
        <ul className="pp-list">
          <li>Full name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Company or organization name</li>
          <li>Business address</li>
          <li>Billing and contact information</li>
          <li>
            Any information you voluntarily provide through contact forms,
            inquiries, or service requests
          </li>
        </ul>

        <h3 className="pp-sub">Technical Information</h3>
        <ul className="pp-list">
          <li>IP address</li>
          <li>Browser type and version</li>
          <li>Device information</li>
          <li>Operating system</li>
          <li>Website usage data</li>
          <li>Pages visited and time spent on our website</li>
        </ul>

        <h3 className="pp-sub">Solar Energy Service Information</h3>
        <ul className="pp-list">
          <li>Installation address and location details</li>
          <li>Electricity consumption information</li>
          <li>Energy requirements</li>
          <li>Property or rooftop details relevant to solar installation</li>
          <li>Project specifications and service preferences</li>
        </ul>

        <h3 className="pp-sub">Software Development Service Information</h3>
        <ul className="pp-list">
          <li>Project requirements and specifications</li>
          <li>Business-related information</li>
          <li>Application and system requirements</li>
          <li>Technical documentation</li>
          <li>
            Information necessary for software development, maintenance, and
            support
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    icon: <FaCogs />,
    title: "How We Use Your Information",
    content: (
      <>
        <p>
          AMP Technology may use the collected information for the following
          purposes:
        </p>
        <ul className="pp-list">
          <li>
            To provide and manage our software development and solar energy
            services
          </li>
          <li>To respond to customer inquiries and service requests</li>
          <li>To prepare quotations, proposals, and project estimates</li>
          <li>To communicate project updates and service-related information</li>
          <li>To improve our website, products, and services</li>
          <li>To provide technical support and customer assistance</li>
          <li>To process payments and maintain business records</li>
          <li>To comply with applicable legal and regulatory requirements</li>
          <li>To prevent unauthorized access, fraud, and security threats</li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    icon: <FaCookieBite />,
    title: "Cookies and Tracking Technologies",
    content: (
      <>
        <p>
          Our website may use cookies and similar tracking technologies to
          improve user experience, analyze website traffic, and understand
          visitor preferences.
        </p>
        <p>Cookies help us:</p>
        <ul className="pp-list">
          <li>Improve website functionality</li>
          <li>Remember user preferences</li>
          <li>Analyze website performance</li>
          <li>Enhance overall browsing experience</li>
        </ul>
        <p>
          You can manage or disable cookies through your browser settings.
          However, disabling certain cookies may affect some website
          functionalities.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    icon: <FaShareAlt />,
    title: "Information Sharing and Disclosure",
    content: (
      <>
        <p>
          AMP Technology does not sell, rent, or trade users&apos; personal
          information to third parties. However, we may share information in the
          following circumstances:
        </p>
        <ul className="pp-list">
          <li>
            <strong>Service Providers:</strong> With trusted third-party
            providers who assist us with website hosting, software
            infrastructure, payment processing, communication, or business
            operations.
          </li>
          <li>
            <strong>Project Requirements:</strong> With authorized partners,
            contractors, or service providers when necessary to deliver software
            development or solar installation services.
          </li>
          <li>
            <strong>Legal Obligations:</strong> When disclosure is required by
            applicable laws, regulations, legal proceedings, or government
            authorities.
          </li>
          <li>
            <strong>Business Protection:</strong> When necessary to protect our
            legal rights, property, customers, or business operations.
          </li>
        </ul>
        <p>
          We take reasonable steps to ensure that any third party handling
          personal information maintains appropriate confidentiality and
          security measures.
        </p>
      </>
    ),
  },
  {
    id: "security",
    icon: <FaLock />,
    title: "Data Security",
    content: (
      <>
        <p>
          We implement reasonable technical and organizational security measures
          to protect personal information against unauthorized access,
          alteration, disclosure, loss, or misuse.
        </p>
        <p>
          These measures may include access controls, secure systems, encryption
          where appropriate, and regular security practices.
        </p>
        <p>
          However, no method of electronic transmission or data storage is
          completely secure. Therefore, we cannot guarantee absolute security of
          information transmitted or stored electronically.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    icon: <FaDatabase />,
    title: "Data Retention",
    content: (
      <>
        <p>
          We retain personal information only for as long as necessary to
          fulfill the purposes described in this Privacy Policy, provide our
          services, maintain business records, resolve disputes, and comply with
          applicable legal obligations.
        </p>
        <p>
          When personal information is no longer required, we take reasonable
          steps to delete or securely dispose of it.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    icon: <FaExternalLinkAlt />,
    title: "Third-Party Websites and Services",
    content: (
      <>
        <p>
          Our website may contain links to third-party websites, platforms, or
          services.
        </p>
        <p>
          AMP Technology is not responsible for the privacy practices, content,
          or security policies of external websites. We encourage users to
          review the privacy policies of those third-party services before
          sharing their personal information.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    icon: <FaUserCheck />,
    title: "Your Privacy Rights",
    content: (
      <>
        <p>Depending on applicable laws, you may have the right to:</p>
        <ul className="pp-list">
          <li>Request access to your personal information</li>
          <li>Request correction of inaccurate or incomplete information</li>
          <li>
            Request deletion of your personal information, subject to legal and
            contractual obligations
          </li>
          <li>Withdraw consent where processing is based on consent</li>
          <li>Raise concerns regarding the processing of your personal information</li>
        </ul>
        <p>
          To exercise these rights, please contact us using the details provided
          below.
        </p>
      </>
    ),
  },
  {
    id: "children",
    icon: <FaChild />,
    title: "Children's Privacy",
    content: (
      <>
        <p>
          Our website and services are not specifically intended for children
          under the age of 18.
        </p>
        <p>
          We do not knowingly collect personal information from children without
          appropriate consent where required by applicable law. If we become
          aware that such information has been collected improperly, we will
          take reasonable steps to address the situation.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    icon: <FaSyncAlt />,
    title: "Changes to This Privacy Policy",
    content: (
      <>
        <p>
          AMP Technology reserves the right to update or modify this Privacy
          Policy from time to time to reflect changes in our business practices,
          services, technology, or applicable legal requirements.
        </p>
        <p>
          Any updates will be published on this page along with the revised
          effective date. We encourage users to review this page periodically to
          stay informed about how we protect their information.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <style>{`
        .pp-root {
          font-family: 'Open Sans', sans-serif;
          background: linear-gradient(135deg, #f0f4ff 0%, #fff7ed 100%);
          color: #1e293b;
          min-height: 100vh;
        }

        /* ── Hero ── */
        .pp-hero {
          padding: 140px 0 70px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .pp-hero::before,
        .pp-hero::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          opacity: 0.35;
          z-index: 0;
        }
        .pp-hero::before {
          width: 320px; height: 320px;
          background: #1e50c8;
          top: -100px; left: -80px;
        }
        .pp-hero::after {
          width: 280px; height: 280px;
          background: #f97316;
          bottom: -120px; right: -60px;
        }
        .pp-hero .container { position: relative; z-index: 1; }
        .pp-hero-icon {
          width: 76px; height: 76px;
          border-radius: 22px;
          background: linear-gradient(135deg, #1e50c8, #f97316);
          color: #fff;
          font-size: 32px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          box-shadow: 0 12px 30px rgba(30,80,200,0.25);
        }
        .pp-hero h1 {
          font-size: clamp(30px, 5vw, 46px);
          font-weight: 800;
          margin-bottom: 14px;
          background: linear-gradient(90deg, #1e50c8, #f97316);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .pp-hero p {
          color: #64748b;
          max-width: 620px;
          margin: 0 auto 18px;
          font-size: 16px;
          line-height: 1.8;
        }
        .pp-badge {
          display: inline-block;
          background: #fff;
          border: 1.5px solid #dbeafe;
          color: #1e50c8;
          font-size: 13px;
          font-weight: 700;
          padding: 8px 18px;
          border-radius: 50px;
          box-shadow: 0 2px 8px rgba(30,80,200,0.08);
        }

        /* ── Layout ── */
        .pp-body { padding: 20px 0 80px; }
        .pp-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 32px;
          align-items: start;
        }

        /* ── Sidebar TOC ── */
        .pp-toc {
          position: sticky;
          top: 100px;
          background: #fff;
          border: 1.5px solid #dbeafe;
          border-radius: 18px;
          padding: 24px 20px;
          box-shadow: 0 4px 16px rgba(30,80,200,0.08);
          max-height: calc(100vh - 130px);
          overflow-y: auto;
        }
        .pp-toc-title {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #1e50c8;
          margin-bottom: 16px;
          padding-bottom: 10px;
          position: relative;
        }
        .pp-toc-title::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 36px; height: 3px;
          border-radius: 3px;
          background: linear-gradient(90deg, #1e50c8, #f97316);
        }
        .pp-toc ol {
          list-style: none;
          padding: 0;
          margin: 0;
          counter-reset: toc;
        }
        .pp-toc li { counter-increment: toc; }
        .pp-toc a {
          display: flex;
          gap: 10px;
          align-items: baseline;
          padding: 8px 10px;
          border-radius: 10px;
          color: #475569;
          font-size: 13.5px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .pp-toc a::before {
          content: counter(toc) ".";
          color: #f97316;
          font-weight: 700;
          min-width: 22px;
        }
        .pp-toc a:hover {
          background: #fff7ed;
          color: #f97316;
          padding-left: 14px;
        }

        /* ── Cards ── */
        .pp-content { display: flex; flex-direction: column; gap: 24px; }
        .pp-card {
          background: #fff;
          border: 1.5px solid #e2e8f0;
          border-radius: 18px;
          padding: 30px 32px;
          box-shadow: 0 4px 16px rgba(30,80,200,0.06);
          scroll-margin-top: 100px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .pp-card:hover {
          transform: translateY(-3px);
          border-color: #dbeafe;
          box-shadow: 0 10px 28px rgba(30,80,200,0.12);
        }
        .pp-card-head {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .pp-card-icon {
          width: 46px; height: 46px;
          border-radius: 13px;
          background: linear-gradient(135deg, #eff6ff, #fff7ed);
          border: 1.5px solid #dbeafe;
          color: #1e50c8;
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pp-card-title {
          font-size: 20px;
          font-weight: 800;
          margin: 0;
          color: #1e293b;
        }
        .pp-card-title span {
          color: #f97316;
          margin-right: 6px;
        }
        .pp-card p {
          color: #475569;
          font-size: 14.5px;
          line-height: 1.85;
          margin-bottom: 12px;
        }
        .pp-card p:last-child { margin-bottom: 0; }
        .pp-sub {
          font-size: 15px;
          font-weight: 700;
          color: #1e50c8;
          margin: 22px 0 10px;
        }
        .pp-list {
          list-style: none;
          padding: 0;
          margin: 0 0 12px;
        }
        .pp-list li {
          position: relative;
          padding-left: 26px;
          margin-bottom: 9px;
          color: #475569;
          font-size: 14.5px;
          line-height: 1.7;
        }
        .pp-list li::before {
          content: '';
          position: absolute;
          left: 0; top: 9px;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1e50c8, #f97316);
        }
        .pp-list li strong { color: #1e293b; }

        /* ── Contact card ── */
        .pp-contact {
          background: linear-gradient(135deg, #1e50c8 0%, #3b6ee8 55%, #f97316 130%);
          border: none;
          color: #fff;
        }
        .pp-contact:hover { border-color: transparent; }
        .pp-contact .pp-card-title,
        .pp-contact .pp-card-title span { color: #fff; }
        .pp-contact .pp-card-icon {
          background: rgba(255,255,255,0.18);
          border-color: rgba(255,255,255,0.35);
          color: #fff;
        }
        .pp-contact > p,
        .pp-contact .pp-card-head + p { color: rgba(255,255,255,0.9); }
        .pp-contact-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          margin: 20px 0;
        }
        .pp-contact-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.25);
          border-radius: 14px;
          padding: 14px 16px;
          color: #fff;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        a.pp-contact-item:hover {
          background: rgba(255,255,255,0.24);
          transform: translateY(-2px);
          color: #fff;
        }
        .pp-contact-item svg { margin-top: 3px; flex-shrink: 0; }
        .pp-contact-label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          opacity: 0.8;
          margin-bottom: 2px;
        }
        .pp-contact-value {
          font-size: 14px;
          font-weight: 600;
          word-break: break-word;
          line-height: 1.5;
        }

        .pp-back {
          text-align: center;
          margin-top: 10px;
        }
        .pp-back a {
          display: inline-block;
          padding: 12px 28px;
          border-radius: 50px;
          background: #fff;
          border: 1.5px solid #dbeafe;
          color: #1e50c8;
          font-weight: 700;
          font-size: 14px;
          text-decoration: none;
          box-shadow: 0 2px 8px rgba(30,80,200,0.08);
          transition: all 0.25s ease;
        }
        .pp-back a:hover {
          background: linear-gradient(90deg, #1e50c8, #f97316);
          color: #fff;
          border-color: transparent;
          transform: translateY(-2px);
        }

        /* ── Responsive ── */
        @media (max-width: 991px) {
          .pp-layout { grid-template-columns: 1fr; }
          .pp-toc { position: static; max-height: none; }
        }
        @media (max-width: 575px) {
          .pp-hero { padding: 110px 0 50px; }
          .pp-card { padding: 22px 20px; }
          .pp-contact-grid { grid-template-columns: 1fr; }
          .pp-card-title { font-size: 18px; }
        }
      `}</style>

      <main className="pp-root">
        {/* Hero */}
        <section className="pp-hero">
          <div className="container">
            <div className="pp-hero-icon">
              <FaShieldAlt />
            </div>
            <h1>Privacy Policy</h1>
            <p>
              Your privacy matters to us. Here is how AMP Technology collects,
              uses and protects your personal information.
            </p>
            <span className="pp-badge">Effective Date: {EFFECTIVE_DATE}</span>
          </div>
        </section>

        {/* Body */}
        <section className="pp-body">
          <div className="container">
            <div className="pp-layout">
              {/* Table of contents */}
              <aside className="pp-toc" aria-label="Table of contents">
                <h2 className="pp-toc-title">Contents</h2>
                <ol>
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>{s.title}</a>
                    </li>
                  ))}
                  <li>
                    <a href="#contact">Contact Us</a>
                  </li>
                </ol>
              </aside>

              {/* Sections */}
              <div className="pp-content">
                {sections.map((s, i) => (
                  <article key={s.id} id={s.id} className="pp-card">
                    <div className="pp-card-head">
                      <div className="pp-card-icon">{s.icon}</div>
                      <h2 className="pp-card-title">
                        <span>{i + 1}.</span>
                        {s.title}
                      </h2>
                    </div>
                    {s.content}
                  </article>
                ))}

                {/* Contact */}
                <article id="contact" className="pp-card pp-contact">
                  <div className="pp-card-head">
                    <div className="pp-card-icon">
                      <FaEnvelope />
                    </div>
                    <h2 className="pp-card-title">
                      <span>{sections.length + 1}.</span>Contact Us
                    </h2>
                  </div>
                  <p>
                    If you have any questions, concerns, or requests regarding
                    this Privacy Policy or the handling of your personal
                    information, please contact us:
                  </p>

                  <div className="pp-contact-grid">
                    <div className="pp-contact-item">
                      <FaBuilding />
                      <div>
                        <span className="pp-contact-label">Company</span>
                        <span className="pp-contact-value">AMP Technology</span>
                      </div>
                    </div>
                    <a
                      className="pp-contact-item"
                      href="https://amptechnology.in"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGlobe />
                      <div>
                        <span className="pp-contact-label">Website</span>
                        <span className="pp-contact-value">
                          amptechnology.in
                        </span>
                      </div>
                    </a>
                    <a
                      className="pp-contact-item"
                      href="mailto:amptechnologyoffice@gmail.com"
                    >
                      <FaEnvelope />
                      <div>
                        <span className="pp-contact-label">Email</span>
                        <span className="pp-contact-value">
                          amptechnologyoffice@gmail.com
                        </span>
                      </div>
                    </a>
                    <a className="pp-contact-item" href="tel:+918697972001">
                      <FaPhone />
                      <div>
                        <span className="pp-contact-label">Phone</span>
                        <span className="pp-contact-value">8697972001</span>
                      </div>
                    </a>
                    <a
                      className="pp-contact-item"
                      style={{ gridColumn: "1 / -1" }}
                      href={`https://maps.google.com/maps?q=${encodeURIComponent(
                        "Green Park, 33/A, Belghoria, Kolkata, West Bengal 700056"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaMapMarkerAlt />
                      <div>
                        <span className="pp-contact-label">Address</span>
                        <span className="pp-contact-value">
                          Green Park, 33/A, Belghoria, Kolkata, West Bengal
                          700056
                        </span>
                      </div>
                    </a>
                  </div>

                  <p>
                    We will make reasonable efforts to respond to privacy-related
                    inquiries in a timely manner.
                  </p>
                </article>

                <div className="pp-back">
                  <Link href="/">← Back to Home</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}