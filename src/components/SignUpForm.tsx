import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';

const SignUpForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility
  const router = useRouter();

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
      setIsModalOpen(true); // Show the modal after successful sign-up
    } else {
      setMessage('Please enter both email and password.');
    }
  };

  // Redirect to login page if the user already exists
  const handleLoginRedirect = () => {
    router.push('/sign-in');
  };

  // Handle navigation when modal button is clicked
  const handleNavigation = (path: string) => {
    router.push(path);
    setIsModalOpen(false); // Close the modal after navigation
  };

  return (
    <div>
      {/* Header */}
      <Header />

      {/* Main Content - Sign Up Form */}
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

        {/* Small redirect button for existing users */}
        <button onClick={handleLoginRedirect} className="sign-in-button2">
          Already have an account? Log in here!
        </button>
      </div>

      {/* Modal for post-signup actions */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Welcome!</h2>
            <p>Would you like to become a tutor or view applicants?</p>
            <div className="modal-buttons">
              <button onClick={() => handleNavigation('/tutor-application')} className="modal-button blue">
                Become a Tutor!
              </button>
              <button onClick={() => handleNavigation('/tutor-page')} className="modal-button gray">
                View Applicants
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SignUpForm;
