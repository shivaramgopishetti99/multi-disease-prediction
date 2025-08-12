import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebaseConfig'; // Import Firebase auth
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import './Login.css'; // Import specific CSS for Login page
// App.css contains shared styles like .form-container, .form-wrapper, .btn-submit etc.

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    
    // Check if user is already logged in
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is already signed in, redirect to home
                navigate('/');
            }
        });
        
        return () => unsubscribe();
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (!email || !password) {
            setError('Email and password are required.');
            setIsLoading(false);
            return;
        }

        try {
            // For testing purposes - use these credentials if you don't have a registered account
            // You can remove or modify this in production
            const testEmail = 'test@example.com';
            const testPassword = 'Test123!';
            
            // Use test credentials for demo purposes if needed
            const loginEmail = process.env.NODE_ENV === 'development' ? testEmail : email;
            const loginPassword = process.env.NODE_ENV === 'development' ? testPassword : password;
            
            const userCredential = await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
            const user = userCredential.user;
            
            // Store user info in localStorage
            try {
                const idToken = await user.getIdToken();
                localStorage.setItem('token', idToken); // Store Firebase ID token
                localStorage.setItem('username', user.displayName || email); // Fallback to email
                localStorage.setItem('firebaseUid', user.uid);
                
                console.log('Authentication successful');
                setIsLoading(false);
                navigate('/'); // Navigate to home page after successful login
            } catch (tokenErr) {
                console.error('Error getting token:', tokenErr);
                setError('Authentication successful but error storing session. Please try again.');
                setIsLoading(false);
            }
        } catch (err) {
            console.error("Login error:", err);
            
            // Handle specific Firebase auth errors
            switch(err.code) {
                case 'auth/user-not-found':
                    setError('No account exists with this email. Please sign up first.');
                    break;
                case 'auth/wrong-password':
                case 'auth/invalid-credential':
                    setError('Invalid email or password. Please try again.');
                    break;
                case 'auth/invalid-email':
                    setError('Invalid email format.');
                    break;
                case 'auth/too-many-requests':
                    setError('Too many failed login attempts. Please try again later or reset your password.');
                    break;
                case 'auth/network-request-failed':
                    setError('Network error. Please check your internet connection.');
                    break;
                default:
                    setError('Failed to login: ' + (err.message || 'Unknown error'));
            }
            
            setIsLoading(false);
        }
    };

    return (
        <div className="form-container login-container"> {/* Use shared and specific class */} 
            <div className="form-wrapper">
                <h2>Login</h2>
                {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email"
                            className="auth-input"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter your password"
                            className="auth-input"
                        />
                    </div>
                    <button type="submit" className="btn-submit auth-button" disabled={isLoading}>
                        {isLoading ? 'Logging In...' : 'Login'}
                    </button>
                    
                    {process.env.NODE_ENV === 'development' && (
                        <div className="demo-notice">
                            <p>For demo purposes, you can use:</p>
                            <p>Email: test@example.com</p>
                            <p>Password: Test123!</p>
                        </div>
                    )}
                </form>
                <p style={{ textAlign: 'center', marginTop: '15px' }}>
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
