"use client";

import { useState, useEffect } from "react";

export default function DriverSelector({ searchData }) {
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [negotiatedPrices, setNegotiatedPrices] = useState({});
  const [activeDriverDetail, setActiveDriverDetail] = useState(null);
  const [connectingDriver, setConnectingDriver] = useState(null);
  const [isSuccessModal, setIsSuccessModal] = useState(false);

  // Simulated drivers database
  const baseDrivers = [
    {
      id: "d1",
      name: "Rajesh Kumar",
      rating: 4.9,
      reviewsCount: 340,
      ridesCount: 680,
      languages: ["Hindi", "English", "Punjabi"],
      vehicleName: "Sedan (Maruti Dzire)",
      vehicleType: "sedan",
      seats: 4,
      experience: "8 years",
      basePrice: 1850,
      avatarBg: "#EBF8FF",
      avatarColor: "#2B6CB0",
      avatarSvg: (
        <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor">
          <circle cx="32" cy="22" r="12" />
          <path d="M9 50 C9 39, 17 38, 32 38 C47 38, 55 39, 55 50 C55 53, 53 54, 50 54 L14 54 C11 54, 9 53, 9 50 Z" />
        </svg>
      )
    },
    {
      id: "d2",
      name: "Anand Selvam",
      rating: 4.8,
      reviewsCount: 210,
      ridesCount: 420,
      languages: ["Tamil", "English", "Telugu"],
      vehicleName: "Premium SUV (Innova Crysta)",
      vehicleType: "innova-crysta",
      seats: 7,
      experience: "5 years",
      basePrice: 3200,
      avatarBg: "#FEFCBF",
      avatarColor: "#B7791F",
      avatarSvg: (
        <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor">
          <circle cx="32" cy="22" r="12" />
          <path d="M9 50 C9 39, 17 38, 32 38 C47 38, 55 39, 55 50 C55 53, 53 54, 50 54 L14 54 C11 54, 9 53, 9 50 Z" />
        </svg>
      )
    },
    {
      id: "d3",
      name: "Amit Sharma",
      rating: 4.95,
      reviewsCount: 412,
      ridesCount: 910,
      languages: ["Hindi", "English"],
      vehicleName: "SUV (Ertiga)",
      vehicleType: "suv",
      seats: 6,
      experience: "10 years",
      basePrice: 2450,
      avatarBg: "#E6FFFA",
      avatarColor: "#319795",
      avatarSvg: (
        <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor">
          <circle cx="32" cy="22" r="12" />
          <path d="M9 50 C9 39, 17 38, 32 38 C47 38, 55 39, 55 50 C55 53, 53 54, 50 54 L14 54 C11 54, 9 53, 9 50 Z" />
        </svg>
      )
    },
    {
      id: "d4",
      name: "Manpreet Singh",
      rating: 4.75,
      reviewsCount: 180,
      ridesCount: 310,
      languages: ["Punjabi", "Hindi"],
      vehicleName: "Hatchback (Maruti WagonR)",
      vehicleType: "hatchback",
      seats: 4,
      experience: "4 years",
      basePrice: 1350,
      avatarBg: "#FEEBC8",
      avatarColor: "#DD6B20",
      avatarSvg: (
        <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor">
          <circle cx="32" cy="22" r="12" />
          <path d="M9 50 C9 39, 17 38, 32 38 C47 38, 55 39, 55 50 C55 53, 53 54, 50 54 L14 54 C11 54, 9 53, 9 50 Z" />
        </svg>
      )
    },
    {
      id: "d5",
      name: "Kiran Gowda",
      rating: 4.88,
      reviewsCount: 290,
      ridesCount: 520,
      languages: ["Kannada", "English", "Hindi"],
      vehicleName: "Comfort Van (Tempo Traveller)",
      vehicleType: "comfort-van",
      seats: 10,
      experience: "6 years",
      basePrice: 4200,
      avatarBg: "#EDF2F7",
      avatarColor: "#4A5568",
      avatarSvg: (
        <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor">
          <circle cx="32" cy="22" r="12" />
          <path d="M9 50 C9 39, 17 38, 32 38 C47 38, 55 39, 55 50 C55 53, 53 54, 50 54 L14 54 C11 54, 9 53, 9 50 Z" />
        </svg>
      )
    }
  ];

  // Adjust base price depending on the ride type chosen
  const getAdjustedPrice = (driver, rideType) => {
    let multiplier = 1.0;
    if (rideType === "roundtrip") multiplier = 1.8;
    else if (rideType === "local") multiplier = 0.8;
    else if (rideType === "airport") multiplier = 0.6;

    return Math.round(driver.basePrice * multiplier);
  };

  // Initialize negotiated prices on mount or searchData change
  useEffect(() => {
    const prices = {};
    baseDrivers.forEach((driver) => {
      prices[driver.id] = getAdjustedPrice(driver, searchData?.type || "oneway");
    });
    setNegotiatedPrices(prices);
  }, [searchData]);

  // Bargain functions
  const handleBargain = (driverId, amount) => {
    setNegotiatedPrices((prev) => {
      const current = prev[driverId];
      // Limit minimum bargain price to 80% of original to keep it realistic
      const minPrice = Math.round(getAdjustedPrice(baseDrivers.find(d => d.id === driverId), searchData?.type || "oneway") * 0.85);
      const newPrice = Math.max(minPrice, current + amount);
      return {
        ...prev,
        [driverId]: newPrice
      };
    });
  };

  const handleConnect = (driver) => {
    setConnectingDriver(driver);
    setActiveDriverDetail(null);
    setTimeout(() => {
      setIsSuccessModal(true);
    }, 1500); // Simulated delay for connect/bargaining agreement
  };

  // Filter languages
  const filteredDrivers = selectedLanguage === "all"
    ? baseDrivers
    : baseDrivers.filter((driver) => driver.languages.includes(selectedLanguage));

  const pickupStr = searchData?.details?.activeTab === "local" 
    ? searchData?.details?.localCity 
    : (searchData?.details?.activeTab === "airport" ? searchData?.details?.airportAddress : searchData?.details?.pickup);

  const dropoffStr = searchData?.details?.activeTab === "local" 
    ? `Local Rental - ${searchData?.details?.localPackage}` 
    : (searchData?.details?.activeTab === "airport" ? searchData?.details?.airportName : searchData?.details?.dropoff);

  return (
    <div className="container py-2" id="results-panel">
      {/* Results Header */}
      <div className="card-premium p-4 border-0 mb-4 shadow-sm" style={{ background: "linear-gradient(135deg, #191D23 0%, #2D3748 100%)", color: "#fff" }}>
        <div className="row align-items-center g-3">
          <div className="col-12 col-md-8">
            <span className="badge bg-danger text-uppercase fw-bold px-3 py-2 mb-2" style={{ fontSize: "0.75rem", letterSpacing: "1px" }}>
              Live Driver Matches
            </span>
            <h3 className="text-white mb-2 fw-bold">Verified Driver Options Found</h3>
            <p className="mb-0 text-white-50 small d-flex flex-wrap gap-2 align-items-center">
              <i className="bi bi-geo-alt-fill text-danger"></i> {pickupStr} 
              <i className="bi bi-arrow-right text-white"></i> 
              <i className="bi bi-flag-fill text-success"></i> {dropoffStr}
              <span className="text-white-50">|</span> 
              <i className="bi bi-calendar-event"></i> {searchData?.details?.pickupDate} at {searchData?.details?.pickupTime}
            </p>
          </div>
          <div className="col-12 col-md-4 text-md-end">
            <span className="fs-6 d-block text-white-50">Compare options and connect directly</span>
            <span className="fs-5 fw-bold text-white"><i className="bi bi-patch-check-fill text-info"></i> Direct Driver Selection</span>
          </div>
        </div>
      </div>

      {/* Language filter buttons specific to AAVORide's language-based matching */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
          <i className="bi bi-translate text-danger"></i> Language Match Filters:
        </h5>
        <div className="d-flex gap-1.5 flex-wrap">
          {["all", "Hindi", "English", "Tamil", "Telugu", "Kannada", "Punjabi"].map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`btn btn-sm px-3 py-1.5 fw-semibold rounded-pill ${
                selectedLanguage === lang ? "btn-premium" : "btn-light text-muted border"
              }`}
              style={{ fontSize: "0.82rem" }}
            >
              {lang === "all" ? "All Languages" : lang}
            </button>
          ))}
        </div>
      </div>

      {/* Drivers List */}
      <div className="d-flex flex-column gap-4">
        {filteredDrivers.map((driver) => {
          const originalPrice = getAdjustedPrice(driver, searchData?.type || "oneway");
          const finalPrice = negotiatedPrices[driver.id] || originalPrice;
          const isDiscounted = finalPrice < originalPrice;

          return (
            <div 
              key={driver.id} 
              className="card-premium p-4 border border-light shadow-sm hover-border-primary w-100"
              style={{ transition: "var(--transition-smooth)" }}
            >
              <div className="row g-4 align-items-center">
                
                {/* Driver avatar and ratings */}
                <div className="col-12 col-md-3 col-lg-2.5 text-center text-md-start">
                  <div className="d-flex flex-column flex-md-row align-items-center gap-3">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center border"
                      style={{ 
                        width: "70px", 
                        height: "70px", 
                        backgroundColor: driver.avatarBg,
                        color: driver.avatarColor
                      }}
                    >
                      <div style={{ width: "38px" }}>{driver.avatarSvg}</div>
                    </div>
                    <div>
                      <h5 className="mb-1 fw-bold text-dark">{driver.name}</h5>
                      <span className="badge bg-success-subtle text-success px-2.5 py-1 rounded-pill small fw-bold">
                        <i className="bi bi-shield-check"></i> Verified Driver
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-3 d-flex justify-content-center justify-content-md-start gap-4">
                    <div>
                      <div className="text-muted small">Rating</div>
                      <div className="fw-bold d-flex align-items-center gap-1" style={{ color: "#E28743" }}>
                        <i className="bi bi-star-fill"></i> {driver.rating}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted small">Rides Done</div>
                      <div className="fw-bold text-dark">{driver.ridesCount}+</div>
                    </div>
                    <div>
                      <div className="text-muted small">Exp</div>
                      <div className="fw-bold text-dark">{driver.experience}</div>
                    </div>
                  </div>
                </div>

                {/* Driver's Vehicle & Language Tags */}
                <div className="col-12 col-md-5 col-lg-5">
                  <h6 className="text-muted text-uppercase fw-bold small mb-2" style={{ letterSpacing: "0.5px" }}>Vehicle & Spoken Languages</h6>
                  <h5 className="fw-semibold text-dark mb-3 d-flex align-items-center gap-2">
                    <i className="bi bi-car-front-fill text-danger"></i> {driver.vehicleName}
                    <span className="badge bg-light text-muted border small" style={{ fontSize: "0.75rem" }}>
                      {driver.seats} Seater
                    </span>
                  </h5>
                  <div className="d-flex gap-2 flex-wrap">
                    {driver.languages.map((lang) => (
                      <span 
                        key={lang} 
                        className="badge bg-danger-subtle text-danger px-2.5 py-1.5 rounded-3 fw-semibold"
                        style={{ fontSize: "0.72rem" }}
                      >
                        <i className="bi bi-chat-left-dots-fill me-1"></i> Speaks {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bargaining & Pricing (AAVORide USP Showcase) */}
                <div className="col-12 col-md-4 col-lg-4 text-center text-md-end border-start-md">
                  <div className="ps-md-4 d-flex flex-column justify-content-between h-100">
                    <div>
                      <h6 className="text-muted text-uppercase fw-bold small mb-1" style={{ letterSpacing: "0.5px" }}>Direct Quoted Fare</h6>
                      
                      {/* Price display with potential bargain discount */}
                      <div className="d-flex align-items-baseline justify-content-center justify-content-md-end gap-2 mb-2">
                        {isDiscounted && (
                          <span className="text-decoration-line-through text-muted small fs-6">
                            ₹{originalPrice}
                          </span>
                        )}
                        <span className="fs-2 fw-extrabold text-danger" style={{ fontWeight: "800" }}>
                          ₹{finalPrice}
                        </span>
                        <span className="text-muted small">All-incl.</span>
                      </div>

                      {/* Direct bargaining simulation utility */}
                      <div className="d-flex align-items-center justify-content-center justify-content-md-end gap-2 mb-3">
                        <button 
                          className="btn btn-outline-secondary btn-sm px-2.5 py-1 rounded-3" 
                          onClick={() => handleBargain(driver.id, -100)}
                          title="Offer ₹100 Less"
                        >
                          Bargain -₹100
                        </button>
                        <button 
                          className="btn btn-outline-secondary btn-sm px-2.5 py-1 rounded-3" 
                          onClick={() => handleBargain(driver.id, -50)}
                          title="Offer ₹50 Less"
                        >
                          Bargain -₹50
                        </button>
                        <span className="text-muted small px-1">Negotiate</span>
                      </div>
                    </div>

                    <div className="d-flex gap-2 justify-content-center justify-content-md-end">
                      <button 
                        className="btn btn-premium-outline btn-sm px-3 py-2.5"
                        onClick={() => setActiveDriverDetail(driver)}
                      >
                        <i className="bi bi-info-circle"></i> Driver Info
                      </button>
                      <button 
                        className="btn btn-premium btn-sm px-4 py-2.5"
                        onClick={() => handleConnect(driver)}
                      >
                        <i className="bi bi-telephone-fill"></i> Connect Directly
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* DRIVER INFO MODAL DIALOG */}
      {activeDriverDetail && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg">
              <div className="modal-header border-0 pb-0">
                <button type="button" className="btn-close" onClick={() => setActiveDriverDetail(null)}></button>
              </div>
              <div className="modal-body p-4 text-center">
                <div 
                  className="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-3"
                  style={{ 
                    width: "80px", 
                    height: "80px", 
                    backgroundColor: activeDriverDetail.avatarBg,
                    color: activeDriverDetail.avatarColor
                  }}
                >
                  <div style={{ width: "42px" }}>{activeDriverDetail.avatarSvg}</div>
                </div>
                <h4 className="fw-bold mb-1">{activeDriverDetail.name}</h4>
                <div className="d-flex justify-content-center gap-1 text-warning mb-3">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <span className="text-muted small ms-1">({activeDriverDetail.reviewsCount} verified reviews)</span>
                </div>

                <div className="bg-light p-3 rounded-3 text-start small mb-4">
                  <div className="row g-2">
                    <div className="col-6"><span className="text-muted">Experience:</span></div>
                    <div className="col-6 fw-semibold">{activeDriverDetail.experience}</div>
                    <div className="col-6"><span className="text-muted">Total Trips Completed:</span></div>
                    <div className="col-6 fw-semibold">{activeDriverDetail.ridesCount}+ Trips</div>
                    <div className="col-6"><span className="text-muted">Spoken Languages:</span></div>
                    <div className="col-6 fw-semibold">{activeDriverDetail.languages.join(", ")}</div>
                    <div className="col-6"><span className="text-muted">Verification Status:</span></div>
                    <div className="col-6 fw-semibold text-success"><i className="bi bi-patch-check-fill"></i> Aadhaar & DL Verified</div>
                  </div>
                </div>

                <div className="d-flex gap-2 justify-content-end">
                  <button className="btn btn-light px-4 py-2.5 rounded-3" onClick={() => setActiveDriverDetail(null)}>Close</button>
                  <button className="btn btn-premium px-4 py-2.5 rounded-3" onClick={() => handleConnect(activeDriverDetail)}>
                    <i className="bi bi-telephone-fill"></i> Connect Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONNECTING LOADER PANEL */}
      {connectingDriver && !isSuccessModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content border-0 rounded-4 shadow-lg bg-dark text-white text-center p-4">
              <div className="spinner-border text-danger mx-auto mb-3" style={{ width: "3.5rem", height: "3.5rem" }} role="status"></div>
              <h5 className="fw-bold mb-2">Connecting directly...</h5>
              <p className="text-white-50 small mb-0">Sending your booking fare of ₹{negotiatedPrices[connectingDriver.id]} to {connectingDriver.name}</p>
            </div>
          </div>
        </div>
      )}

      {/* BOOKING AGREEMENT SUCCESS MODAL */}
      {isSuccessModal && connectingDriver && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.8)", zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg text-center p-4">
              <div className="rounded-circle bg-success-subtle text-success mx-auto d-flex align-items-center justify-content-center mb-3" style={{ width: "80px", height: "80px" }}>
                <i className="bi bi-check-circle-fill fs-1"></i>
              </div>
              <h3 className="fw-bold text-success mb-2">Ride Connected!</h3>
              <h5 className="fw-semibold mb-3">Driver {connectingDriver.name} Accepted Your Offer!</h5>
              <p className="text-muted small mb-4">
                You have connected directly with the driver at the agreed transparent fare of <span className="fw-bold text-danger">₹{negotiatedPrices[connectingDriver.id]}</span>.
              </p>

              <div className="bg-light p-3 rounded-3 text-start small mb-4">
                <div className="d-flex align-items-center gap-3 border-bottom pb-2 mb-2">
                  <i className="bi bi-person-fill text-danger fs-4"></i>
                  <div>
                    <div className="text-muted" style={{ fontSize: "0.75rem" }}>Driver Name & Direct Call</div>
                    <div className="fw-bold text-dark">{connectingDriver.name} (+91 98765-XXXXX)</div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <i className="bi bi-car-front-fill text-success fs-4"></i>
                  <div>
                    <div className="text-muted" style={{ fontSize: "0.75rem" }}>Assigned Vehicle Class</div>
                    <div className="fw-bold text-dark">{connectingDriver.vehicleName} (Verified)</div>
                  </div>
                </div>
              </div>

              <div className="d-flex gap-2 justify-content-center">
                <a 
                  href={`https://wa.me/919876543210?text=Hi%20${connectingDriver.name},%20I%20just%20accepted%20your%20quote%20on%20AAVORide%20for%20₹${negotiatedPrices[connectingDriver.id]}.%20Please%20confirm%20pickup%20details!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success px-4 py-2.5 rounded-3 d-flex align-items-center gap-2"
                >
                  <i className="bi bi-whatsapp"></i> Chat on WhatsApp
                </a>
                <button 
                  className="btn btn-premium px-4 py-2.5 rounded-3" 
                  onClick={() => {
                    setIsSuccessModal(false);
                    setConnectingDriver(null);
                  }}
                >
                  Book Another Ride
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Dynamic extra CSS helper */}
      <style jsx>{`
        .border-start-md {
          border-left: 1px solid var(--border-light);
        }
        @media (max-width: 767.98px) {
          .border-start-md {
            border-left: none;
            border-top: 1px solid var(--border-light);
            padding-top: 1.5rem;
            margin-top: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
