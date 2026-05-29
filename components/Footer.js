"use client";
 
import Link from "next/link";
 
export default function Footer() {
  const linkStyle = {
    fontFamily: "'Inter', sans-serif",
    fontWeight: "400",
    fontSize: "16px",
    lineHeight: "24px",
    letterSpacing: "0px",
    verticalAlign: "middle"
  };

  return (
    <footer 
      className="pt-5 pb-4 mt-auto border-top position-relative overflow-hidden" 
      style={{ 
        backgroundColor: "#FFF8F6",
        borderTop: "1px solid rgba(255, 62, 29, 0.08) !important",
        color: "#4B5768"
      }}
    >
      {/* Giant Translucent Watermark in Background */}
      <div 
        className="position-absolute select-none pointer-events-none w-100 text-center" 
        style={{ 
          bottom: "-4vw", 
          left: "0", 
          fontSize: "12vw", 
          fontWeight: "900", 
          color: "rgba(255, 62, 29, 0.028)", 
          letterSpacing: "-0.04em",
          zIndex: 0,
          fontFamily: "'Inter', sans-serif"
        }}
      >
        AAVORide
      </div>

      <div className="container px-4 px-md-5 position-relative" style={{ zIndex: 1 }}>
        <div className="row g-4 justify-content-between align-items-start mb-5">
          
          {/* Brand Info Column */}
          <div className="col-12 col-lg-5 mb-4 mb-lg-0">
            <h4 
              className="mb-1" 
              style={{ 
                color: "var(--primary-color)", 
                fontFamily: "'Inter', sans-serif", 
                fontWeight: "800", 
                fontSize: "40px", 
                lineHeight: "32px", 
                letterSpacing: "-0.48px", 
                verticalAlign: "middle" 
              }}
            >
              AAVORide
            </h4>
            <span 
              className="d-block mb-3 text-muted" 
              style={{ 
                fontFamily: "'Inter', sans-serif", 
                fontWeight: "400", 
                fontSize: "16px", 
                lineHeight: "24px",
                letterSpacing: "0px",
                verticalAlign: "middle" 
              }}
            >
              Powered by AAVORide Premium Mobility.
            </span>
            <p 
              className="mb-4 text-muted" 
              style={{ 
                fontFamily: "'Inter', sans-serif", 
                fontWeight: "400", 
                fontSize: "16px", 
                lineHeight: "26px", 
                letterSpacing: "0px", 
                verticalAlign: "middle",
                maxWidth: "420px" 
              }}
            >
              Book affordable cabs with transparent pricing, verified drivers, and smooth rides across India. From quick city trips to long-distance journeys, AAVORide makes every ride stress-free and budget-friendly.
            </p>

            {/* Social Media Outline Icons */}
            <div className="d-flex align-items-center gap-2 mt-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-circle-figma">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="social-circle-figma">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-circle-figma">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-circle-figma">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-circle-figma">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
 
          {/* Quick Links Column */}
          <div className="col-6 col-md-4 col-lg-3">
            <h6 
              className="text-uppercase fw-bold text-dark mb-3" 
              style={{ fontSize: "0.85rem", letterSpacing: "1px", fontFamily: "var(--font-inter)" }}
            >
              Quick Links
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2.5">
              <li>
                <span 
                  className="text-muted"
                  style={{ ...linkStyle, cursor: "default" }}
                >
                  Home
                </span>
              </li>
              <li>
                <span 
                  className="text-muted"
                  style={{ ...linkStyle, cursor: "default" }}
                >
                  Our Services
                </span>
              </li>
              <li>
                <Link 
                  href="/join" 
                  className="text-decoration-none text-muted transition-colors hover-text-primary"
                  style={linkStyle}
                >
                  Become a Partner
                </Link>
              </li>
              <li>
                <Link 
                  href="#" 
                  className="text-decoration-none text-muted transition-colors hover-text-primary"
                  style={linkStyle}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="#" 
                  className="text-decoration-none text-muted transition-colors hover-text-primary"
                  style={linkStyle}
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
 
          {/* Contact Us Column (Figma capsule button cards) */}
          <div className="col-12 col-md-6 col-lg-3">
            <h6 
              className="text-uppercase fw-bold text-dark mb-3" 
              style={{ fontSize: "0.85rem", letterSpacing: "1px", fontFamily: "var(--font-inter)" }}
            >
              Contact Us
            </h6>
            
            <div className="d-flex flex-column gap-3">
              {/* Direct Support Email Capsule Card */}
              <div 
                className="d-flex align-items-center gap-3 bg-white p-3 rounded-4 border"
                style={{ 
                  borderColor: "rgba(255, 62, 29, 0.08) !important",
                  boxShadow: "0 4px 12px rgba(255, 62, 29, 0.02)"
                }}
              >
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: "40px", 
                    height: "40px", 
                    backgroundColor: "#FFF1EF",
                    color: "var(--primary-color)",
                    flexShrink: 0
                  }}
                >
                  <i className="bi bi-envelope-fill fs-5"></i>
                </div>
                <div>
                  <div className="text-muted fw-bold text-uppercase" style={{ fontSize: "0.62rem", letterSpacing: "0.5px" }}>
                    Email Support
                  </div>
                  <a 
                    href="mailto:support@aavoride.in" 
                    className="fw-bold text-decoration-none text-dark transition-colors hover-text-primary"
                    style={{ fontSize: "0.88rem" }}
                  >
                    support@aavoride.in
                  </a>
                </div>
              </div>

              {/* Headquarter Address Capsule Card */}
              <div 
                className="d-flex align-items-center gap-3 bg-white p-3 rounded-4 border"
                style={{ 
                  borderColor: "rgba(255, 62, 29, 0.08) !important",
                  boxShadow: "0 4px 12px rgba(255, 62, 29, 0.02)"
                }}
              >
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ 
                    width: "40px", 
                    height: "40px", 
                    backgroundColor: "#FFF1EF",
                    color: "var(--primary-color)",
                    flexShrink: 0
                  }}
                >
                  <i className="bi bi-geo-alt-fill fs-5"></i>
                </div>
                <div>
                  <div className="text-muted fw-bold text-uppercase" style={{ fontSize: "0.62rem", letterSpacing: "0.5px" }}>
                    Headquarter
                  </div>
                  <span className="fw-bold text-dark" style={{ fontSize: "0.88rem" }}>
                    Ahmedabad, India
                  </span>
                </div>
              </div>
            </div>
          </div>
 
        </div>
 
        <hr className="my-4" style={{ borderColor: "rgba(0, 0, 0, 0.06)" }} />
 
        {/* Bottom Bar: Copyright, Center Capsule Badge, and Sitemap Policy Links */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small text-muted" style={{ fontSize: "0.82rem" }}>
          
          {/* Left copyright */}
          <div className="text-center text-md-start">
            &copy; 2026 <span className="fw-bold text-dark">AAVORide Premium Mobility</span>. All rights reserved. Driven by Excellence.
          </div>

          {/* Center Pill Badge */}
          <div 
            className="d-inline-flex align-items-center gap-1.5 bg-white px-3 py-1 rounded-pill border"
            style={{ 
              borderColor: "rgba(0,0,0,0.06)", 
              fontSize: "0.76rem", 
              fontWeight: "600",
              boxShadow: "0 2px 6px rgba(0,0,0,0.01)" 
            }}
          >
            <span className="rounded-circle d-inline-block" style={{ width: "6px", height: "6px", backgroundColor: "var(--primary-color)" }}></span>
            <span className="text-dark">AAVORide</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <Link 
              href="#" 
              className="text-decoration-none text-muted transition-colors hover-text-primary"
              style={linkStyle}
            >
              Privacy Policy
            </Link>
            <Link 
              href="#" 
              className="text-decoration-none text-muted transition-colors hover-text-primary"
              style={linkStyle}
            >
              Terms of Service
            </Link>
            <Link 
              href="#" 
              className="text-decoration-none text-muted transition-colors hover-text-primary"
              style={linkStyle}
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
 
      <style jsx global>{`
        .hover-text-primary:hover {
          color: var(--primary-color) !important;
        }
        
        .social-circle-figma {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1.5px solid rgba(255, 62, 29, 0.15);
          background-color: #ffffff;
          color: var(--primary-color);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
          text-decoration: none;
          font-size: 1.05rem;
        }
 
        .social-circle-figma:hover {
          background-color: var(--primary-color);
          color: #ffffff !important;
          border-color: var(--primary-color);
          transform: translateY(-3px);
          box-shadow: 0 4px 12px rgba(255, 62, 29, 0.2);
        }
      `}</style>
    </footer>
  );
}
