import React, { useState } from 'react';
import './FeedbackForm.css';

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    rating: 0,
    feedback: ''
  });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submissions, setSubmissions] = useState([]);

  React.useEffect(() => {
    const savedSubmissions = localStorage.getItem('feedbackSubmissions');
    if (savedSubmissions) {
      setSubmissions(JSON.parse(savedSubmissions));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleStarClick = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleStarHover = (rating) => {
    setHoveredStar(rating);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || formData.rating === 0) {
      alert('Please fill in all required fields and provide a rating');
      return;
    }

    const submission = {
      ...formData,
      timestamp: new Date().toISOString()
    };

    // Save to localStorage
    saveToLocalStorage(submission);
    
    // Download the feedback file
    downloadFeedback(submission);
    
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        rating: 0,
        feedback: ''
      });
    }, 3000);
  };

  const saveToLocalStorage = (data) => {
    try {
      const existingSubmissions = JSON.parse(localStorage.getItem('feedbackSubmissions') || '[]');
      const updatedSubmissions = [...existingSubmissions, data];
      localStorage.setItem('feedbackSubmissions', JSON.stringify(updatedSubmissions));
      setSubmissions(updatedSubmissions);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      alert('Error saving feedback. Please try again.');
    }
  };

  const downloadFeedback = (data) => {
    const jsonData = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `feedback_${data.name}_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const StarRating = () => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star ${star <= (hoveredStar || formData.rating) ? 'active' : ''}`}
            onClick={() => handleStarClick(star)}
            onMouseEnter={() => handleStarHover(star)}
            onMouseLeave={() => setHoveredStar(0)}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="feedback-form-container">
      <div className="feedback-form">
        <h2>Feedback Form</h2>
        {submitted ? (
          <div className="success-message">
            <p>Thank you for your feedback! Your response has been saved locally and downloaded.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email ID *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label>Rating *</label>
              <StarRating />
              <span className="rating-text">
                {formData.rating > 0 && `${formData.rating} out of 5 stars`}
              </span>
            </div>

            <div className="form-group">
              <label htmlFor="feedback">Additional Feedback</label>
              <textarea
                id="feedback"
                name="feedback"
                value={formData.feedback}
                onChange={handleChange}
                rows="4"
                placeholder="Share your thoughts with us (optional)"
              />
            </div>

            <button type="submit" className="submit-btn">
              Submit & Download Feedback
            </button>
          </form>
        )}
        
        {submissions.length > 0 && (
          <div className="submissions-summary">
            <h3>Total Submissions: {submissions.length}</h3>
            <div className="recent-submissions">
              <h4>Recent Submissions:</h4>
              {submissions.slice(-3).reverse().map((submission, index) => (
                <div key={index} className="submission-item">
                  <strong>{submission.name}</strong> - {submission.rating}/5 stars
                  <br />
                  <small>{new Date(submission.timestamp).toLocaleString()}</small>
                </div>
              ))}
              {submissions.length > 3 && (
                <p className="more-submissions">...and {submissions.length - 3} more</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackForm;
