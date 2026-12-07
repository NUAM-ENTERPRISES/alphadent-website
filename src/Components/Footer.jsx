import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaMapMarkerAlt, FaPhone, FaEnvelope, FaGoogle } from 'react-icons/fa';
import logo from '../assets/app_icon.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-left">
          <img src={logo} alt="Alpha Dent Dental Clinic logo" className="footer-logo" />
           <span className="logotext" >Alphadent</span>
          <div className="contact-info">
            <p>
              <FaMapMarkerAlt className="contact-icon" />
              Alphadent
              <br />
              House no 3-83/2/A, 2nd floor
              <br />
              Beside kayur vysya bank, Nizampet village 500090
            </p>
            <p><FaPhone className="contact-icon" /> Call Us: <a href="tel:+919088708870">9088 708 870</a></p>
            <p><FaEnvelope className="contact-icon" /> Email: <a href="mailto:info@dentalclinic.com">info@alphadent.com</a></p>
          </div>
        </div>

        <div className="footer-center">
          <h3 className="footer-title">Our Services</h3>
          <ul className="service-list">
            <li><Link to="/service/details/Dental%20Health%20Review">Dental Health Review</Link></li>
            <li><Link to="/service/details/Dental%20Implants">Dental Implants</Link></li>
            <li><Link to="/service/details/General%20Dentistry">General Dentistry</Link></li>
            <li><Link to="/service/details/Cosmetic%20and%20Smile%20makeover">Cosmetic Dentistry</Link></li>
            <li><Link to="/service/details/Oral%20Surgery">Oral Surgery</Link></li>
            <li><Link to="/service/details/Aligner%20(Invisalign%20Provider)">Clear Aligners</Link></li>
            <li><Link to="/service/details/Pediatric%20Dentistry">Pediatric Dentistry</Link></li>
            <li><Link to="/service/details/Teeth%20whitening">Teeth Whitening</Link></li>
            <li><Link to="/service/details/Laser">Laser Dentistry</Link></li>
            <li><Link to="/service/details/Full%20Mouth%20Rehabilitation">Full Mouth Rehabilitation</Link></li>
            <li><Link to="/service/details/Painless%20root%20canal%20treatment">Root Canal Treatment</Link></li>
            <li><Link to="/service/details/Crowns%20and%20Bridges">Crowns and Bridges</Link></li>
          </ul>
        </div>

        <div className="footer-right">
          <h3 className="footer-title">Useful Links</h3>
          <ul className="useful-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/faqs">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/book-appointment">Book Appointment</Link></li>
          </ul>
          <h3 className="footer-title">Follow Us</h3>
          <div className="social-icons">
              <a href="https://www.instagram.com/thealphadent/" target="_blank" rel="noopener noreferrer" aria-label="Alpha Dent on Instagram"><FaInstagram /></a>
              <a href="https://maps.app.goo.gl/RLQ7GgoimpFpBFE78" target="_blank" rel="noopener noreferrer" aria-label="Alpha Dent on Google Maps"><FaGoogle /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Dental Clinic. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
