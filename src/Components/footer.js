import React from 'react';
import './footer.css';
import footerpic from '../assets/footerpic.png'; // Update the path to your footer image

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-main">
          <div className="brand-section">
            <img src={footerpic} alt="EZY SKILLS Logo" className="brand-title" />

            <p className="brand-description">
              Let Us build your career together as the first person to transform yourself with our unique & world class corporate level trainings.
            </p>
          </div>

          <div className="newsletter-section">
            <h2 className="section-title">Subscribe Our Newsletter</h2>
            <div className="newsletter-input">
              <input type="text" placeholder="Your email address" />
              <a href="#" className="newsletter-submit">
            →
          </a>
            </div>
          </div>
        </div>

        <div className="footer-right">
          <div className="quick-links-section">
            <div className="right-section-header">
          <h2 className="section-title">Quick <span style={{color:"orange"}}>Links</span></h2>
              <h2 className="section-title" >Contact <span style={{color:"orange"}}>Us</span></h2>
            </div>
            <div className="links-grid">
              <div className="links-column">
                <a href="#">Name</a>
                <a href="#">Our Story</a>
                <a href="#">Best Courses</a>
                <a href="#">Your FAQ's</a>
                <a href="#">Cancellation & Refunds</a>
                <a href="#">Contact US</a>
              </div>
              <div className="contact-column">
                <span>Newsletter on Complex,</span>
                <span>6th Floor, 808, 806 A&P CYP,</span>
                <span>Clock Tower, 50 Road,</span>
                <span>Socializedcard, Tahragana</span>
                <span>500003</span>
                <span>info@ecyskills.in</span>
                <span>+91 8428448993</span>
                <span>+91 8475484999</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <div className="terms-section">
        <div className="terms-links">
          <a href="#">Terms & Conditions</a>
          <span className="separator">-</span>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;