/**
 * File: Header.js
 * Student Name: [Your Name]
 * Student ID: [Your ID]
 * Date: [Current Date]
 * Header component with navigation and logo
 */

import React from 'react';
import Navigation from './Navigation';
import '../styles/components.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-shape">
            <span className="logo-initials">YP</span> {/* Your initials */}
          </div>
          <span className="logo-text">Your Portfolio</span>
        </div>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;