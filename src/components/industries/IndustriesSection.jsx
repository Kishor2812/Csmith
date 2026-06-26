import React from "react";
import {
  FaCar,
  FaPlane,
  FaHeartbeat,
  FaMicrochip,
  FaRobot,
  FaShieldAlt
} from "react-icons/fa";

import "./IndustriesSection.css";

function IndustriesSection() {

  const industries = [
    {
      icon: <FaCar />,
      title: "Automotive",
      description:
        "EV components, engine parts, custom brackets and production assemblies."
    },
    {
      icon: <FaPlane />,
      title: "Aerospace",
      description:
        "High-precision aircraft components with strict quality requirements."
    },
    {
      icon: <FaHeartbeat />,
      title: "Medical Devices",
      description:
        "Medical equipment, surgical components and healthcare innovations."
    },
    {
      icon: <FaMicrochip />,
      title: "Electronics",
      description:
        "Electronic enclosures, PCB fixtures and precision housings."
    },
    {
      icon: <FaRobot />,
      title: "Robotics & Automation",
      description:
        "Rapid prototyping and production for robotics and automation systems."
    },
    {
      icon: <FaShieldAlt />,
      title: "Industrial Equipment",
      description:
        "Reliable manufacturing solutions for industrial machinery."
    }
  ];

  return (
    <section className="industries-section">

      <div className="container">

        <div className="text-center mb-5">

          <h2 className="industries-title">
            Industries We Serve
          </h2>

          <p className="industries-subtitle">
            Trusted by startups, SMEs and enterprises across multiple industries.
          </p>

        </div>

        <div className="row g-4">

          {industries.map((industry, index) => (

            <div
              className="col-lg-4 col-md-6"
              key={index}
            >

              <div className="industry-card">

                <div className="industry-icon">
                  {industry.icon}
                </div>

                <h4>{industry.title}</h4>

                <p>{industry.description}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default IndustriesSection;