import React from 'react';
import './Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'John Smith',
      role: 'CEO, Tech Startup',
      content: 'Amazing service and professional team. They delivered exactly what we needed on time.',
      rating: 5
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Business Owner',
      content: 'Outstanding work! The team was responsive and created a solution that exceeded our expectations.',
      rating: 5
    },
    {
      id: 3,
      name: 'Mike Davis',
      role: 'Marketing Director',
      content: 'Great attention to detail and excellent communication throughout the project.',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-subtitle">Hear from the businesses we've helped</p>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="stars">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <h4>{testimonial.name}</h4>
              <p className="testimonial-role">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
