import React, { useState } from 'react';
import Header from '../components/Header'; // Import Header
import Navbar from '../components/Navbar'; // Import Navbar
import Footer from '../components/Footer'; // Import Footer

const SignUpForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  // ✅ Add this password strength check
  const isPasswordStrong = (pwd: string): boolean => {
    const lengthCheck = pwd.length >= 8;
    const upperCheck = /[A-Z]/.test(pwd);
    const lowerCheck = /[a-z]/.test(pwd);
    const numberCheck = /[0-9]/.test(pwd);
    const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);

    return lengthCheck && upperCheck && lowerCheck && numberCheck && specialCheck;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (email && password) {
      // ✅ Password validation inserted here
      if (!isPasswordStrong(password)) {
        setMessage(
          'Password must be at least 8 characters and include uppercase, lowercase, number, and special character.'
        );
        return;
      }

      // Retrieve existing users from localStorage
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (!Array.isArray(existingUsers)) {
        localStorage.setItem('users', JSON.stringify([]));
      }
      
      // Check if the email is already registered
      if (existingUsers.some((user: any) => user.email === email)) {
        setMessage('User already exists!');
        return;
      }

      // Add new user
      const newUser = { email, password };
      const updatedUsers = [...existingUsers, newUser];
      localStorage.setItem('users', JSON.stringify(updatedUsers));

      setMessage('Sign up successful!');
    } else {
      setMessage('Please enter both email and password.');
    }
  };

  return (
    <div>
      {/* Header */}
      <Header />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="signup-container">
        <h2 className="signup-heading">Sign Up</h2>
        <form onSubmit={handleSubmit} className="signup-form">
          <div>
            <label className="signup-label">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="signup-input"
              required
            />
          </div>
          <div>
            <label className="signup-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="signup-input"
              required
            />
          </div>
          <button type="submit" className="signup-button">
            Sign Up
          </button>
        </form>
        {message && <p className="signup-message">{message}</p>}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SignUpForm;
