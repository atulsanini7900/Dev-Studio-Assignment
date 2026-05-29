"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const isLinkActive = (path) => {
    return pathname === path;
  };

  const isAboutActive = pathname === "/" || pathname === "/about";

  return (
    <nav className="navbar navbar-expand-md navbar-premium sticky-top py-3 shadow-sm" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
      <div className="container px-4 px-md-5">
        
        {/* Brand Logo */}
        <Link 
          href="/" 
          className="navbar-brand fs-4 fw-extrabold tracking-tight d-flex align-items-center"
          style={{ color: "var(--primary-color)", fontWeight: "800" }}
        >
          AAVORide
        </Link>

        {/* Mobile Toggle Button */}
        <button 
          className="navbar-toggler border-0 p-1" 
          type="button" 
          aria-expanded={isOpen} 
          aria-label="Toggle navigation"
          onClick={toggleMenu}
          style={{ outline: "none" }}
        >
          <span className="fs-3">
            {isOpen ? <i className="bi bi-x-lg"></i> : <i className="bi bi-list"></i>}
          </span>
        </button>

        {/* Desktop Links */}
        <div className="collapse navbar-collapse d-none d-md-flex justify-content-between align-items-center" id="navbarContent">
          <ul className="navbar-nav mx-auto gap-4">
            <li className="nav-item">
              <span 
                className="nav-link fw-semibold px-2 py-1"
                style={{
                  color: "#424242",
                  fontSize: "0.95rem",
                  cursor: "default"
                }}
              >
                Home
              </span>
            </li>
            <li className="nav-item">
              <span 
                className="nav-link fw-semibold px-2 py-1"
                style={{
                  color: "#424242",
                  fontSize: "0.95rem",
                  cursor: "default"
                }}
              >
                Services
              </span>
            </li>
            <li className="nav-item">
              <Link 
                href="/about" 
                className="nav-link fw-semibold px-2 py-1 transition-colors"
                style={{
                  color: isAboutActive ? "var(--primary-color)" : "#424242",
                  fontSize: "0.95rem"
                }}
              >
                About Us
              </Link>
            </li>
          </ul>
          
          <div className="d-flex align-items-center">
            <Link 
              href="/join" 
              className="btn fw-bold px-4 py-2.5 rounded-pill"
              style={{ 
                backgroundColor: "var(--primary-color)", 
                color: "#ffffff",
                fontSize: "0.9rem",
                boxShadow: "0 4px 10px rgba(255, 62, 29, 0.2)"
              }}
            >
              Become A Driver Partner
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div 
        className={`w-full bg-white border-bottom shadow-sm d-md-none overflow-hidden transition-all duration-300 ${
          isOpen ? "d-block opacity-100 py-3" : "d-none opacity-0"
        }`}
        style={{
          transition: "var(--transition-smooth)"
        }}
      >
        <div className="container px-4">
          <ul className="navbar-nav flex-column text-center gap-2 mb-3">
            <li className="nav-item">
              <span 
                className="nav-link py-2 fw-semibold"
                style={{
                  color: "#424242",
                  fontSize: "1rem",
                  cursor: "default"
                }}
              >
                Home
              </span>
            </li>
            <li className="nav-item">
              <span 
                className="nav-link py-2 fw-semibold"
                style={{
                  color: "#424242",
                  fontSize: "1rem",
                  cursor: "default"
                }}
              >
                Services
              </span>
            </li>
            <li className="nav-item">
              <Link 
                href="/about" 
                className="nav-link py-2 fw-semibold"
                onClick={() => setIsOpen(false)}
                style={{
                  color: isAboutActive ? "var(--primary-color)" : "#424242",
                  fontSize: "1rem"
                }}
              >
                About Us
              </Link>
            </li>
          </ul>
          <div className="text-center pb-2">
            <Link 
              href="/join" 
              className="btn btn-premium w-100 py-2.5 rounded-pill"
              onClick={() => setIsOpen(false)}
            >
              Become A Driver Partner
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
