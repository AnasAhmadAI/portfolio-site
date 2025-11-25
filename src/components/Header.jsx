/**
 * File: Header.jsx
 * Student Name: Anas Ahmad
 * Student ID: 301443005
 * Date: 9/23/2025
 * Header component with logo - COMP229 Assignment
 */

import React from 'react';
import { Link } from 'react-router-dom';
//import "../styles/App.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <div className="logo-shape">
            <span>AA</span>
          </div>
          <span className="logo-text">Anas Ahmad</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;