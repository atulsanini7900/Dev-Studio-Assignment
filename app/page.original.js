"use client";

import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingWidget from "@/components/BookingWidget";
import FleetSlider from "@/components/FleetSlider";
import DriverSelector from "@/components/DriverSelector";

export default function Home() {
  const [searchData, setSearchData] = useState(null);
  const resultsRef = useRef(null);

  const handleSearch = (data) => {
    setSearchData(data);
    // Smooth scroll down to results
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-white">
      {/* Premium Sticky Navigation */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-grow-1">

        {/* HERO SECTION */}
        <section 
          className="position-relative py-5 py-lg-6 d-flex align-items-center"
          style={{
            background: "linear-gradient(135deg, rgba(25,29,35,0.96) 0%, rgba(45,55,72,0.9) 100%)",
            minHeight: "85vh",
            overflow: "hidden"
          }}
        >
          {/* Overlay Grid lines for premium depth */}
          <div 
            className="position-absolute inset-0 opacity-10" 
            style={{
              backgroundImage: "radial-gradient(var(--primary-color) 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }}
          ></div>

          <div className="container px-4 px-md-5 position-relative text-white my-4" style={{ zIndex: 10 }}>
            <div className="row g-5 align-items-center">
              
              {/* Hero Copy (Responsive styling matching desktop & mobile Figma) */}
              <div className="col-12 col-lg-7 text-center text-lg-start">
                <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill fw-bold text-uppercase mb-3" style={{ fontSize: "0.78rem", letterSpacing: "1px" }}>
                  <i className="bi bi-star-fill"></i> India's #1 Driver-Direct Platform
                </span>
                <h1 className="display-4 fw-extrabold text-white leading-tight mb-4" style={{ fontWeight: "800", lineHeight: "1.15" }}>
                  Choose your <span style={{ color: "var(--primary-color)" }}>driver.</span> <br className="d-none d-md-block" />
                  Book <span style={{ color: "var(--primary-color)" }}>outstation taxis</span> &amp; car rentals easily.
                </h1>
                <p className="lead text-white-50 mb-4 col-lg-10 fs-6 fs-md-5" style={{ lineHeight: "1.7" }}>
                  Experience India's first direct ride-booking app. Skip middle-men commissions, compare transparent driver quotes, pick based on language preference, and bargain directly! Travel smarter, safer, and stress-free.
                </p>
                
                {/* Download Google Play CTA badge */}
                <div className="d-flex justify-content-center justify-content-lg-start gap-3 flex-wrap">
                  <a 
                    href="https://play.google.com/store/apps/details?id=com.aavoride" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-premium px-4 py-3 shadow-lg"
                  >
                    <i className="bi bi-google-play fs-5"></i>
                    <div className="text-start d-inline-block ms-2">
                      <div style={{ fontSize: "0.68rem", fontWeight: "400" }} className="text-uppercase text-white-50">Download App</div>
                      <div style={{ fontSize: "0.9rem", fontWeight: "700" }}>Get AAVORide</div>
                    </div>
                  </a>
                  <a href="#services" className="btn btn-premium-outline px-4 py-3">
                    Explore Fleet Options
                  </a>
                </div>
              </div>

              {/* Dynamic Interactive Booking Form */}
              <div className="col-12 col-lg-5">
                <div className="animate-float">
                  <BookingWidget onSearch={handleSearch} />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* DRIVER RESULTS LISTING (SCROLLED INTO VIEW ON SEARCH) */}
        {searchData && (
          <section ref={resultsRef} className="bg-light py-5 scroll-margin-top" style={{ scrollMarginTop: "80px" }}>
            <div className="container px-4 px-md-5">
              <DriverSelector searchData={searchData} />
            </div>
          </section>
        )}

        {/* WHY CHOOSE AAVORIDE SECTION */}
        <section className="bg-white" id="why-ride">
          <div className="container px-4 px-md-5">
            
            <div className="text-center mb-5 max-w-2xl mx-auto">
              <span className="text-danger fw-bold text-uppercase small tracking-wider" style={{ letterSpacing: "1.5px" }}>The AAVORide Edge</span>
              <h2 className="display-6 fw-bold mt-2 mb-3">Why Ride with AAVORide?</h2>
              <p className="text-muted col-lg-8 mx-auto">
                With AAVORide, you are not just booking a cab — you are choosing your verified travel partner with full transparent pricing.
              </p>
            </div>

            <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-lg-3">
              
              {/* Feature 1 */}
              <div className="col">
                <div className="card-premium h-100 border border-light">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="d-flex align-items-center justify-content-center bg-danger text-white rounded-3 fw-bold fs-5" style={{ width: "42px", height: "42px" }}>
                      1
                    </span>
                    <i className="bi bi-shield-fill-check fs-2 text-danger"></i>
                  </div>
                  <h3 className="fs-5 fw-bold mb-2">Verified Drivers</h3>
                  <p className="text-muted small mb-0" style={{ lineHeight: "1.6" }}>
                    All drivers are background verified (Aadhaar & Driving License checks) to ensure a safe, secure, and reliable ride experience for every journey.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="col">
                <div className="card-premium h-100 border border-light">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="d-flex align-items-center justify-content-center bg-danger text-white rounded-3 fw-bold fs-5" style={{ width: "42px", height: "42px" }}>
                      2
                    </span>
                    <i className="bi bi-tag-fill fs-2 text-danger"></i>
                  </div>
                  <h3 className="fs-5 fw-bold mb-2">Transparent Pricing</h3>
                  <p className="text-muted small mb-0" style={{ lineHeight: "1.6" }}>
                    No hidden charges, zero aggregator commissions. Compare clear, upfront pricing quotes sent directly by drivers before you make any booking.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="col">
                <div className="card-premium h-100 border border-light">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="d-flex align-items-center justify-content-center bg-danger text-white rounded-3 fw-bold fs-5" style={{ width: "42px", height: "42px" }}>
                      3
                    </span>
                    <i className="bi bi-headset fs-2 text-danger"></i>
                  </div>
                  <h3 className="fs-5 fw-bold mb-2">24/7 Support</h3>
                  <p className="text-muted small mb-0" style={{ lineHeight: "1.6" }}>
                    Our dedicated support team is available round the clock to assist you anytime, ensuring a smooth, worry-free outstation travel experience.
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="col">
                <div className="card-premium h-100 border border-light">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="d-flex align-items-center justify-content-center bg-danger text-white rounded-3 fw-bold fs-5" style={{ width: "42px", height: "42px" }}>
                      4
                    </span>
                    <i className="bi bi-sparkles fs-2 text-danger"></i>
                  </div>
                  <h3 className="fs-5 fw-bold mb-2">Safe &amp; Sanitized Cars</h3>
                  <p className="text-muted small mb-0" style={{ lineHeight: "1.6" }}>
                    Travel in clean, regularly sanitized, and well-maintained vehicles designed to keep your outstation journey highly comfortable.
                  </p>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="col">
                <div className="card-premium h-100 border border-light">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="d-flex align-items-center justify-content-center bg-danger text-white rounded-3 fw-bold fs-5" style={{ width: "42px", height: "42px" }}>
                      5
                    </span>
                    <i className="bi bi-people-fill fs-2 text-danger"></i>
                  </div>
                  <h3 className="fs-5 fw-bold mb-2">No Middlemen</h3>
                  <p className="text-muted small mb-0" style={{ lineHeight: "1.6" }}>
                    Connect and book directly with your driver with no intermediaries, yielding faster communication and highly competitive bargaining rates.
                  </p>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="col">
                <div className="card-premium h-100 border border-light">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="d-flex align-items-center justify-content-center bg-danger text-white rounded-3 fw-bold fs-5" style={{ width: "42px", height: "42px" }}>
                      6
                    </span>
                    <i className="bi bi-check-circle-fill fs-2 text-danger"></i>
                  </div>
                  <h3 className="fs-5 fw-bold mb-2">Easy Booking Process</h3>
                  <p className="text-muted small mb-0" style={{ lineHeight: "1.6" }}>
                    An extremely intuitive experience. Book your outstation ride in just three simple steps: input details, compare drivers, and ride!
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* UNIQUE LANGUAGE & BARGAIN USP MATCHING SECTION */}
        <section className="bg-light py-5">
          <div className="container px-4 px-md-5">
            <div className="row g-5 align-items-center">
              
              <div className="col-12 col-lg-6 text-center text-lg-start">
                <span className="text-danger fw-bold text-uppercase small tracking-wider" style={{ letterSpacing: "1px" }}>
                  Revolutionary Booking Feature
                </span>
                <h2 className="display-6 fw-bold mt-2 mb-4">Language-Based Driver Matching</h2>
                <p className="text-muted mb-4" style={{ lineHeight: "1.7" }}>
                  Miscommunication during long outstation road trips can be highly stressful. With AAVORide, we match you directly with verified drivers who speak your preferred language (Hindi, English, Tamil, Telugu, Kannada, Punjabi, etc.).
                </p>
                
                <div className="row g-3 mb-4">
                  <div className="col-12 col-sm-6">
                    <div className="d-flex align-items-center gap-3">
                      <span className="d-inline-flex align-items-center justify-content-center bg-danger-subtle text-danger rounded-circle fs-5" style={{ width: "45px", height: "45px" }}>
                        <i className="bi bi-translate"></i>
                      </span>
                      <div>
                        <h6 className="fw-bold mb-0">6+ Languages</h6>
                        <span className="text-muted small">Choose your preference</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6">
                    <div className="d-flex align-items-center gap-3">
                      <span className="d-inline-flex align-items-center justify-content-center bg-danger-subtle text-danger rounded-circle fs-5" style={{ width: "45px", height: "45px" }}>
                        <i className="bi bi-wallet2"></i>
                      </span>
                      <div>
                        <h6 className="fw-bold mb-0">Bargain Directly</h6>
                        <span className="text-muted small">Pay the driver directly</span>
                      </div>
                    </div>
                  </div>
                </div>

                <a href="#bookingTab" className="btn btn-premium px-4 py-2.5">
                  Try Booking Widget
                </a>
              </div>

              {/* Graphic container demonstrating driver rating/verification */}
              <div className="col-12 col-lg-6">
                <div className="card-premium p-4 shadow-lg border-0 bg-white rounded-4 position-relative">
                  <div className="d-flex align-items-center gap-3 border-bottom pb-3 mb-3">
                    <div className="bg-success-subtle text-success p-2 rounded-circle">
                      <i className="bi bi-shield-fill-check fs-4"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-0">AAVORide Verification System</h6>
                      <span className="text-muted small">100% Background Check Guarantee</span>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <div className="bg-light p-2.5 rounded-3 d-flex justify-content-between align-items-center">
                      <span className="small text-muted"><i className="bi bi-person-badge-fill me-2 text-danger"></i> Aadhaar Verification</span>
                      <span className="badge bg-success-subtle text-success fw-bold">Active</span>
                    </div>
                    <div className="bg-light p-2.5 rounded-3 d-flex justify-content-between align-items-center">
                      <span className="small text-muted"><i className="bi bi-card-text me-2 text-danger"></i> Driving License Authenticity</span>
                      <span className="badge bg-success-subtle text-success fw-bold">Verified</span>
                    </div>
                    <div className="bg-light p-2.5 rounded-3 d-flex justify-content-between align-items-center">
                      <span className="small text-muted"><i className="bi bi-clipboard2-check-fill me-2 text-danger"></i> Criminal History Check</span>
                      <span className="badge bg-success-subtle text-success fw-bold">Clean Record</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FLEET SHOWCASE SECTION */}
        <section className="bg-white" id="services">
          <div className="container px-4 px-md-5">
            
            <div className="text-center mb-5 max-w-2xl mx-auto">
              <span className="text-danger fw-bold text-uppercase small tracking-wider" style={{ letterSpacing: "1.5px" }}>Our Vehicles</span>
              <h2 className="display-6 fw-bold mt-2 mb-3">Cabs for Every Travel Need</h2>
              <p className="text-muted col-lg-8 mx-auto">
                Flexible, comfortable, and affordable outstation and local ride options designed for every type of journey.
              </p>
            </div>

            <FleetSlider />

          </div>
        </section>

        {/* DOWNLOAD APP BANNER CALLOUT */}
        <section 
          className="py-5"
          style={{
            background: "linear-gradient(135deg, var(--primary-color) 0%, #d83115 100%)",
            color: "#ffffff"
          }}
        >
          <div className="container px-4 px-md-5">
            <div className="row align-items-center g-4 justify-content-between">
              <div className="col-12 col-lg-8 text-center text-lg-start">
                <h2 className="display-6 fw-bold text-white mb-3">Experience AAVORide on Your Device</h2>
                <p className="lead mb-0 text-white-80 fs-6 fs-md-5">
                  Book rides on the go, chat directly with verified drivers, and experience a stress-free travel experience across India. Get the app now!
                </p>
              </div>
              <div className="col-12 col-lg-4 text-center text-lg-end">
                <a 
                  href="https://play.google.com/store/apps/details?id=com.aavoride" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-light btn-lg px-4 py-3 shadow-lg hover-scale transition-transform d-inline-flex align-items-center gap-3 rounded-3"
                >
                  <i className="bi bi-play-btn-fill fs-2" style={{ color: "var(--primary-color)" }}></i>
                  <div className="text-start">
                    <div className="text-muted text-uppercase fw-bold" style={{ fontSize: "0.62rem" }}>Get it on</div>
                    <div className="fw-bold text-dark" style={{ fontSize: "1.1rem" }}>Google Play Store</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
