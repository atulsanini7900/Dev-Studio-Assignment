"use client";

import { useState } from "react";

export default function FleetSlider() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const fleet = [
    {
      id: "hatchback",
      name: "Hatchback",
      tag: "Budget Friendly",
      desc: "Perfect for quick city rides and short road trips.",
      seats: "AC & 4 Seater",
      luggage: "2 Bags",
      category: "city",
      svg: (
        <svg viewBox="0 0 120 60" width="100%" height="100%">
          {/* Custom Stylized Premium Hatchback SVG */}
          <path d="M10 40 L20 22 C22 18, 30 18, 35 18 L65 18 C70 18, 75 14, 82 22 L98 32 C104 35, 108 38, 108 43 L108 48 C108 50, 106 50, 102 50 L94 50 C92 45, 82 45, 80 50 L40 50 C38 45, 28 45, 26 50 L14 50 C10 50, 8 48, 8 45 Z" fill="var(--primary-color)" fillOpacity="0.85" />
          <path d="M22 22 L35 22 L35 34 L18 34 Z M40 22 L65 22 L65 34 L40 34 Z M70 22 L80 22 L85 30 L70 30 Z" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="33" cy="50" r="8" fill="#111" />
          <circle cx="33" cy="50" r="3" fill="#eee" />
          <circle cx="87" cy="50" r="8" fill="#111" />
          <circle cx="87" cy="50" r="3" fill="#eee" />
        </svg>
      )
    },
    {
      id: "sedan",
      name: "Sedan",
      tag: "Comfort Ride",
      desc: "Ideal for business trips and comfortable long drives.",
      seats: "AC & 4 Seater",
      luggage: "3 Bags",
      category: "outstation",
      svg: (
        <svg viewBox="0 0 120 60" width="100%" height="100%">
          {/* Custom Stylized Premium Sedan SVG */}
          <path d="M10 40 L25 35 L38 20 C42 16, 50 16, 55 16 L80 16 C85 16, 92 20, 95 25 L108 35 L112 40 C114 42, 112 47, 108 47 L94 47 C92 42, 82 42, 80 47 L40 47 C38 42, 28 42, 26 47 L14 47 C10 47, 8 44, 8 40 Z" fill="#2B313B" />
          <path d="M30 30 L40 20 L58 20 L58 30 Z M63 20 L78 20 L84 30 L63 30 Z" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="33" cy="47" r="8.5" fill="#111" />
          <circle cx="33" cy="47" r="3" fill="#eee" />
          <circle cx="87" cy="47" r="8.5" fill="#111" />
          <circle cx="87" cy="47" r="3" fill="#eee" />
        </svg>
      )
    },
    {
      id: "suv",
      name: "SUV",
      tag: "Family Trips",
      desc: "Spacious and powerful – perfect for family outstation trips.",
      seats: "AC & 6 Seater",
      luggage: "5-6 Bags",
      category: "outstation",
      svg: (
        <svg viewBox="0 0 120 60" width="100%" height="100%">
          {/* Custom Stylized Premium SUV SVG */}
          <path d="M10 42 L12 28 C13 24, 20 22, 25 22 L72 22 C78 22, 84 15, 92 24 L108 34 C112 36, 114 40, 114 44 L114 48 L98 48 C96 42, 84 42, 82 48 L40 48 C38 42, 26 42, 24 48 L14 48 C10 48, 8 46, 8 42 Z" fill="#FF3E1D" />
          <path d="M22 26 L42 26 L42 36 L18 36 Z M48 26 L72 26 L72 36 L48 36 Z M78 26 L88 26 L94 36 L78 36 Z" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="31" cy="48" r="9.5" fill="#111" />
          <circle cx="31" cy="48" r="4" fill="#eee" />
          <circle cx="90" cy="48" r="9.5" fill="#111" />
          <circle cx="90" cy="48" r="4" fill="#eee" />
        </svg>
      )
    },
    {
      id: "innova-crysta",
      name: "Innova Crysta",
      tag: "Premium Comfort",
      desc: "Premium interior with high comfort and a smooth travel experience.",
      seats: "6-7 Seater",
      luggage: "3-4 Bags",
      category: "premium",
      svg: (
        <svg viewBox="0 0 120 60" width="100%" height="100%">
          {/* Custom Stylized Innova Crysta SVG */}
          <path d="M8 43 L12 26 C13 22, 22 20, 28 20 L78 20 C82 20, 88 16, 95 24 L112 36 C116 38, 116 43, 116 46 L116 49 L98 49 C96 43, 84 43, 82 49 L42 49 C40 43, 28 43, 26 49 L14 49 C10 49, 8 46, 8 43 Z" fill="#1A365D" />
          <path d="M25 24 L45 24 L45 36 L18 36 Z M50 24 L78 24 L78 36 L50 36 Z M82 24 L94 24 L100 36 L82 36 Z" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="33" cy="49" r="9.5" fill="#111" />
          <circle cx="33" cy="49" r="4" fill="#eee" />
          <circle cx="90" cy="49" r="9.5" fill="#111" />
          <circle cx="90" cy="49" r="4" fill="#eee" />
        </svg>
      )
    },
    {
      id: "comfort-van",
      name: "Comfort Van",
      tag: "Group Travel",
      desc: "Best choice for large group tours and corporate events.",
      seats: "8-10 Seater",
      luggage: "Large Storage",
      category: "premium",
      svg: (
        <svg viewBox="0 0 120 60" width="100%" height="100%">
          {/* Custom Stylized Comfort Van SVG */}
          <path d="M10 45 L10 20 C10 18, 15 16, 18 16 L88 16 C92 16, 96 14, 102 20 L112 28 C115 32, 115 38, 115 45 L115 48 L96 48 C94 42, 82 42, 80 48 L40 48 C38 42, 26 42, 24 48 L14 48 C10 48, 10 47, 10 45 Z" fill="#4B5768" />
          <path d="M16 20 L35 20 L35 32 L16 32 Z M40 20 L68 20 L68 32 L40 32 Z M73 20 L96 20 L102 32 L73 32 Z" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="31" cy="48" r="9.5" fill="#111" />
          <circle cx="31" cy="48" r="4" fill="#eee" />
          <circle cx="87" cy="48" r="9.5" fill="#111" />
          <circle cx="87" cy="48" r="4" fill="#eee" />
        </svg>
      )
    },
    {
      id: "innova",
      name: "Innova",
      tag: "Family Comfort",
      desc: "Spacious and comfortable rides, customized for family road trips.",
      seats: "6-7 Seater",
      luggage: "2-3 Bags",
      category: "outstation",
      svg: (
        <svg viewBox="0 0 120 60" width="100%" height="100%">
          {/* Custom Stylized Innova SVG */}
          <path d="M8 43 L12 26 C13 22, 22 20, 28 20 L78 20 C82 20, 88 16, 95 24 L112 36 C116 38, 116 43, 116 46 L116 49 L98 49 C96 43, 84 43, 82 49 L42 49 C40 43, 28 43, 26 49 L14 49 C10 49, 8 46, 8 43 Z" fill="#4A5568" />
          <path d="M25 24 L45 24 L45 36 L18 36 Z M50 24 L78 24 L78 36 L50 36 Z M82 24 L94 24 L100 36 L82 36 Z" fill="#ffffff" fillOpacity="0.9" />
          <circle cx="33" cy="49" r="9.5" fill="#111" />
          <circle cx="33" cy="49" r="4" fill="#eee" />
          <circle cx="90" cy="49" r="9.5" fill="#111" />
          <circle cx="90" cy="49" r="4" fill="#eee" />
        </svg>
      )
    }
  ];

  const filteredFleet = selectedCategory === "all" 
    ? fleet 
    : fleet.filter(car => car.category === selectedCategory);

  return (
    <div className="w-100 py-3">
      {/* Category Buttons */}
      <div className="d-flex justify-content-center gap-2 mb-4 flex-wrap">
        <button 
          className={`btn px-4 py-2 fw-semibold rounded-pill ${
            selectedCategory === "all" ? "btn-premium" : "btn-light text-muted"
          }`}
          onClick={() => setSelectedCategory("all")}
          style={{ transition: "var(--transition-smooth)", fontSize: "0.9rem" }}
        >
          All Fleet
        </button>
        <button 
          className={`btn px-4 py-2 fw-semibold rounded-pill ${
            selectedCategory === "outstation" ? "btn-premium" : "btn-light text-muted"
          }`}
          onClick={() => setSelectedCategory("outstation")}
          style={{ transition: "var(--transition-smooth)", fontSize: "0.9rem" }}
        >
          Outstation Cabs
        </button>
        <button 
          className={`btn px-4 py-2 fw-semibold rounded-pill ${
            selectedCategory === "city" ? "btn-premium" : "btn-light text-muted"
          }`}
          onClick={() => setSelectedCategory("city")}
          style={{ transition: "var(--transition-smooth)", fontSize: "0.9rem" }}
        >
          City Taxis
        </button>
        <button 
          className={`btn px-4 py-2 fw-semibold rounded-pill ${
            selectedCategory === "premium" ? "btn-premium" : "btn-light text-muted"
          }`}
          onClick={() => setSelectedCategory("premium")}
          style={{ transition: "var(--transition-smooth)", fontSize: "0.9rem" }}
        >
          Premium & Group
        </button>
      </div>

      {/* Grid Display */}
      <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-lg-3">
        {filteredFleet.map((car) => (
          <div className="col" key={car.id}>
            <div className="fleet-card h-100 p-3 card-premium shadow-sm border border-light d-flex flex-column justify-content-between">
              
              {/* SVG Visual */}
              <div className="fleet-img-container mb-3 position-relative rounded-3 w-100 bg-light p-3 animate-pulse-glow-subtle">
                <div style={{ width: "160px", height: "90px" }} className="animate-float">
                  {car.svg}
                </div>
              </div>

              {/* Card Meta */}
              <div className="px-1 flex-grow-1">
                <div className="d-flex justify-content-between align-items-baseline mb-2">
                  <h4 className="fs-5 mb-0 fw-bold">{car.name}</h4>
                  <span className="badge bg-danger-subtle text-danger px-2.5 py-1.5 rounded-pill fw-bold" style={{ fontSize: "0.68rem" }}>
                    {car.tag}
                  </span>
                </div>
                <p className="text-muted small mb-4">{car.desc}</p>
              </div>

              {/* Spec Badges */}
              <div className="d-flex gap-2 flex-wrap pt-2 border-top">
                <span className="fleet-spec-badge">
                  <i className="bi bi-wind"></i> {car.seats}
                </span>
                <span className="fleet-spec-badge">
                  <i className="bi bi-briefcase-fill"></i> {car.luggage}
                </span>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Inner subtle animation definitions */}
      <style jsx>{`
        .animate-pulse-glow-subtle {
          transition: var(--transition-smooth);
        }
        .fleet-card:hover .animate-pulse-glow-subtle {
          background: radial-gradient(circle, rgba(255, 62, 29, 0.08) 0%, rgba(255, 255, 255, 0) 80%) !important;
        }
      `}</style>
    </div>
  );
}
