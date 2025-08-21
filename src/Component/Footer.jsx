import React from 'react'
import '../Styles/Footer.css'
import logo from '../assets/images/indiaipo_logo_r (1).webp'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-text">
            <h2>Do You Have Any Questions?</h2>
            <p>Want to learn about us please go to our website.</p> 
          </div>
          <a href="#form-container" className="footer-btn">
            Get In Touch
          </a>
        </div>

        {/* Main Grid */}
        <div className="footer-grid">

          {/* Logo & Info */}
          <div>
            <div className="footer-logo">
              <img src={logo} alt="Fionca Logo" />
              <span>India IPO</span>
            </div>
            <p>
              India IPO Elite Club a trusted name for providing assistants
              who are loyal to their industry, trained and professional.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-list">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">» Home</a></li>
              <li><a href="#about">» About Us</a></li>
              <li><a href="#services">» Services</a></li>
              <li><a href="#form-container">» Contact Us</a></li>
            </ul>
          </div>

          {/* What We Do */}
          <div className="footer-list">
            <h4>What We Do</h4>
            <ul>
              <li><a href="#services">» Startup Deal Access</a></li>
              <li><a href="#services">» Due Diligence Support</a></li>
              <li><a href="#services">» Investor-Founder Matchmaking</a></li>
              <li><a href="#services">» Portfolio Management Tools</a></li>
              <li><a href="#services">» Legal & Compliance Guidance</a></li>
              <li><a href="#services">» Community & Networking</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4>Contact Info.</h4>
            <ul className="footer-contact">
              <li><i className="fas fa-map-marker-alt"></i> 808, 8th Floor, D-Mall, Netaji Subhash Place, Pitampura, Delhi-110034</li>
              <li><i className="fas fa-envelope"></i> Email: info@indiaipo.in</li>
              <li><i className="fa-solid fa-phone"></i> Phone: 011-47008280</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          © 2025 India IPO Elite Club - Business & Consulting. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
