/**
 * File: Services.jsx
 * Student Name: Anas Ahmad
 * Student ID: 301443005
 * Date: 9/23/2025
 * Services page listing offered services - COMP229 Assignment
 */

import React from 'react';
//import "../styles/App.css";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom website development using modern technologies",
      icon: "💻"
    },
    {
      title: "Mobile App Development",
      description: "Cross-platform mobile applications for iOS and Android",
      icon: "📱"
    },
    {
      title: "UI/UX Design",
      description: "User-centered design for optimal user experience",
      icon: "🎨"
    },
    {
      title: "Database Management",
      description: "Efficient database design and management solutions",
      icon: "🗄️"
    }
  ];

  return (
    <div className="page services-page">
      <div className="services-header">
        <h1>My Services</h1>
        <p>Comprehensive digital solutions tailored to your needs</p>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;