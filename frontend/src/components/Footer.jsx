import React from "react";
import { FaUtensils, FaInstagram, FaTwitter, FaFacebook, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="banner footer-top">
          <div className="left">
            <div className="logo">
              <FaUtensils className="logo-icon" />
              <span>AWAIS</span>
              <span className="logo-sub">KITCHEN</span>
            </div>
            <p className="footer-description">Where every meal tells a story</p>
          </div>
          <div className="right">
            <div className="footer-contact">
              <p>📍 Z6 Gulshan-e-Maymar, Karachi</p>
              <p>🕐 Open: 05:00 PM - 12:00 AM</p>
              <p>📞 +92 300 1234567</p>
            </div>
            <div className="footer-social">
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </div>
        </div>
        <div className="banner footer-bottom">
          <div className="left">
            <p>Developed By <a href="#">AWAIS</a></p>
          </div>
          <div className="right">
            <p>© 2026 All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;