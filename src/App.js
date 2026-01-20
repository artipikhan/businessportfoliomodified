import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import SpecialOffers from './components/HolidayOffers';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FeedbackForm from './components/FeedbackForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    loadSubmissions();
  }, []);

  const loadSubmissions = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/submissions');
      if (response.ok) {
        const data = await response.json();
        setSubmissions(data);
      }
    } catch (error) {
      console.log('Backend not running yet');
    }
  };

  const addSubmission = async (submission) => {
    try {
      const response = await fetch('http://localhost:5000/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission)
      });
      if (response.ok) {
        const newSubmission = await response.json();
        setSubmissions([...submissions, newSubmission]);
        return true;
      }
    } catch (error) {
      console.error('Error saving submission:', error);
    }
    return false;
  };

  return (
    <div className="App">
      <Header />
      <Hero />
      <Services />
      <SpecialOffers />
      <Portfolio />
      <Testimonials />
      <Contact onSubmit={addSubmission} submissions={submissions} />
      <FeedbackForm />
      <Footer />
    </div>
  );
}

export default App;
