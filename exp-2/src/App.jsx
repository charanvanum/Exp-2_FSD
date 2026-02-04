import { useState } from 'react'
import './App.css'
import React from 'react';

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform built with React and Node.js',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#'
    },
    {
      id: 2,
      title: 'Portfolio Website',
      description: 'Responsive portfolio website showcasing my work and projects',
      tech: ['React', 'CSS3', 'Responsive Design'],
      link: '#'
    },
    {
      id: 3,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates',
      tech: ['React', 'Firebase', 'Material-UI'],
      link: '#'
    }
  ]

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo-text">Portfolio</div>
          <ul className="nav-menu">
            <li><a href="#home" onClick={() => setActiveSection('home')} className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#about" onClick={() => setActiveSection('about')} className={activeSection === 'about' ? 'active' : ''}>About</a></li>
            <li><a href="#projects" onClick={() => setActiveSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
            <li><a href="#contact" onClick={() => setActiveSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hi, I'm Charan</h1>
          <p className="subtitle">Full Stack Developer | Creative Designer | Problem Solver</p>
          <p className="description">I create beautiful and functional web experiences that make a difference</p>
          <button className="cta-button">Get In Touch</button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a passionate full-stack developer with expertise in building modern web applications. 
                With over 3 years of experience, I've worked on various projects ranging from small startups 
                to large enterprises.
              </p>
              <p>
                I specialize in React, Node.js, and cloud technologies. I'm committed to writing clean, 
                maintainable code and creating intuitive user experiences.
              </p>
            </div>
            <div className="skills">
              <h3>Skills</h3>
              <div className="skill-tags">
                <span className="skill-tag">React</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">Git</span>
                <span className="skill-tag">REST APIs</span>
                <span className="skill-tag">Responsive Design</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <h3>{project.title}</h3>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <a href={project.link} className="project-link">View Project →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Let's Work Together</h2>
          <p className="contact-intro">Got a project in mind? Let's collaborate!</p>
          <div className="contact-methods">
            <a href="mailto:your.email@example.com" className="contact-link">
              <span className="icon">✉</span>
              <div>
                <h4>Email</h4>
                <p>your.email@example.com</p>
              </div>
            </a>
            <a href="https://linkedin.com" target="_blank" className="contact-link">
              <span className="icon">in</span>
              <div>
                <h4>LinkedIn</h4>
                <p>linkedin.com/in/yourprofile</p>
              </div>
            </a>
            <a href="https://github.com" target="_blank" className="contact-link">
              <span className="icon">⚡</span>
              <div>
                <h4>GitHub</h4>
                <p>github.com/yourprofile</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Your Name. All rights reserved.</p>
          <p>Designed & Built with React</p>
        </div>
      </footer>
    </div>
  )
}

export default App
