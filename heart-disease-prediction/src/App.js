// App.js
import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import UserDetailsForm from './pages/UserDetailsForm';
import Prediction from './pages/Prediction';
import HeartPredictionPage from './pages/HeartPredictionPage';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userDetailsComplete, setUserDetailsComplete] = useState(false);

  // Function to handle successful login
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  // Route protection is handled by specific route components below

  // User details route - only accessible after authentication
  const UserDetailsRoute = ({ children }) => {
    return isAuthenticated && !userDetailsComplete ? children : 
           isAuthenticated && userDetailsComplete ? <Navigate to="/predict" /> : 
           <Navigate to="/" />;
  };

  // Prediction route - only accessible after user details are complete
  const PredictionRoute = ({ children }) => {
    return isAuthenticated && userDetailsComplete ? children : 
           isAuthenticated && !userDetailsComplete ? <Navigate to="/user-details" /> : 
           <Navigate to="/" />;
  };

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={
          isAuthenticated ? 
            (userDetailsComplete ? <Navigate to="/predict" /> : <Navigate to="/user-details" />) : 
            <LoginPage onLoginSuccess={handleLoginSuccess} />
        } />
        <Route path="/signup" element={
          isAuthenticated ? 
            (userDetailsComplete ? <Navigate to="/predict" /> : <Navigate to="/user-details" />) : 
            <SignupPage onSignupSuccess={handleLoginSuccess} />
        } />
        <Route path="/user-details" element={
          <UserDetailsRoute>
            <UserDetailsForm setUserDetailsComplete={setUserDetailsComplete} />
          </UserDetailsRoute>
        } />
        <Route path="/predict" element={
          <PredictionRoute>
            <Prediction />
          </PredictionRoute>
        } />
        <Route path="/predict/heart" element={
          <PredictionRoute>
            <HeartPredictionPage />
          </PredictionRoute>
        } />
        {/* Add other prediction routes as needed */}
      </Routes>

      {/* Login/Signup toggle only shown on login and signup pages */}
      {!isAuthenticated && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          {window.location.pathname === '/' ? (
            <p>
              Don't have an account?{' '}
              <a href="/signup" style={linkStyle}>Sign Up</a>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <a href="/" style={linkStyle}>Login</a>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const linkStyle = {
  background: 'none',
  color: '#ff1493',
  border: 'none',
  cursor: 'pointer',
  textDecoration: 'underline',
  fontSize: '14px',
  fontWeight: 'bold',
};

export default App;
