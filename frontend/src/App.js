// App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import HomePage from './pages/HomePage';
import HeartPredictionPage from './pages/HeartPredictionPage';
import DiabeticsForm from './pages/DiabeticsForm';
import CovidPredictionPage from './pages/CovidPredictionPage';
import Prediction from './pages/Prediction';
import Navbar from './components/Navbar';
import { auth } from './firebaseConfig'; // Import Firebase auth
import { onAuthStateChanged } from "firebase/auth";
import './App.css';

// Helper to check auth status (can be expanded)
// const isAuthenticated = () => !!localStorage.getItem('token'); // Old way

const ProtectedRoute = ({ children }) => {
  const [isAuthResolved, setIsAuthResolved] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
      setIsAuthResolved(true);
    });
    return () => unsubscribe();
  }, []);

  if (!isAuthResolved) {
    return <div>Loading...</div>; // Or a spinner component
  }

  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route 
        path="/heart-prediction" 
        element={<ProtectedRoute><HeartPredictionPage /></ProtectedRoute>}
      />
      <Route 
        path="/diabetics-form" 
        element={<ProtectedRoute><DiabeticsForm /></ProtectedRoute>}
      />
      {/* <Route 
        path="/heart-prediction" 
        element={isAuthenticated() ? <HeartPredictionPage /> : <Navigate to="/login" replace />}
      /> */}
      <Route 
        path="/covid-prediction" 
        element={<ProtectedRoute><CovidPredictionPage /></ProtectedRoute>}
      />
      <Route 
        path="/prediction-results" 
        element={<ProtectedRoute><Prediction /></ProtectedRoute>}
      />
      {/* Home/Landing page route */}
      <Route 
        path="/"
        element={<ProtectedRoute><HomePage /></ProtectedRoute>}
      />
      {/* Fallback for any other unmatched route */}
      <Route path="*" element={<Navigate to="/" replace />} />
      {/* Let ProtectedRoute on /home handle initial auth and redirect for unmatched to /home or /login */}
    </Routes>
  );
}

function App() {
  // During testing, BrowserRouter might not be available
  // The try-catch for BrowserRouter might not be necessary for standard CRA setups
  // but kept if it addresses a specific testing environment issue.
    return (
      <BrowserRouter>
      <Navbar />
      <div className="App"> {/* Consider if .App styling is still desired or if it conflicts with full-page components */}
          <AppRoutes />
        </div>
      </BrowserRouter>
    );
}

export default App;
