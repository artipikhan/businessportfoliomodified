import React from 'react';
import './Hero.css';

function Hero() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h2 className="hero-title">Welcome to Growth Garage</h2>
          <p className="hero-subtitle">Your one-stop shop for business growth, design, and digital solutions</p>
          <button className="cta-button" onClick={() => scrollToSection('contact')}>
            Get Started
          </button>
        </div>
        <div className="hero-image">
          <img 
            src="/images/hero-image.png" 
            alt="Growth Garage" 
            className="hero-image-img"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
