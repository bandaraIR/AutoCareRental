// Footer.js
import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company */}
          <div className="footer-col">
            <h3 className="footer-title">DriveEasy</h3>
            <p className="footer-text">Your trusted car rental partner</p>
            <div className="social-links">
              <a href="#" className="social-icon">f</a>
              <a href="#" className="social-icon">t</a>
              <a href="#" className="social-icon">i</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Fleet</a></li>
              <li><a href="#">Locations</a></li>
              <li><a href="#">Pricing</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-list">
              <li><a href="#">Airport Transfer</a></li>
              <li><a href="#">Corporate Rentals</a></li>
              <li><a href="#">Long-term Rentals</a></li>
              <li><a href="#">Insurance</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-list contact-list">
              <li>📍 Negombo, Sri Lanka</li>
              <li>📞 +94 71 387 4746</li>
              <li>✉️ bandaraIR@gmail.com</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>&copy; 2024 DriveEasy. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}