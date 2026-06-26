import React from "react";
import "./Hero.css";
import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.jpeg";



function Hero() {
  return (
    <>
      <section className="hero">

        <div className="hero-left">

          <div className="hero-tag">
            CLOUDSMITH DIGITAL MANUFACTURING
          </div>

          <h1>
            Upload CAD Files <br />
            & Get Instant Quotes <br />
            For <span>Custom Parts</span>
          </h1>

          <p>
            CNC Machining, Laser Cutting, Sheet Metal,
            Fabrication and Precision Components with
            fast delivery and premium quality.
          </p>
           <div className="hero-buttons">

          <Link to="/quote" className="quote-btn">
            Get Instant Quote
          </Link>

          <Link to="/services" className="service-btn">
            Explore Services
          </Link>

        </div>

        </div>

        <div className="hero-right">
          <img
            src={heroImage}
            alt="CloudSmith Manufacturing"
            className="hero-image"
          />
        </div>

      </section>

      
    </>
  );
}

export default Hero;       