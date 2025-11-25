/**
 * File: Navigation.jsx
 * Student Name: Anas Ahmad
 * Student ID: 301443005
 * Date: 9/23/2025
 * Navigation component - COMP229 Assignment
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
//import "../styles/App.css";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Me' },
    { path: '/projects', label: 'Projects' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-table">
        <div className="nav-row">
          {navItems.map((item) => (
            <div key={item.path} className="nav-cell">
              <Link 
                to={item.path} 
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;