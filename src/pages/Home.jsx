/**
 * File: Home.jsx
 * Student Name: Anas Ahmad
 * Student ID: 301443005
 * Date: 9/23/2025
 * Home page with welcome message and navigation - COMP229 Assignment
 */

import React from 'react';
import { Link } from 'react-router-dom';
//import "../styles/App.css";

const Home = () => {
  return (
    <div className="page home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to My Portfolio</h1>
          
          <hr />
          
          <p className="mission-statement">
            I'm a passionate web developer dedicated to creating innovative digital solutions 
            that make a difference. My mission is to build user-friendly, efficient, and 
            visually appealing applications that solve real-world problems.
          </p>
          
          <div className="cta-buttons">
            <Link to="/about" className="btn btn-primary">Learn More About Me</Link>
            <Link to="/projects" className="btn btn-secondary">View My Projects</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;