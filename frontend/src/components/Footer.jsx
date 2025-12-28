import React from "react";
import "../Footer.css";
import { FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">MentorGuide</h2>
        <p className="footer-text">
          Empowering students with 1:1 mentorship, expert sessions, and career
          guidance.
        </p>

        <div className="social-links">
          <a
            href="https://www.instagram.com/therealdapperdeveloper?igsh=ODg1M2RlMjkyZzIx"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <FaInstagram />
          </a>
          <a
            href="https://youtube.com/@developerhopes?si=lyS9u9IlISo9-bVI"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <FaYoutube />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MateGuide. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
