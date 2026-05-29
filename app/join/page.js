"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Join() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    driverName: "",
    driverPhone: "",
    driverCity: "",
    driverLanguage: "Hindi",
    vehicleType: "sedan",
    vehicleModel: "",
    vehicleNumber: "",
    licenseNumber: "",
    aadhaarNumber: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.driverName.trim()) newErrors.driverName = "Full Name is required";
      if (!formData.driverPhone.trim()) newErrors.driverPhone = "Mobile Phone number is required";
      else if (!/^\d{10}$/.test(formData.driverPhone.trim())) {
        newErrors.driverPhone = "Phone must be a valid 10-digit number";
      }
      if (!formData.driverCity.trim()) newErrors.driverCity = "Operating City is required";
    } else if (step === 2) {
      if (!formData.vehicleModel.trim()) newErrors.vehicleModel = "Vehicle Model is required (e.g. Maruti Dzire)";
      if (!formData.vehicleNumber.trim()) newErrors.vehicleNumber = "Registration License plate number is required";
    } else if (step === 3) {
      if (!formData.licenseNumber.trim()) newErrors.licenseNumber = "Commercial DL number is required";
      if (!formData.aadhaarNumber.trim()) newErrors.aadhaarNumber = "Aadhaar Card number is required";
      else if (!/^\d{12}$/.test(formData.aadhaarNumber.trim())) {
        newErrors.aadhaarNumber = "Aadhaar must be a 12-digit number";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-white">
      {/* Navbar */}
      <Navbar />

      <main className="flex-grow-1 bg-light py-5">
        <div className="container px-4 px-md-5">
          <div className="row justify-content-center">
            
            <div className="col-12 col-lg-8">
              
              {/* Stepper Progress Headers */}
              <div className="card-premium p-4 border-0 shadow-sm mb-4 bg-white rounded-4">
                <h3 className="fw-bold text-center mb-3">Join as a AAVORide Partner</h3>
                <p className="text-muted text-center small mb-4">
                  Register as a driver partner, connect directly with riders, pay 0% commission, and maximize your outstation trip earnings!
                </p>

                {/* Progress Visualizer bar */}
                <div className="position-relative d-flex justify-content-between align-items-center mb-2 px-md-5">
                  <div 
                    className="position-absolute bg-secondary-subtle" 
                    style={{ height: "3px", left: "10%", right: "10%", top: "45%", zIndex: 1 }}
                  ></div>
                  <div 
                    className="position-absolute bg-danger transition-all duration-300" 
                    style={{ 
                      height: "3px", 
                      left: "10%", 
                      width: step === 1 ? "0%" : step === 2 ? "40%" : "80%", 
                      top: "45%", 
                      zIndex: 2,
                      transition: "var(--transition-smooth)"
                    }}
                  ></div>

                  <div className="position-relative d-flex flex-column align-items-center" style={{ zIndex: 5 }}>
                    <span 
                      className={`rounded-circle d-flex align-items-center justify-content-center border fw-bold fs-6 ${
                        step >= 1 ? "bg-danger text-white border-danger" : "bg-light text-muted border-secondary"
                      }`}
                      style={{ width: "36px", height: "36px" }}
                    >
                      1
                    </span>
                    <span className="small mt-1 fw-semibold text-muted d-none d-sm-inline">Profile</span>
                  </div>

                  <div className="position-relative d-flex flex-column align-items-center" style={{ zIndex: 5 }}>
                    <span 
                      className={`rounded-circle d-flex align-items-center justify-content-center border fw-bold fs-6 ${
                        step >= 2 ? "bg-danger text-white border-danger" : "bg-light text-muted border-secondary"
                      }`}
                      style={{ width: "36px", height: "36px" }}
                    >
                      2
                    </span>
                    <span className="small mt-1 fw-semibold text-muted d-none d-sm-inline">Vehicle</span>
                  </div>

                  <div className="position-relative d-flex flex-column align-items-center" style={{ zIndex: 5 }}>
                    <span 
                      className={`rounded-circle d-flex align-items-center justify-content-center border fw-bold fs-6 ${
                        step >= 3 ? "bg-danger text-white border-danger" : "bg-light text-muted border-secondary"
                      }`}
                      style={{ width: "36px", height: "36px" }}
                    >
                      3
                    </span>
                    <span className="small mt-1 fw-semibold text-muted d-none d-sm-inline">Documents</span>
                  </div>
                </div>
              </div>

              {/* Onboarding Form Wizard Card */}
              <div className="card-premium p-4 p-md-5 border-0 shadow-lg bg-white rounded-4">
                <form onSubmit={handleSubmit}>
                  
                  {/* STEP 1: PERSONAL PROFILE */}
                  {step === 1 && (
                    <div className="animate-fade-in">
                      <h4 className="fw-bold mb-4 border-bottom pb-2">
                        <i className="bi bi-person-fill text-danger me-2"></i> Step 1: Personal Profile
                      </h4>
                      <div className="row g-3">
                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Full Name (As in Aadhaar)</label>
                          <input 
                            type="text" 
                            name="driverName"
                            className={`form-control bg-light form-premium-control ${errors.driverName ? "is-invalid" : ""}`}
                            placeholder="Enter full name"
                            value={formData.driverName}
                            onChange={handleInputChange}
                          />
                          {errors.driverName && <div className="invalid-feedback">{errors.driverName}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Mobile Phone Number</label>
                          <input 
                            type="tel" 
                            name="driverPhone"
                            className={`form-control bg-light form-premium-control ${errors.driverPhone ? "is-invalid" : ""}`}
                            placeholder="10-digit phone number"
                            value={formData.driverPhone}
                            onChange={handleInputChange}
                          />
                          {errors.driverPhone && <div className="invalid-feedback">{errors.driverPhone}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Main Operating City</label>
                          <input 
                            type="text" 
                            name="driverCity"
                            className={`form-control bg-light form-premium-control ${errors.driverCity ? "is-invalid" : ""}`}
                            placeholder="Enter city (e.g. Bangalore, Delhi)"
                            value={formData.driverCity}
                            onChange={handleInputChange}
                          />
                          {errors.driverCity && <div className="invalid-feedback">{errors.driverCity}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Preferred Spoken Language</label>
                          <select 
                            name="driverLanguage"
                            className="form-select bg-light form-premium-control"
                            value={formData.driverLanguage}
                            onChange={handleInputChange}
                          >
                            <option value="Hindi">Hindi (हिंदी)</option>
                            <option value="English">English</option>
                            <option value="Tamil">Tamil (தமிழ்)</option>
                            <option value="Telugu">Telugu (తెలుగు)</option>
                            <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                            <option value="Punjabi">Punjabi (ਪੰਜਾਬੀ)</option>
                          </select>
                        </div>
                      </div>

                      <div className="d-flex justify-content-end mt-4 pt-3 border-top">
                        <button type="button" className="btn btn-premium px-5 py-2.5" onClick={handleNext}>
                          Next Step <i className="bi bi-arrow-right"></i>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: VEHICLE CLASSIFICATION */}
                  {step === 2 && (
                    <div className="animate-fade-in">
                      <h4 className="fw-bold mb-4 border-bottom pb-2">
                        <i className="bi bi-car-front-fill text-danger me-2"></i> Step 2: Vehicle Details
                      </h4>
                      <div className="row g-3">
                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Vehicle Class Type</label>
                          <select 
                            name="vehicleType"
                            className="form-select bg-light form-premium-control"
                            value={formData.vehicleType}
                            onChange={handleInputChange}
                          >
                            <option value="hatchback">Hatchback (e.g. WagonR, Swift)</option>
                            <option value="sedan">Sedan (e.g. Dzire, Etios)</option>
                            <option value="suv">SUV (e.g. Ertiga, Bolero)</option>
                            <option value="innova-crysta">Innova Crysta (Premium SUV)</option>
                            <option value="comfort-van">Comfort Van / Tempo Traveller</option>
                          </select>
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Vehicle Model Name</label>
                          <input 
                            type="text" 
                            name="vehicleModel"
                            className={`form-control bg-light form-premium-control ${errors.vehicleModel ? "is-invalid" : ""}`}
                            placeholder="e.g. Maruti Suzuki Dzire VXI"
                            value={formData.vehicleModel}
                            onChange={handleInputChange}
                          />
                          {errors.vehicleModel && <div className="invalid-feedback">{errors.vehicleModel}</div>}
                        </div>

                        <div className="col-12">
                          <label className="form-label small fw-semibold text-muted">Vehicle Registration Number (Yellow Plate License)</label>
                          <input 
                            type="text" 
                            name="vehicleNumber"
                            className={`form-control bg-light form-premium-control ${errors.vehicleNumber ? "is-invalid" : ""}`}
                            placeholder="e.g. KA-03-AA-1234"
                            value={formData.vehicleNumber}
                            onChange={handleInputChange}
                          />
                          {errors.vehicleNumber && <div className="invalid-feedback">{errors.vehicleNumber}</div>}
                        </div>
                      </div>

                      <div className="d-flex justify-content-between mt-4 pt-3 border-top">
                        <button type="button" className="btn btn-light px-4 py-2.5 rounded-3 border" onClick={handleBack}>
                          <i className="bi bi-arrow-left"></i> Back
                        </button>
                        <button type="button" className="btn btn-premium px-5 py-2.5" onClick={handleNext}>
                          Next Step <i className="bi bi-arrow-right"></i>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: CREDENTIALS & LICENSE */}
                  {step === 3 && (
                    <div className="animate-fade-in">
                      <h4 className="fw-bold mb-4 border-bottom pb-2">
                        <i className="bi bi-shield-lock-fill text-danger me-2"></i> Step 3: Document Verification
                      </h4>
                      <div className="row g-3">
                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Driving License (DL) Number</label>
                          <input 
                            type="text" 
                            name="licenseNumber"
                            className={`form-control bg-light form-premium-control ${errors.licenseNumber ? "is-invalid" : ""}`}
                            placeholder="e.g. DL-13201400XXXXX"
                            value={formData.licenseNumber}
                            onChange={handleInputChange}
                          />
                          {errors.licenseNumber && <div className="invalid-feedback">{errors.licenseNumber}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label small fw-semibold text-muted">Aadhaar Card Number (12 Digits)</label>
                          <input 
                            type="text" 
                            name="aadhaarNumber"
                            className={`form-control bg-light form-premium-control ${errors.aadhaarNumber ? "is-invalid" : ""}`}
                            placeholder="Enter 12-digit Aadhaar"
                            value={formData.aadhaarNumber}
                            onChange={handleInputChange}
                          />
                          {errors.aadhaarNumber && <div className="invalid-feedback">{errors.aadhaarNumber}</div>}
                        </div>

                        {/* Document upload simulation block */}
                        <div className="col-12">
                          <label className="form-label small fw-semibold text-muted d-block">Upload driving License Photo</label>
                          <div className="bg-light p-4 text-center rounded-3 border border-dashed border-secondary">
                            <i className="bi bi-cloud-arrow-up-fill fs-2 text-danger mb-2 d-block animate-float"></i>
                            <span className="small text-muted d-block">Drag &amp; drop License photo here or browse locally</span>
                            <span className="badge bg-light text-muted border mt-2">Only PNG, JPG, or PDF (Max 5MB)</span>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between mt-4 pt-3 border-top">
                        <button type="button" className="btn btn-light px-4 py-2.5 rounded-3 border" onClick={handleBack}>
                          <i className="bi bi-arrow-left"></i> Back
                        </button>
                        <button type="submit" className="btn btn-premium px-5 py-2.5">
                          <i className="bi bi-send-fill"></i> Submit Onboarding
                        </button>
                      </div>
                    </div>
                  )}

                </form>
              </div>

            </div>

          </div>
        </div>
      </main>

      {/* FOOTER SUCCESS DIALOG */}
      {isSubmitted && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.8)", zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg text-center p-4">
              <div className="rounded-circle bg-success-subtle text-success mx-auto d-flex align-items-center justify-content-center mb-3" style={{ width: "80px", height: "80px" }}>
                <i className="bi bi-check-circle-fill fs-1"></i>
              </div>
              <h3 className="fw-bold text-success mb-2">Application Submitted!</h3>
              <h5 className="fw-semibold mb-3">Welcome to AAVORide Partner Network, {formData.driverName}!</h5>
              <p className="text-muted small mb-4">
                Your credentials are now sent to our partner verification queue. A team member will inspect your credentials and active your driver account within <span className="fw-bold text-danger">24 hours</span>.
              </p>

              <div className="bg-light p-3 rounded-3 text-start small mb-4">
                <div className="row g-2">
                  <div className="col-5"><span className="text-muted">Registered Name:</span></div>
                  <div className="col-7 fw-bold">{formData.driverName}</div>
                  <div className="col-5"><span className="text-muted">Primary Phone:</span></div>
                  <div className="col-7 fw-semibold">+91 {formData.driverPhone}</div>
                  <div className="col-5"><span className="text-muted">Vehicle Registered:</span></div>
                  <div className="col-7 fw-semibold">{formData.vehicleModel} ({formData.vehicleNumber})</div>
                  <div className="col-5"><span className="text-muted">Language Selected:</span></div>
                  <div className="col-7 fw-semibold text-danger"><i className="bi bi-chat-dots-fill"></i> Matches regional rides in {formData.driverLanguage}</div>
                </div>
              </div>

              <div className="d-flex justify-content-center">
                <button 
                  className="btn btn-premium px-5 py-2.5 rounded-3" 
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(1);
                    setFormData({
                      driverName: "",
                      driverPhone: "",
                      driverCity: "",
                      driverLanguage: "Hindi",
                      vehicleType: "sedan",
                      vehicleModel: "",
                      vehicleNumber: "",
                      licenseNumber: "",
                      aadhaarNumber: "",
                    });
                  }}
                >
                  Return to Onboarding
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
