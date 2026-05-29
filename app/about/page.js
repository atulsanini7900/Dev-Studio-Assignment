import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-white">
      {/* Figma Navigation Bar */}
      <Navbar />

      <main className="flex-grow-1 w-100 pb-5">
        
        {/* ================= HERO SECTION ================= */}
        <section className="py-5 bg-white text-center text-sm-start">
          <div className="container px-4 px-md-5">
            
            {/* Breadcrumb */}
            <div className="d-flex justify-content-center justify-content-sm-center align-items-center gap-1.5 mb-3 text-muted small">
              <span className="fw-semibold text-muted">Home</span>
              <span className="text-secondary opacity-60">/</span>
              <span className="fw-bold" style={{ color: "var(--primary-color)" }}>About Us</span>
            </div>

            <div className="row justify-content-center justify-content-sm-start">
              <div className="col-12 col-lg-9 mx-auto text-center">
                
                {/* Main Headline */}
                <h1 className="main-heading-figma mb-3 text-dark">
                  Crafting Better Travel Experiences <br />
                  <span style={{ color: "var(--primary-color)" }}>Across India</span>
                </h1>

                {/* Subtitle Description */}
                <p className="subtitle-figma mx-auto mb-4 col-md-10">
                  Your Journey, Reimagined. At AAVO, we believe that every journey is more than just moving from one place to another, it’s an experience that should be seamless, comfortable, and memorable, Whether you're traveling across the city or planning a long-distance trip, AAVO is designed to redefine how you move. We are your trusted partner for multi-vehicle travel and logistics, bringing together technology, convenience, and reliability into one powerful platform. With AAVO, finding the right ride for every need is no longer a challenge it's effortless.
                </p>

                {/* Explore Rides capsule CTA */}
                <div className="mb-5 d-grid d-sm-block px-4 px-sm-0">
                  <a 
                    href="/#bookingTab" 
                    className="btn-explore-figma"
                  >
                    Explore Rides
                  </a>
                </div>

                {/* Stat Icons Row (Responsive: Stacks vertically left-aligned on Mobile, horizontal row on Desktop) */}
                <div 
                  className="d-flex flex-column flex-sm-row justify-content-center align-items-start align-items-sm-center gap-3 gap-sm-5 mt-4 border-top pt-4 col-sm-10 col-md-8 mx-auto" 
                  style={{ 
                    borderColor: "#F3F4F6 !important",
                    maxWidth: "480px"
                  }}
                >
                  {/* Rating Stat */}
                  <div className="d-flex align-items-center gap-3 ps-3 ps-sm-0">
                    <span 
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{ 
                        width: "36px", 
                        height: "36px", 
                        backgroundColor: "#ffffff", 
                        color: "var(--primary-color)",
                        border: "1.5px solid rgba(255,62,29,0.12)",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.02)"
                      }}
                    >
                      <i className="bi bi-star-fill small"></i>
                    </span>
                    <div className="text-start">
                      <div className="rating-sora-figma text-dark leading-none">4.5</div>
                      <div className="stat-label-figma">Rider Rating</div>
                    </div>
                  </div>

                  {/* Fleet Stat */}
                  <div className="d-flex align-items-center gap-3 ps-3 ps-sm-0">
                    <span 
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{ 
                        width: "36px", 
                        height: "36px", 
                        backgroundColor: "#ffffff", 
                        color: "var(--primary-color)",
                        border: "1.5px solid rgba(255,62,29,0.12)",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.02)"
                      }}
                    >
                      <i className="bi bi-shield-fill-check small"></i>
                    </span>
                    <div className="text-start">
                      <div className="rating-sora-figma text-dark leading-none">100%</div>
                      <div className="stat-label-figma">Verified Fleet</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ================= DRIVEN BY TRUST & SIMPLICITY ================= */}
        <section className="py-5" style={{ backgroundColor: "#FFF8F6" }}>
          <div className="container px-4 px-md-5 text-center">
            
            {/* Pill Tag (Our Philosophy) */}
            <span 
              className="badge px-3 py-2 rounded-pill mb-3"
              style={{ 
                backgroundColor: "#FFF1EF", 
                color: "var(--primary-color)", 
                fontSize: "0.78rem",
                fontWeight: "700" 
              }}
            >
              <i className="bi bi-check-circle-fill me-1.5"></i> Our Philosophy
            </span>

            <h2 
              className="display-6 fw-bold mb-3 text-dark"
              style={{ fontFamily: "var(--font-inter)", fontWeight: "700", letterSpacing: "-0.02em" }}
            >
              Driven By Trust &amp; Simplicity
            </h2>

            <p 
              className="text-muted mx-auto col-lg-8"
              style={{ fontFamily: "var(--font-inter)", fontSize: "1.02rem", lineHeight: "1.75", maxWidth: "700px" }}
            >
              AAVORide is redefining the way people travel by providing trusted drivers, transparent pricing, and seamless ride experiences. We believe safe, comfortable, and reliable transportation should be accessible to everyone making every journey simple, affordable, and stress-free.
            </p>

            {/* Red Underline Separator */}
            <div 
              className="mx-auto mt-4 rounded-pill" 
              style={{ width: "50px", height: "3.5px", backgroundColor: "var(--primary-color)" }}
            ></div>

          </div>
        </section>

        {/* ================= OUR MISSION SECTION ================= */}
        <section className="py-5 position-relative overflow-hidden border-0" style={{ background: "linear-gradient(270deg, #FFF1EF 0%, #FFFFFF 60%)" }}>
          <div className="container px-4 px-md-5">
            <div className="row g-5 align-items-center">
              
              {/* Left Column in Desktop / Bottom Column in Mobile: Custom Smartphone & Taxi Artwork */}
              <div className="col-12 col-lg-6 text-center order-last order-lg-first">
                <div className="mx-auto position-relative" style={{ maxWidth: "540px" }}>
                  {/* Image provided by user representing Our Mission */}
                  <img 
                    src="/our misson.png" 
                    alt="Our Mission" 
                    className="img-fluid animate-float"
                    style={{ 
                      width: "100%", 
                      height: "auto",
                      objectFit: "contain",
                      clipPath: "inset(0px 0px 0px 12px)"
                    }}
                  />
                </div>
              </div>

              {/* Right Column: Mission Text & Bullet points */}
              <div className="col-12 col-lg-6 text-start order-first order-lg-last">
                
                {/* Small Tag (The Purpose) */}
                <span className="text-danger fw-bold text-uppercase small tracking-wider mb-2 d-block" style={{ letterSpacing: "1px" }}>
                  The Purpose
                </span>
                
                <h2 
                  className="display-6 fw-bold mb-3 text-dark"
                  style={{ fontFamily: "var(--font-inter)", fontWeight: "700", letterSpacing: "-0.02em" }}
                >
                  Our Mission
                </h2>

                <p className="text-muted mb-4 small" style={{ lineHeight: "1.7" }}>
                  At AAVO, our mission is to make travel simpler, smarter, and more reliable for everyone. We aim to deliver seamless mobility experiences through trusted service, modern technology, and customer-focused transportation solutions designed for comfort, safety, and convenience.
                </p>

                {/* Custom Bullet List */}
                <div className="d-flex flex-column gap-3.5 mt-2">
                  
                  {/* Bullet 1 */}
                  <div className="d-flex align-items-start gap-3">
                    <span 
                      className="d-flex align-items-center justify-content-center rounded-circle shrink-0 mt-1"
                      style={{ 
                        width: "32px", 
                        height: "32px", 
                        backgroundColor: "rgba(255, 62, 29, 0.08)",
                        color: "var(--primary-color)",
                        fontWeight: "800"
                      }}
                    >
                      <i className="bi bi-tag-fill small"></i>
                    </span>
                    <div>
                      <h6 className="fw-bold text-dark mb-0.5" style={{ fontSize: "0.98rem" }}>Lowest Price</h6>
                      <p className="text-muted small mb-0" style={{ lineHeight: "1.5" }}>
                        Enjoy affordable rides with reliable service and uncompromised comfort on every journey.
                      </p>
                    </div>
                  </div>

                  {/* Bullet 2 */}
                  <div className="d-flex align-items-start gap-3">
                    <span 
                      className="d-flex align-items-center justify-content-center rounded-circle shrink-0 mt-1"
                      style={{ 
                        width: "32px", 
                        height: "32px", 
                        backgroundColor: "rgba(255, 62, 29, 0.08)",
                        color: "var(--primary-color)",
                        fontWeight: "800"
                      }}
                    >
                      <i className="bi bi-shield-fill-check small"></i>
                    </span>
                    <div>
                      <h6 className="fw-bold text-dark mb-0.5" style={{ fontSize: "0.98rem" }}>Smarter Mobility for Everyone</h6>
                      <p className="text-muted small mb-0" style={{ lineHeight: "1.5" }}>
                        We make everyday transportation accessible, affordable, and efficient for commuters, travelers, and businesses alike.
                      </p>
                    </div>
                  </div>

                  {/* Bullet 3 */}
                  <div className="d-flex align-items-start gap-3">
                    <span 
                      className="d-flex align-items-center justify-content-center rounded-circle shrink-0 mt-1"
                      style={{ 
                        width: "32px", 
                        height: "32px", 
                        backgroundColor: "rgba(255, 62, 29, 0.08)",
                        color: "var(--primary-color)",
                        fontWeight: "800"
                      }}
                    >
                      <i className="bi bi-geo-alt-fill small"></i>
                    </span>
                    <div>
                      <h6 className="fw-bold text-dark mb-0.5" style={{ fontSize: "0.98rem" }}>Safe Long-Distance Travel</h6>
                      <p className="text-muted small mb-0" style={{ lineHeight: "1.5" }}>
                        We are committed to delivering safe, dependable, and customer-focused transportation experiences every day.
                      </p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>
        </section>

        {/* ================= OUR VISION SECTION ================= */}
        <section className="py-5 position-relative overflow-hidden" style={{ background: "linear-gradient(90deg, #FFF1EF 0%, #FFFFFF 60%)" }}>
          <div className="container px-4 px-md-5">
            <div className="row g-5 align-items-center">
              
              {/* Left Column: Vision Details */}
              <div className="col-12 col-lg-6 text-start">
                
                {/* Small Tag */}
                <span className="text-danger fw-bold text-uppercase small tracking-wider mb-2 d-block" style={{ letterSpacing: "1px" }}>
                  The Future
                </span>
 
                <h2 
                  className="display-6 fw-bold mb-3 text-dark"
                  style={{ fontFamily: "var(--font-inter)", fontWeight: "700", letterSpacing: "-0.02em" }}
                >
                  Our Vision
                </h2>
 
                <p className="text-muted mb-4 small" style={{ lineHeight: "1.7" }}>
                  Becoming India’s most trusted travel platform by setting new standards in comfort, convenience, and seamless mobility.
                </p>
 
                {/* Highlighted Card Block */}
                <div 
                  className="p-4 rounded-4 border-0 bg-white"
                  style={{ 
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.03)"
                  }}
                >
                  <div className="d-flex align-items-start gap-3">
                    <span 
                      className="d-flex align-items-center justify-content-center rounded-3 shrink-0 mt-0.5"
                      style={{ 
                        width: "32px", 
                        height: "32px", 
                        backgroundColor: "#FFF1EF", 
                        color: "var(--primary-color)"
                      }}
                    >
                      <i className="bi bi-robot fs-6"></i>
                    </span>
                    <div>
                      <h5 className="fw-extrabold text-dark mb-2" style={{ fontFamily: "var(--font-inter)", fontSize: "1.1rem" }}>
                        Connecting People by Smarter Mobility
                      </h5>
                      <p className="text-muted small mb-0" style={{ lineHeight: "1.65" }}>
                        At AAVORide, we make travel simple, safe, and accessible for everyone. Delivering reliable rides with comfort, convenience, and trust in every journey.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: India Network Map Custom Artwork */}
              <div className="col-12 col-lg-6 text-center">
                <div className="mx-auto position-relative" style={{ maxWidth: "540px" }}>
                  {/* Image provided by user representing Our Vision network */}
                  <img 
                    src="/map india.jpg" 
                    alt="Our Vision Network Map" 
                    className="img-fluid animate-float"
                    style={{ 
                      width: "100%", 
                      height: "auto",
                      objectFit: "contain",
                      borderRadius: "28px",
                      boxShadow: "0 12px 30px rgba(0, 0, 0, 0.08)"
                    }}
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= SERVICES SECTION ================= */}
        <section className="py-5 bg-white" id="outstation-services">
          <div className="container px-4 px-md-5 text-center">
            
            {/* Centered Headline */}
            <h2 className="services-heading-figma mb-3 text-dark mx-auto col-lg-10">
              Affordable Cab Booking &amp; Outstation <br />
              Taxi <span style={{ color: "var(--primary-color)" }}>Services Across India</span>
            </h2>

            {/* Paragraph */}
            <p className="services-subtitle-figma mx-auto mb-5 col-lg-8">
              AAVORide provides reliable and affordable cab booking services for local rides, outstation
              travel, airport transfers, corporate trips, and holiday journeys across India. Travel
              comfortably with verified drivers, transparent pricing, and multiple vehicle options
              designed for every travel need.
            </p>

            {/* 3 Figma Columns Grid */}
            <div className="row g-4 row-cols-1 row-cols-md-3 justify-content-center text-start">
              
              {/* Card Column 1 */}
              <div className="col d-flex justify-content-center">
                <div className="service-card-figma">
                  {/* Image Header showing fleet */}
                  <div className="overflow-hidden" style={{ height: "180px", borderRadius: "12px", flexShrink: 0 }}>
                    <img 
                      src="/Wide range cab option.png" 
                      alt="Wide Range of Cabs" 
                      className="w-100 h-100" 
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  
                  {/* Card Title & Icon */}
                  <div className="d-flex align-items-center gap-2.5">
                    <span 
                      className="d-inline-flex align-items-center justify-content-center rounded-circle shrink-0"
                      style={{ 
                        width: "32px", 
                        height: "32px", 
                        backgroundColor: "#FFF1EF",
                        color: "var(--primary-color)"
                      }}
                    >
                      <i className="bi bi-car-front-fill fs-6"></i>
                    </span>
                    <h4 className="fw-bold text-dark mb-0" style={{ fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.01em" }}>
                      Wide Range of Cab Options
                    </h4>
                  </div>
                  
                  <p className="card-desc-figma mb-0 flex-grow-1">
                    Choose from hatchbacks, sedans, SUVs, Innova, Ertiga, and tempo travellers for city rides, family vacations, business trips, airport pickups, and long-distance outstation travel. AAVORide offers clean, comfortable, and budget-friendly vehicles for every journey.
                  </p>
                </div>
              </div>

              {/* Card Column 2 */}
              <div className="col d-flex justify-content-center">
                <div className="service-card-figma">
                  {/* Image Header showing smartphone app */}
                  <div className="overflow-hidden" style={{ height: "180px", borderRadius: "12px", flexShrink: 0 }}>
                    <img 
                      src="/Trusted friendly.png" 
                      alt="Trusted & Budget-Friendly" 
                      className="w-100 h-100" 
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  {/* Card Title & Icon */}
                  <div className="d-flex align-items-center gap-2.5">
                    <span 
                      className="d-inline-flex align-items-center justify-content-center rounded-circle shrink-0"
                      style={{ 
                        width: "32px", 
                        height: "32px", 
                        backgroundColor: "#FFF1EF",
                        color: "var(--primary-color)"
                      }}
                    >
                      <i className="bi bi-shield-fill-check fs-6"></i>
                    </span>
                    <h4 className="fw-bold text-dark mb-0" style={{ fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.01em" }}>
                      Trusted &amp; Budget-Friendly
                    </h4>
                  </div>
                  
                  <p className="card-desc-figma mb-0 flex-grow-1">
                    AAVORide makes cab booking simple with affordable fares, professional drivers, easy online booking, and 24/7 customer support. Whether you need a local taxi service or outstation cab booking, enjoy a smooth and stress-free ride experience.
                  </p>
                </div>
              </div>

              {/* Card Column 3 */}
              <div className="col d-flex justify-content-center">
                <div className="service-card-figma">
                  {/* Image Header showing popular routes */}
                  <div className="overflow-hidden" style={{ height: "180px", borderRadius: "12px", flexShrink: 0 }}>
                    <img 
                      src="/Populer routes.png" 
                      alt="Popular Routes & Travel" 
                      className="w-100 h-100" 
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  {/* Card Title & Icon */}
                  <div className="d-flex align-items-center gap-2.5">
                    <span 
                      className="d-inline-flex align-items-center justify-content-center rounded-circle shrink-0"
                      style={{ 
                        width: "32px", 
                        height: "32px", 
                        backgroundColor: "#FFF1EF",
                        color: "var(--primary-color)"
                      }}
                    >
                      <i className="bi bi-compass-fill fs-6"></i>
                    </span>
                    <h4 className="fw-bold text-dark mb-0" style={{ fontSize: "18px", lineHeight: "24px", letterSpacing: "-0.01em" }}>
                      Popular Routes &amp; Travel
                    </h4>
                  </div>
                  
                  <p className="card-desc-figma mb-0 flex-grow-1">
                    Book affordable taxi services for popular travel routes including Delhi to Jaipur, Delhi to Dehradun, Mumbai to Pune, Ahmedabad to Udaipur, Chandigarh to Manali, Rishikesh trips, Agra tours, and many more destinations.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Figma Warm-Cream Footer */}
      <Footer />
    </div>
  );
}
