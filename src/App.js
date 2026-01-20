import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import SpecialOffers from './components/HolidayOffers';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FeedbackForm from './components/FeedbackForm';
import Login from './components/Login';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [submissions, setSubmissions] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check login status
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    
    // Load submissions only if not logged in (to avoid conflicts)
    if (!loggedIn) {
      loadSubmissions();
    }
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

  const handleLogin = (email) => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
  };

  return (
    <div className="App">
      {isLoggedIn ? (
        <>
          <Header />
          <Hero />
          <Services />
          <SpecialOffers />
          <Portfolio />
          <Testimonials />
          <Contact onSubmit={addSubmission} submissions={submissions} />
          <FeedbackForm />
          <Footer />
        </>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
