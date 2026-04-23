import React from 'react';
import { Link } from 'react-router-dom';
//import './Footer.css';

function Footer() {
  return (
    <footer className="studio-footer">
      <div className="footer-grid">
        
        {/* Column 1: Brand Info */}
        <div className="footer-col">
          <h3 className="footer-logo">J.O.M.S</h3>
          <p className="footer-bio">Capturing the raw, the unseen, and the moments in between from the heart of Tamil Nadu.</p>
        </div>

        {/* Column 2: Studio Location */}
        <div className="footer-col">
          <span className="col-title">Studio</span>
          <p className="footer-info-text">
            Race Course Road,<br />
            Coimbatore, TN 641018
          </p>
          <div className="status-indicator">
            <span className="dot"></span> Available for Bookings
          </div>
        </div>

        {/* Column 3: Direct Contact */}
        <div className="footer-col">
          <span className="col-title">Connect</span>
          <div className="contact-links">
            <a href="tel:+919876543210" className="contact-item">+91 98765 43210</a>
            <a href="mailto:hello@justonemoreshot.com" className="contact-item">hello@justonemoreshot.com</a>
            <div className="social-mini-gap">
              <a href="#instagram" className="social-link">Instagram</a>
              <span className="sep">/</span>
              <a href="#twitter" className="social-link">X</a>
            </div>
          </div>
        </div>

      </div>

      <div className="footer-legal">
        <p>© 2026 JustOneMoreShot — Coimbatore, India</p>
      </div>
    </footer>
  );
}

export default Footer;