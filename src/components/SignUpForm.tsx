import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';

const SignUpForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  // Dummy user data setup
  useEffect(() => {
    const dummyUsers = [{ email: 'test@example.com', password: 'Test@1234' }];
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    if (existingUsers.length === 0) {
      localStorage.setItem('users', JSON.stringify(dummyUsers));
    }
  }, []);

  // Password validation (used in sign-in for now)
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

    // TODO
    setMessage('Not functional yet');
  };

  const handleLoginRedirect = () => {
    router.push('/sign-in');
  };

  return (
    <div>
      <div style={{ display: 'flex', height: '100vh' }}>
        {/* Left Side Image */}
        <div
          style={{
            flex: 1,
            backgroundImage: "url('/digby-cheung-C0mRoL82zV0-unsplash.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Right Side Sign-up Form with Header */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: '2rem',
            position: 'relative',
          }}
        >
          {/* Smaller Header */}
          <div style={{ marginBottom: '1rem' }}>
            <Header />
          </div>

          <div className="signup-container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 className="signup-heading">Sign Up</h2>

            {/* Sign-up logic is not implemented*/}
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

            <button onClick={handleLoginRedirect} className="sign-in-button2">
              Already have an account? Log in here!
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default SignUpForm;


      {/* 
      TODO:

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
      */}
