import React from "react";
import "./Footer.css";
import facebook from "../../assets/facebook_icon.png";
import twitter from "../../assets/twitter_icon.png";
import linkedin from "../../assets/linkedin_icon.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-newsletter">
        <h2>Stay Connected</h2>
        <p>Subscribe to get updates on new arrivals, offers & trends.</p>
        <div className="newsletter-input">
          <input type="email" placeholder="Enter your email address" />
          <button>Subscribe</button>
        </div>
      </div>

      <div className="footer-content">
        <div className="footer-section">
          <h2>FURNITURE</h2>
          <p>
            Crafted with passion, designed for comfort — explore furniture that
            transforms your space into elegance and style.
          </p>
        </div>

        <div className="footer-section">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Products</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Get In Touch</h2>
          <ul>
            <li>📞 (123) 456-7890</li>
            <li>📧 support@furniture.com</li>
            <li>🏠 123 Business St, City, State</li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Follow Us</h2>
          <div className="social-icons">
            <img src={facebook} alt="Facebook" />
            <img src={twitter} alt="Twitter" />
            <img src={linkedin} alt="LinkedIn" />
          </div>
        </div>
      </div>

      <hr />
      <p className="footer-copy">
        © {new Date().getFullYear()} Furniture. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
