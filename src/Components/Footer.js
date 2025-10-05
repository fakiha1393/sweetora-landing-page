import React from "react";
import Logo from "../Assets/Logo.svg";
import { BsTwitter } from "react-icons/bs";
import { SiLinkedin } from "react-icons/si";
import { BsYoutube } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer-wrapper">
      <div className="footer-section-one">
        <div className="footer-logo-container">
          <a href=""><img src={Logo} alt="" /></a>
        </div>
        <div className="footer-icons">
          <BsTwitter />
          <SiLinkedin />
          <BsYoutube />
          <FaFacebookF />
        </div>
      </div>
      <div className="footer-section-two">
        <div className="footer-section-columns">
          <a href=""><span>Home</span></a>
          <a href="#about"><span>About</span></a>
          <a href="#work"><span>Work</span></a>
          <a href="#testimonials"><span>Testimonials</span></a>
          <span>Help</span>
        </div>
        <div className="footer-section-columns">
          <span>123-4566-7899</span>
          <span>hello@sweetora.com</span>
          <span>press@sweetora.com</span>
          <span>contact@sweetora.com</span>
        </div>
        <div className="footer-section-columns">
          <span>Terms & Conditions</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;