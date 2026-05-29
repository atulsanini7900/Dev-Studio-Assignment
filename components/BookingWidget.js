"use client";

import { useState } from "react";

export default function BookingWidget({ onSearch }) {
  const [activeTab, setActiveTab] = useState("oneway");
  const [formData, setFormData] = useState({
    pickup: "Delhi (NCR)",
    dropoff: "Jaipur, Rajasthan",
    pickupDate: new Date(Date.now() + 86400000).toISOString().split("T")[0], // Tomorrow
    pickupTime: "10:00",
    returnDate: new Date(Date.now() + 172800000).toISOString().split("T")[0], // Day after tomorrow
    localCity: "Bangalore",
    localPackage: "8hrs - 80km",
    airportType: "drop",
    airportName: "Kempegowda Int'l Airport (BLR)",
    airportAddress: "Whitefield, Bangalore",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear errors on change
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    if (activeTab === "oneway" || activeTab === "roundtrip") {
      if (!formData.pickup.trim()) newErrors.pickup = "Pickup location is required";
      if (!formData.dropoff.trim()) newErrors.dropoff = "Drop-off location is required";
      if (!formData.pickupDate) newErrors.pickupDate = "Date is required";
      if (!formData.pickupTime) newErrors.pickupTime = "Time is required";
      if (activeTab === "roundtrip" && !formData.returnDate) {
        newErrors.returnDate = "Return date is required";
      }
    } else if (activeTab === "local") {
      if (!formData.localCity.trim()) newErrors.localCity = "City is required";
      if (!formData.pickupDate) newErrors.pickupDate = "Date is required";
      if (!formData.pickupTime) newErrors.pickupTime = "Time is required";
    } else if (activeTab === "airport") {
      if (!formData.airportAddress.trim()) newErrors.airportAddress = "Address is required";
      if (!formData.pickupDate) newErrors.pickupDate = "Date is required";
      if (!formData.pickupTime) newErrors.pickupTime = "Time is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Trigger callback with clean data
      if (onSearch) {
        onSearch({
          type: activeTab,
          details: { ...formData, activeTab }
        });
      }
    }
  };

  return (
    <div className="card-glass p-3 p-md-4 border-0 w-100 shadow-lg position-relative" style={{ zIndex: 20 }}>
      {/* Dynamic Tab Headers */}
      <ul className="nav nav-pills booking-tabs mb-4 flex-wrap flex-md-nowrap" id="bookingTab" role="tablist">
        <li className="nav-item flex-fill" role="presentation">
          <button 
            className={`nav-link w-100 ${activeTab === "oneway" ? "active" : ""}`}
            onClick={() => handleTabChange("oneway")}
            type="button"
          >
            <i className="bi bi-arrow-right-short d-none d-sm-inline"></i> One Way
          </button>
        </li>
        <li className="nav-item flex-fill" role="presentation">
          <button 
            className={`nav-link w-100 ${activeTab === "roundtrip" ? "active" : ""}`}
            onClick={() => handleTabChange("roundtrip")}
            type="button"
          >
            <i className="bi bi-arrow-left-right d-none d-sm-inline"></i> Round Trip
          </button>
        </li>
        <li className="nav-item flex-fill" role="presentation">
          <button 
            className={`nav-link w-100 ${activeTab === "local" ? "active" : ""}`}
            onClick={() => handleTabChange("local")}
            type="button"
          >
            <i className="bi bi-clock d-none d-sm-inline"></i> Local Hourly
          </button>
        </li>
        <li className="nav-item flex-fill" role="presentation">
          <button 
            className={`nav-link w-100 ${activeTab === "airport" ? "active" : ""}`}
            onClick={() => handleTabChange("airport")}
            type="button"
          >
            <i className="bi bi-airplane d-none d-sm-inline"></i> Airport Transfer
          </button>
        </li>
      </ul>

      {/* Form Content */}
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          
          {/* TAB 1 & 2: ONEWAY AND ROUNDTRIP */}
          {(activeTab === "oneway" || activeTab === "roundtrip") && (
            <>
              <div className="col-12 col-md-6 col-lg-3">
                <label className="form-label small fw-bold text-muted">Pickup Location</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 rounded-start-3">
                    <i className="bi bi-geo-alt-fill text-danger"></i>
                  </span>
                  <input 
                    type="text" 
                    name="pickup"
                    className={`form-control bg-light form-premium-control border-start-0 rounded-end-3 ${errors.pickup ? "is-invalid" : ""}`}
                    placeholder="Enter pickup city/address"
                    value={formData.pickup}
                    onChange={handleInputChange}
                  />
                  {errors.pickup && <div className="invalid-feedback">{errors.pickup}</div>}
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-3">
                <label className="form-label small fw-bold text-muted">Drop-off Location</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 rounded-start-3">
                    <i className="bi bi-flag-fill text-success"></i>
                  </span>
                  <input 
                    type="text" 
                    name="dropoff"
                    className={`form-control bg-light form-premium-control border-start-0 rounded-end-3 ${errors.dropoff ? "is-invalid" : ""}`}
                    placeholder="Enter drop-off city/address"
                    value={formData.dropoff}
                    onChange={handleInputChange}
                  />
                  {errors.dropoff && <div className="invalid-feedback">{errors.dropoff}</div>}
                </div>
              </div>

              <div className="col-6 col-md-3 col-lg-2">
                <label className="form-label small fw-bold text-muted">Pickup Date</label>
                <input 
                  type="date" 
                  name="pickupDate"
                  className={`form-control bg-light form-premium-control rounded-3 ${errors.pickupDate ? "is-invalid" : ""}`}
                  value={formData.pickupDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={handleInputChange}
                />
                {errors.pickupDate && <div className="invalid-feedback">{errors.pickupDate}</div>}
              </div>

              <div className="col-6 col-md-3 col-lg-2">
                <label className="form-label small fw-bold text-muted">Time</label>
                <input 
                  type="time" 
                  name="pickupTime"
                  className={`form-control bg-light form-premium-control rounded-3 ${errors.pickupTime ? "is-invalid" : ""}`}
                  value={formData.pickupTime}
                  onChange={handleInputChange}
                />
                {errors.pickupTime && <div className="invalid-feedback">{errors.pickupTime}</div>}
              </div>

              {activeTab === "roundtrip" && (
                <div className="col-12 col-md-6 col-lg-2">
                  <label className="form-label small fw-bold text-muted">Return Date</label>
                  <input 
                    type="date" 
                    name="returnDate"
                    className={`form-control bg-light form-premium-control rounded-3 ${errors.returnDate ? "is-invalid" : ""}`}
                    value={formData.returnDate}
                    min={formData.pickupDate}
                    onChange={handleInputChange}
                  />
                  {errors.returnDate && <div className="invalid-feedback">{errors.returnDate}</div>}
                </div>
              )}
            </>
          )}

          {/* TAB 3: LOCAL HOURLY RENTAL */}
          {activeTab === "local" && (
            <>
              <div className="col-12 col-md-6 col-lg-4">
                <label className="form-label small fw-bold text-muted">Select City</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 rounded-start-3">
                    <i className="bi bi-geo-alt-fill text-danger"></i>
                  </span>
                  <input 
                    type="text" 
                    name="localCity"
                    className={`form-control bg-light form-premium-control border-start-0 rounded-end-3 ${errors.localCity ? "is-invalid" : ""}`}
                    placeholder="Enter city for local rental"
                    value={formData.localCity}
                    onChange={handleInputChange}
                  />
                  {errors.localCity && <div className="invalid-feedback">{errors.localCity}</div>}
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-4">
                <label className="form-label small fw-bold text-muted">Rental Package</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 rounded-start-3">
                    <i className="bi bi-clock-fill text-primary"></i>
                  </span>
                  <select 
                    name="localPackage"
                    className="form-select bg-light form-premium-control border-start-0 rounded-end-3"
                    value={formData.localPackage}
                    onChange={handleInputChange}
                  >
                    <option value="4hrs - 40km">4 Hours & 40 Kilometers</option>
                    <option value="8hrs - 80km">8 Hours & 80 Kilometers (Highly Popular)</option>
                    <option value="12hrs - 120km">12 Hours & 120 Kilometers</option>
                    <option value="24hrs - 240km">24 Hours & 240 Kilometers</option>
                  </select>
                </div>
              </div>

              <div className="col-6 col-md-6 col-lg-2">
                <label className="form-label small fw-bold text-muted">Pickup Date</label>
                <input 
                  type="date" 
                  name="pickupDate"
                  className="form-control bg-light form-premium-control rounded-3"
                  value={formData.pickupDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={handleInputChange}
                />
              </div>

              <div className="col-6 col-md-6 col-lg-2">
                <label className="form-label small fw-bold text-muted">Time</label>
                <input 
                  type="time" 
                  name="pickupTime"
                  className="form-control bg-light form-premium-control rounded-3"
                  value={formData.pickupTime}
                  onChange={handleInputChange}
                />
              </div>
            </>
          )}

          {/* TAB 4: AIRPORT TRANSFER */}
          {activeTab === "airport" && (
            <>
              <div className="col-12 col-md-6 col-lg-3">
                <label className="form-label small fw-bold text-muted">Transfer Type</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 rounded-start-3">
                    <i className="bi bi-arrows-vertical text-warning"></i>
                  </span>
                  <select 
                    name="airportType"
                    className="form-select bg-light form-premium-control border-start-0 rounded-end-3"
                    value={formData.airportType}
                    onChange={handleInputChange}
                  >
                    <option value="drop">Drop to Airport</option>
                    <option value="pickup">Pickup from Airport</option>
                  </select>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-3">
                <label className="form-label small fw-bold text-muted">Select Airport</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 rounded-start-3">
                    <i className="bi bi-airplane-fill text-primary"></i>
                  </span>
                  <select 
                    name="airportName"
                    className="form-select bg-light form-premium-control border-start-0 rounded-end-3"
                    value={formData.airportName}
                    onChange={handleInputChange}
                  >
                    <option value="Kempegowda Int'l Airport (BLR)">Kempegowda Int'l Airport (BLR), Bangalore</option>
                    <option value="Indira Gandhi Int'l Airport (DEL)">Indira Gandhi Int'l Airport (DEL), Delhi</option>
                    <option value="Chhatrapati Shivaji Airport (BOM)">Chhatrapati Shivaji Int'l Airport (BOM), Mumbai</option>
                    <option value="Chennai Int'l Airport (MAA)">Chennai Int'l Airport (MAA), Chennai</option>
                  </select>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-3">
                <label className="form-label small fw-bold text-muted">
                  {formData.airportType === "drop" ? "Pickup Location Address" : "Drop-off Location Address"}
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 rounded-start-3">
                    <i className="bi bi-geo-alt-fill text-danger"></i>
                  </span>
                  <input 
                    type="text" 
                    name="airportAddress"
                    className={`form-control bg-light form-premium-control border-start-0 rounded-end-3 ${errors.airportAddress ? "is-invalid" : ""}`}
                    placeholder="Enter city area / hotel / address"
                    value={formData.airportAddress}
                    onChange={handleInputChange}
                  />
                  {errors.airportAddress && <div className="invalid-feedback">{errors.airportAddress}</div>}
                </div>
              </div>

              <div className="col-6 col-md-3 col-lg-1.5">
                <label className="form-label small fw-bold text-muted">Pickup Date</label>
                <input 
                  type="date" 
                  name="pickupDate"
                  className="form-control bg-light form-premium-control rounded-3"
                  value={formData.pickupDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={handleInputChange}
                />
              </div>

              <div className="col-6 col-md-3 col-lg-1.5">
                <label className="form-label small fw-bold text-muted">Time</label>
                <input 
                  type="time" 
                  name="pickupTime"
                  className="form-control bg-light form-premium-control rounded-3"
                  value={formData.pickupTime}
                  onChange={handleInputChange}
                />
              </div>
            </>
          )}

          {/* CTA: SEARCH DIRECT DRIVERS */}
          <div className="col-12 text-center text-lg-end mt-4 d-grid d-lg-block">
            <button 
              type="submit" 
              className="btn btn-premium px-5 py-3 animate-pulse-glow"
              style={{ fontSize: "1rem" }}
            >
              <i className="bi bi-search"></i> Search Verified Drivers
            </button>
          </div>

        </div>
      </form>
    </div>
  );
}
