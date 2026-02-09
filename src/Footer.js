import React from 'react';
import { Container } from 'react-bootstrap';
import footerImage from './footer-bg.png';
import './App.css';

const Footer = ({ setActivePage }) => {
  return (
    <footer className="elements-footer">
      <Container>
        {/* Footer Main Content - 5 Columns */}
        <div className="row gx-3 gy-4 footer-content">
          {/* Logo and Social Media Column */}
          <div className="col-xxl-2 col-lg-3 col-md-6 col-sm-6 footer-col">
            <div className="footer-logo-section">
                 <img
                   src="/logo-white.png"
                   alt="Elements Energy Logo"
                   className="footer-logo"
                   onError={(e) => {
                     console.error('Failed to load logo:', e.target.src);
                     e.target.style.display = 'none';
                   }}
                 />

                 <h5 className="follow">Follow Us</h5>
                 <div className="social-icons d-flex gap-3 mt-2">
                   <a href="https://in.linkedin.com/company/elements.energies" className="footer-social-link" title="LinkedIn" aria-label="LinkedIn">
                     <img src="/linkdin.png" alt="LinkedIn" className="social-img" style={{ width: '38px', height: '38px', borderRadius: '50%' }} />
                   </a>
                   <a href="https://www.instagram.com/elements_energies" className="footer-social-link" title="Instagram" aria-label="Instagram">
                     <img src="/insta.png" alt="Instagram" className="social-img" style={{ width: '40px', height: '40px' }} />
                   </a>
                 </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="col-xxl-2 col-lg-3 col-md-6 col-sm-6 footer-col">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a 
                  href="#CompanySection"
                  onClick={() => setActivePage && setActivePage('CompanySection')}
                  className="footer-link"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#Design"
                  onClick={() => setActivePage && setActivePage('Design')}
                  className="footer-link"
                >
                  Solutions
                </a>
              </li>
              <li>
                <a
                  href="#Projects"
                  onClick={() => setActivePage && setActivePage('Projects')}
                  className="footer-link"
                >
                  Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Policies Column */}
          <div className="col-xxl-2 col-lg-3 col-md-6 col-sm-6 footer-col">
            <h5>Policies</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/terms-and-conditions" className="footer-link">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="footer-link">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/cookies-consent" className="footer-link">
                  Cookies Consent
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-xxl-2 col-lg-3 col-md-6 col-sm-6 footer-col">
            <h5>Contact Us</h5>
            <ul className="list-unstyled contact-info">
              <li>
                <a href="tel:+919916585292" className="footer-link">
                  +91 99165 85292
                </a>
              </li>
              <li>
                <a href="mailto:info@elementsenergies.com" className="footer-link">
                  info@elementsenergies.com
                </a>
              </li>
            </ul>
          </div>

          {/* Address Column */}
          <div className="col-xxl-2 col-lg-3 col-md-6 col-sm-6 footer-col">
            <h5>Address</h5>
            <p className="address-text mb-0">
              IIT-Madras Research Park
              <br />
              Kanagam Road, Tharamani
              <br />
              Chennai, Tamil Nadu
            </p>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="footer-newsletter-section">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h5>Subscribe to Our Newsletter</h5>
              <p className="text-white-50 mb-0">
                Get the latest updates about sustainable energy solutions
              </p>
            </div>
            <div className="col-lg-6">
              <form
                action="https://formsubmit.co/support@elementsenergies.com"
                method="POST"
                className="newsletter-form d-flex gap-2"
              >
                <input type="hidden" name="_subject" value="Newsletter Subscription" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="form-control"
                  required
                />
                <button type="submit" className="btn btn-success btn-email px-4">
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom text-center border-top border-white border-opacity-10 mt-4 pt-4">
          <p className="mb-0 text-white-50">
            © 2026 Elements Energy. All rights reserved.
          </p>
        </div>
      </Container>

      {/* Footer Illustration */}
      <div className="footer-illustration">
        <img
          src={footerImage}
          alt="Footer Background"
          className="footer-img"
          onError={(e) => {
            console.error('Failed to load footer image:', e.target.src);
            e.target.style.display = 'none';
          }}
        />
      </div>
    </footer>
  );
};

export default Footer;
