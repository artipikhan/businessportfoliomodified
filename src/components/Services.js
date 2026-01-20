import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      icon: '💼',
      title: 'Business Strategy',
      description: 'Expert guidance to grow your business and reach your goals'
    },
    {
      id: 2,
      icon: '🎨',
      title: 'Design & Branding',
      description: 'Creative design solutions that make your brand stand out'
    },
    {
      id: 3,
      icon: '💻',
      title: 'Web Development',
      description: 'Modern, responsive websites that convert visitors to customers'
    },
    {
      id: 4,
      icon: '📱',
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications'
    },
    {
      id: 5,
      icon: '📊',
      title: 'Analytics',
      description: 'Data-driven insights to optimize your business performance'
    },
    {
      id: 6,
      icon: '🚀',
      title: 'Marketing',
      description: 'Effective marketing campaigns to reach your target audience'
    }
    
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">We offer a range of professional services</p>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
