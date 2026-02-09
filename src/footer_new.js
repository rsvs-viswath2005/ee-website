import React from 'react';
import './footer.css';

const FooterNew = () => {
  return (
    <footer className="footer bg-dark text-white py-5">
      <div className="container">
        <div className="row">
          {/* Logo and About Section */}
          <div className="col-md-4 mb-4">
            <img src="/logo-white.png" alt="Elements Energy Logo" className="footer-logo mb-3" />
            <p>Empowering buildings with sustainable energy solutions for a greener future.</p>
          </div>

          {/* Quick Links Section */}
          <div className="col-md-2 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#CompanySection" className="text-white">About Us</a></li>
              <li><a href="#Design" className="text-white">Solutions</a></li>
              <li><a href="#Projects" className="text-white">Projects</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-md-3 mb-4">
            <h5>Contact</h5>
            <p><a href="tel:+919916585292" className="text-white">+91 99165 85292</a></p>
            <p><a href="mailto:info@elementsenergies.com" className="text-white">info@elementsenergies.com</a></p>
          </div>

          {/* Address Section */}
          <div className="col-md-3 mb-4">
            <h5>Address</h5>
            <p>IIT-Madras Research Park<br />Kanagam Road, Tharamani<br />Chennai, Tamil Nadu</p>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-6">
            <h5>Subscribe to Our Newsletter</h5>
            <p>Get the latest updates about sustainable energy solutions.</p>
            <form action="https://formsubmit.co/support@elementsenergies.com" method="POST" className="d-flex">
              <input type="hidden" name="_subject" value="Newsletter Subscription" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="email" name="email" className="form-control me-2" placeholder="Enter your email" required />
              <button type="submit" className="btn btn-success">Subscribe</button>
            </form>
          </div>

          <div className="col-md-6 d-flex justify-content-end align-items-center">
            <a href="https://in.linkedin.com/company/elements.energies" className="footer-social-link me-3" title="LinkedIn">
              <img src="./linkdin.png" alt="LinkedIn" className="social-icon" />
            </a>
            <a href="https://www.instagram.com/elements_energies" className="footer-social-link" title="Instagram">
              <img src="./insta.png" alt="Instagram" className="social-icon" />
            </a>
          </div>
        </div>

        <div className="text-center mt-4">
          <p>© 2026 Elements Energy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterNew;