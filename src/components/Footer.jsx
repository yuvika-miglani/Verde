import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <Link to="/">VERDE</Link>
            </div>
            <p className="footer-description">
              Digital twin platform for visualizing and reducing urban CO₂ emissions.
            </p>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn">🔗</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="GitHub">💻</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Navigation</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Legal</h3>
            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Subscribe</h3>
            <p>Stay updated with our latest features and news.</p>
            <form className="footer-subscribe">
              <input type="email" placeholder="Your email" />
              <button type="submit" className="btn secondary-btn">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Verde. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;