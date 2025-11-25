/**
 * File: Projects.jsx
 * Student Name: Anas Ahmad
 * Student ID: 301443005
 * Date: 9/23/2025
 * Projects page showcasing portfolio projects - COMP229 Assignment
 */

import React from 'react';
//import "../styles/App.css";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      image: "/images/project1.jpg",
      description: "A full-stack e-commerce platform built with React and Node.js",
      role: "Full-stack Developer",
      outcome: "Successfully deployed with user authentication and payment processing"
    },
    {
      id: 2,
      title: "Task Management App",
      image: "/images/project2.jpg",
      description: "A collaborative task management application for teams",
      role: "Frontend Developer",
      outcome: "Improved team productivity by 30% according to user feedback"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      image: "/images/project3.jpg",
      description: "Real-time weather information dashboard with forecasting",
      role: "UI/UX Developer",
      outcome: "Received positive feedback for intuitive design and accurate data display"
    }
  ];

  return (
    <div className="page projects-page">
      <div className="projects-header">
        <h1>My Projects</h1>
        <p>Here are some of the projects I've worked on recently</p>
      </div>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <img 
                src={project.image} 
                alt={project.title}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/400x250/6c757d/ffffff?text=${encodeURIComponent(project.title)}`;
                }}
              />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-details">
                <p><strong>My Role:</strong> {project.role}</p>
                <p><strong>Outcome:</strong> {project.outcome}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;