import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebaseConfig'; // Import Firebase auth and db
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore"; 
import './Signup.css'; // Import specific CSS for Signup page
// App.css contains shared styles like .form-container, .form-wrapper, .btn-submit etc.

const Signup = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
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

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (!username || !email || !password || !confirmPassword) {
            setError('All fields are required.');
            setIsLoading(false);
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            setIsLoading(false);
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            setIsLoading(false);
            return;
        }

        try {
            // Create user with Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Store additional user details in Firestore
            try {
                await setDoc(doc(db, "users", user.uid), {
                    username: username,
                    email: user.email,
                    uid: user.uid,
                    createdAt: new Date().toISOString()
                });
                
                console.log('User document created in Firestore');
            } catch (firestoreErr) {
                console.error('Error creating user document:', firestoreErr);
                // Continue with auth even if Firestore fails
            }
            
            // Get and store token
            try {
                const idToken = await user.getIdToken();
                localStorage.setItem('token', idToken); // Store Firebase ID token
                localStorage.setItem('username', username);
                localStorage.setItem('firebaseUid', user.uid);
                
                console.log('User registration successful');
                setIsLoading(false);
                navigate('/'); // Navigate to home page after successful signup
            } catch (tokenErr) {
                console.error('Error getting token:', tokenErr);
                setError('Registration successful but error storing session. Please try logging in.');
                setIsLoading(false);
            }
        } catch (err) {
            console.error("Signup error:", err);
            
            // Handle specific Firebase auth errors
            switch(err.code) {
                case 'auth/email-already-in-use':
                    setError('This email is already registered. Please use a different email or try logging in.');
                    break;
                case 'auth/invalid-email':
                    setError('Invalid email format.');
                    break;
                case 'auth/weak-password':
                    setError('Password is too weak. Please use a stronger password.');
                    break;
                case 'auth/network-request-failed':
                    setError('Network error. Please check your internet connection.');
                    break;
                default:
                    setError('Failed to register: ' + (err.message || 'Unknown error'));
            }
            
            setIsLoading(false);
        }
    };

    return (
        <div className="form-container signup-container"> {/* Use shared and specific class */}
            <div className="form-wrapper">
                <h2>Create Account</h2>
                {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleSignup}>
                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Choose a username"
                            className="auth-input"
                        />
                    </div>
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
                            placeholder="Create a password (min. 6 characters)"
                            className="auth-input"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password:</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            placeholder="Confirm your password"
                            className="auth-input"
                        />
                    </div>
                    <button type="submit" className="btn-submit auth-button" disabled={isLoading}>
                        {isLoading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '15px' }}>
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
