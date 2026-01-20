import React, { useState } from 'react';
import './Contact.css';

function Contact({ onSubmit, submissions }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [showSubmissions, setShowSubmissions] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all fields');
      return;
    }

    const success = await onSubmit({
      ...formData,
      timestamp: new Date().toISOString()
    });

    if (success) {
      setSuccessMessage('Message sent successfully! We will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      alert('Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">We'd love to hear from you</p>
        
        <div className="contact-wrapper">
          <div className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
              {successMessage && <p className="success-message">{successMessage}</p>}
            </form>
          </div>

          <div className="contact-info-section">
            <div className="contact-info-item">
              <h3>📍 Address</h3>
              <p>DSCE, kumarswamy layout</p>
            </div>
            <div className="contact-info-item">
              <h3>📞 Phone</h3>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="contact-info-item">
              <h3>📧 Email</h3>
              <p>artipikhan8@gmail.com</p>
            </div>
            <div className="contact-info-item">
              <h3>⏰ Hours</h3>
              <p>Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat: 10:00 AM - 4:00 PM</p>
            </div>

            <button 
              className="view-submissions-btn" 
              onClick={() => setShowSubmissions(!showSubmissions)}
            >
              {showSubmissions ? '✕ Hide' : '👁️ View'} Submissions ({submissions.length})
            </button>

            {showSubmissions && (
              <div className="submissions-list">
                <h4>Recent Submissions</h4>
                {submissions.length === 0 ? (
                  <p>No submissions yet</p>
                ) : (
                  submissions.map((sub, idx) => (
                    <div key={idx} className="submission-item">
                      <strong>{sub.name}</strong>
                      <p>{sub.email}</p>
                      <small>{sub.subject}</small>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
