import React from "react";
import "./Work.css";
import {
  FaUpload,
  FaCogs,
  FaFileInvoiceDollar,
  FaTruck,
} from "react-icons/fa";

function Work() {
  return (
    <section className="work-section">
      <div className="container">

        <div className="work-header">
           
          <h2>
            From Upload to Parts in
            <span> 4 Simple Steps</span>
          </h2>
          
        </div>

        <div className="work-grid">

          <div className="work-card">
            <div className="work-icon">
              <FaUpload />
            </div>
            <h3>Upload CAD File</h3>
            <p>
              Upload your CAD files securely through the CloudSmith platform.
            </p>
          </div>

          <div className="work-card">
            <div className="work-icon">
              <FaCogs />
            </div>
            <h3>Select Material</h3>
            <p>
              Choose from Aluminum, Stainless Steel, Titanium, Plastic and more.
            </p>
          </div>

          <div className="work-card">
            <div className="work-icon">
              <FaFileInvoiceDollar />
            </div>
            <h3>Receive Instant Quote</h3>
            <p>
              Get AI-powered pricing and manufacturing estimates instantly.
            </p>
          </div>

          <div className="work-card">
            <div className="work-icon">
              <FaTruck />
            </div>
            <h3>Production & Delivery</h3>
            <p>
              Your parts are manufactured and delivered quickly with quality assurance.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Work;