import React from 'react';
import './Portfolio.css';

function Portfolio() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Web Development',
      image: '🛒'
    },
    {
      id: 2,
      title: 'Mobile Banking App',
      category: 'Mobile Apps',
      image: '🏦'
    },
    {
      id: 3,
      title: 'Social Network',
      category: 'Web Development',
      image: '👥'
    },
    {
      id: 4,
      title: 'Fitness Tracker',
      category: 'Mobile Apps',
      image: '💪'
    },
    {
      id: 5,
      title: 'Travel Booking',
      category: 'Web Development',
      image: '✈️'
    },
    {
      id: 6,
      title: 'Health Dashboard',
      category: 'Web Development',
      image: '❤️'
    }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">Our Portfolio</h2>
        <p className="section-subtitle">Check out some of our recent projects</p>
        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-item">
              <div className="portfolio-image">{project.image}</div>
              <div className="portfolio-content">
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
