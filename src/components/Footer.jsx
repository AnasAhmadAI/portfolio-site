/**
 * File: Footer.jsx
 * Student Name: Anas Ahmad
 * Student ID: 301443005
 * Date: 9/23/2025
 * Footer component
 */

import React from 'react';
import "/src/styles/components.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>Copyright {currentYear} Anas Ahmad. All rights reserved.</p>
        <p>COMP229 Web Application Development - Portfolio Assignment</p>
      </div>
    </footer>
  );
};

export default Footer;