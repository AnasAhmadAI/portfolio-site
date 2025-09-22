/**
 * File: Footer.js
 * Student Name: [Your Name]
 * Student ID: [Your ID]
 * Date: [Current Date]
 * Footer component
 */

import React from 'react';
import '../styles/components.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} Your Name. All rights reserved.</p>
        <p>COMP229 Web Application Development - Portfolio Assignment</p>
      </div>
    </footer>
  );
};

export default Footer;