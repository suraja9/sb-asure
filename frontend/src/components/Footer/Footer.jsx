import { Link } from 'react-router-dom';
import logoImage from '../../images/Logo.png';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-left">
            <div className="footer-logo-section">
              <img src={logoImage} alt="TRUSTWell Logo" className="footer-logo-image" />
            </div>
            <div className="footer-email-signup">
              <h3 className="email-signup-heading">Sign up to receive financial tips.</h3>
              <div className="email-signup-form">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="email-signup-input"
                />
                <button className="email-signup-submit">Submit</button>
              </div>
              <p className="email-signup-disclaimer">
                By subscribing you agree to with our Privacy Policy and provide consent to receive updates from our company.
              </p>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Services</h4>
              <a href="/insurance/life">Life Insurance</a>
              <a href="/insurance/health">Health Insurance</a>
              <a href="/loans/housing">Home Loans</a>
            </div>
            <div className="footer-column">
              <h4>Learn</h4>
              <a href="/blog">Blogs</a>
              <a href="/education">Research & Education</a>
              <a href="/certifications">Certifications</a>
            </div>
            <div className="footer-column">
              <h4>About</h4>
              <a href="/providers">Providers</a>
              <Link to="/about">About Us</Link>
            </div>
            <div className="footer-column">
              <h4>Support</h4>
              <a href="/faq">FAQs</a>
              <a href="/contact">Contact Us</a>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <a href="/terms">Terms & Conditions</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/risk-benefits">Risk & Benefits</a>
              <a href="/prescription-policy">Prescription Policy</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">© 2025 TRUSTWell. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

