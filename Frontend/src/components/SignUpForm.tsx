import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import { applicantApi, lecturerApi } from '../services/api';

interface SignUpData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  userType: 'applicant' | 'lecturer';
}

const SignUpForm: React.FC = () => {
  const [formData, setFormData] = useState<SignUpData>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    userType: 'applicant'
  });
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const isPasswordStrong = (pwd: string): boolean => {
    const lengthCheck = pwd.length >= 8;
    const upperCheck = /[A-Z]/.test(pwd);
    const lowerCheck = /[a-z]/.test(pwd);
    const numberCheck = /[0-9]/.test(pwd);
    const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
    return lengthCheck && upperCheck && lowerCheck && numberCheck && specialCheck;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!isPasswordStrong(formData.password)) {
      setMessage('Password must be at least 8 characters and include uppercase, lowercase, number, and special character.');
      setIsLoading(false);
      return;
    }

    try {
      if (formData.userType === 'applicant') {
        await applicantApi.signUpApplicant({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName
        });
      } else {
        await lecturerApi.signUpLecturer({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName
        });
      }
      
      setMessage('');
      setIsModalOpen(true);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginRedirect = () => {
    router.push('/sign-in');
  };

  return (
    <div>
      <div style={{ display: 'flex', height: '100vh' }}>
        <div
          style={{
            flex: 1,
            backgroundImage: "url('/digby-cheung-C0mRoL82zV0-unsplash.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: '2rem',
            position: 'relative',
          }}
        >
          <div style={{ marginBottom: '1rem' }}>
            <Header />
          </div>

          <div className="signup-container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 className="signup-heading">Sign Up</h2>

            <form onSubmit={handleSubmit} className="signup-form">
              <div>
                <label className="signup-label">User Type</label>
                <select
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  className="signup-input"
                  required
                >
                  <option value="applicant">Applicant</option>
                  <option value="lecturer">Lecturer</option>
                </select>
              </div>
              <div>
                <label className="signup-label">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="signup-input"
                  required
                />
              </div>
              <div>
                <label className="signup-label">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="signup-input"
                  required
                />
              </div>
              <div>
                <label className="signup-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="signup-input"
                  required
                />
              </div>
              <div>
                <label className="signup-label">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="signup-input"
                  required
                />
              </div>
              <button type="submit" className="signup-button" disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Sign Up'}
              </button>
            </form>

            {message && <p className="signup-message error">{message}</p>}

            <button onClick={handleLoginRedirect} className="sign-in-button2">
              Already have an account? Log in here!
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Account Created Successfully!</h2>
            <p>You can now log in with your credentials.</p>
            <div className="modal-buttons">
              <button
                onClick={handleLoginRedirect}
                className="modal-button blue"
              >
                Log in here
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignUpForm;