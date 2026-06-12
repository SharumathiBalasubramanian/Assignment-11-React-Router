import React from "react";

function About() {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1>About Us</h1>

        <p>
          This application delivers a secure, enterprise-grade user experience built on React and React Router for optimized client-side performance. By eliminating full browser reloads, our architecture ensures fluid, real-time data navigation to maximize workflow efficiency.
        </p>
        <p>Featuring clean UIs and reusable architecture, the application delivers a smooth, fully responsive experience on any device.</p>
        <div className="contact-box">
          <h3>Contact Information</h3>

          <p>Email: support@MindLoom.com</p>

          <p>Phone: +91 9876543210</p>

          <p>Address: Chennai, Tamil Nadu, India</p>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noreferrer"> GitHub ||</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"> LinkedIn </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;