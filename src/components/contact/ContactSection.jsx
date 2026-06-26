 import React from "react";
import "./ContactSection.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-info">

          <span className="contact-tag">CONTACT US</span>

          <h2>Let's Build Something Together</h2>

          <p>
            Looking for CNC Machining, Laser Cutting, Fabrication,
            Precision Components or Instant Quotations?
            Get in touch with CloudSmith today.
          </p>

          <div className="contact-card">
            <FaEnvelope className="contact-icon" />
            <div>
              <h4>Email</h4>
              <a href="mailto:cloudsmith.ai@gmail.com">
                cloudsmith.ai@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaPhoneAlt className="contact-icon" />
            <div>
              <h4>Phone</h4>
              <a href="tel:+916383298406">
                +91 6383298406
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt className="contact-icon" />
            <div>
              <h4>Location</h4>
              <p>Alangudi, Pudukkottai, Tamil Nadu</p>
            </div>
          </div>

          <div className="social-icons">
            <a
              href="https://www.linkedin.com/company/cloud-smith/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://wa.me/916383298406"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>

            <a href="https://www.instagram.com/cloudsmith.online?igsh=NnNnaDJneTFla29y">
              <FaInstagram />
            </a>
          </div>

        </div>

        {/* Right Side Form */}

        <div className="contact-form-wrapper">

          <form className="contact-form">

            <h3>Send Us a Message</h3>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="text"
              placeholder="Company Name"
            />

            <textarea
              rows="5"
              placeholder="Tell us about your project..."
            />

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

      {/* Map */}

     <div className="map-section">

  <h3>Our Location</h3>

  <iframe
    title="CloudSmith Location"
    src="https://maps.google.com/maps?q=Cloudsmith%20Online%20Manufacturing%20Alangudi%20Pudukkottai&t=&z=15&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
  ></iframe>

</div>
      

    </section>
  );
}

export default ContactSection;