/**
 * File: About.js
 * Student Name: [Your Name]
 * Student ID: [Your ID]
 * Date: [Current Date]
 * About page with personal information and resume download
 */

import React from 'react';
import '../styles/App.css';

const About = () => {
  // Replace with your actual image path
  const profileImage = '/images/profile.jpg';

  return (
    <div className="page about-page">
      <div className="about-content">
        <div className="about-header">
          <h1>About Me</h1>
        </div>
        <div className="about-body">
          <div className="profile-section">
            <img 
              src={profileImage} 
              alt="Your Name" 
              className="profile-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x300/007bff/ffffff?text=Your+Photo';
              }}
            />
            <div className="profile-info">
              <h2>Your Legal Name</h2>
              <p className="profile-bio">
                I am a dedicated web development student with a passion for creating 
                innovative digital solutions. Currently pursuing my studies in Web 
                Application Development, I have developed strong skills in modern 
                web technologies including React, Node.js, and various database 
                management systems.
              </p>
              <p className="profile-bio">
                My approach combines technical expertise with creative problem-solving 
                to deliver applications that are both functional and user-friendly. 
                I'm always eager to learn new technologies and take on challenging projects.
              </p>
              <a 
                href="/resume.pdf" 
                className="btn btn-primary"
                download="YourName_Resume.pdf"
              >
                Download My Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;