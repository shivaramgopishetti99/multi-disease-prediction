import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // Using the existing HomePage.css

const HomePage = () => {
  return (
    <div className="home-page">
      <header className="hero-section">
        <div className="hero-content">
          <h1>Welcome to HealthPredict Suite</h1>
          <p className="tagline">
            Empowering you with insights into your health. Navigate to our specialized tools to assess potential health risks.
          </p>
          <div className="hero-placeholder-image">
            {/* Placeholder for a relevant health/tech graphic */}
            <span role="img" aria-label="health icon">🩺</span>
          </div>
          <Link to="/heart-prediction" className="cta-button primary-cta">
            Get Started: Heart Risk
          </Link>
        </div>
      </header>

      <section className="features-overview">
        <h2>Our Prediction Tools</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Heart Disease Risk</h3>
            <p>Assess your risk of cardiovascular diseases based on key health indicators.</p>
            <Link to="/heart-prediction" className="cta-button">Go to Heart Predictor</Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🩸</div>
            <h3>Diabetes Prediction</h3>
            <p>Understand your likelihood of developing diabetes with our predictive analysis.</p>
            <Link to="/diabetics-form" className="cta-button">Go to Diabetes Predictor</Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🦠</div>
            <h3>COVID-19 Outlook</h3>
            <p>Get insights into potential COVID-19 progression based on your inputs.</p>
            <Link to="/covid-prediction" className="cta-button">Go to COVID-19 Predictor</Link>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <p>&copy; {new Date().getFullYear()} HealthPredict Suite. All rights reserved.</p>
        <p>Disclaimer: Predictions are not a substitute for professional medical advice.</p>
      </footer>
    </div>
  );
};

export default HomePage;
