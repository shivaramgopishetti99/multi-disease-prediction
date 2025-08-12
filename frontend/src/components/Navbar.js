 import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebaseConfig'; // Assuming firebaseConfig is in src
import './Navbar.css'; // Assuming Navbar.css exists and is styled

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe(); // Cleanup subscription on unmount
  }, []);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/login');
    } catch (error) {
      console.error('Logout Error:', error);
    }
  };

  if (loading) {
    // Render a minimal navbar or a loading indicator while auth state is resolving
    return (
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/" className="navbar-logo">HeartPredict</Link>
        </div>
        <ul className="navbar-links">
          <li>Loading...</li>
        </ul>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to={user ? "/" : "/login"} className="navbar-logo">HeartPredict</Link>
      </div>
      <ul className="navbar-links">
        {user ? (
          <>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/heart-prediction">Heart Prediction</Link></li>
            <li><Link to="/diabetics-form">Diabetes Predict</Link></li>
            <li><Link to="/covid-prediction">COVID-19 Predict</Link></li>
            <li><button onClick={handleLogout} className="navbar-button logout-button">Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;