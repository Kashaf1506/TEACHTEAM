import { useState } from 'react';
import { useRouter } from 'next/router';
import { applicantApi, lecturerApi } from '../services/api';

export default function SignUpForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [userType, setUserType] = useState<'applicant' | 'lecturer'>('applicant');
  const [message, setMessage] = useState<{text: string, isError: boolean}>({text: '', isError: false});
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.firstName || !formData.lastName) {
      setMessage({text: 'All fields are required', isError: true});
      return false;
    }

    if (formData.password.length < 8) {
      setMessage({text: 'Password must be at least 8 characters', isError: true});
      return false;
    }

    if (!formData.email.includes('@')) {
      setMessage({text: 'Invalid email format', isError: true});
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage({text: 'Passwords do not match', isError: true});
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({text: '', isError: false});

    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      const registrationData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      };

      if (userType === 'applicant') {
        await applicantApi.signUpApplicant(registrationData);
      } else {
        await lecturerApi.signUpLecturer(registrationData);
      }

      setIsModalOpen(true);
      setMessage({text: '', isError: false});
    } catch (error: unknown) {
      let errorMessage = 'Registration failed';

      if (typeof error === 'object' && error !== null) {
        if ('response' in error) {
          const axiosError = error as { response: { data: { message?: string } } };
          errorMessage = axiosError.response?.data?.message || errorMessage;
        } else if ('message' in error) {
          errorMessage = (error as Error).message;
        }
      }

      setMessage({text: errorMessage, isError: true});
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
          <header className="header">
      <h1 className="header-title">TEACHTEAM </h1>
    </header>
          </div>

          <div
            className="signin-container"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <h2 className="signin-heading">Sign Up</h2>
            <form onSubmit={handleSubmit} className="signin-form">
              <div>
                <label className="signin-label">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="signin-input"
                  required
                />
              </div>
              <div>
                <label className="signin-label">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="signin-input"
                  required
                />
              </div>
              <div>
                <label className="signin-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="signin-input"
                  required
                />
              </div>
              <div>
                <label className="signin-label">Password (min 8 characters)</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="signin-input"
                  required
                  minLength={8}
                />
              </div>
              <div>
                <label className="signin-label">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="signin-input"
                  required
                  minLength={8}
                />
              </div>
              
              <div style={{ margin: '1rem 0' }}>
                <label className="signin-label">I am a:</label>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                  <label>
                    <input
                      type="radio"
                      name="userType"
                      checked={userType === 'applicant'}
                      onChange={() => setUserType('applicant')}
                    />
                    Applicant
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="userType"
                      checked={userType === 'lecturer'}
                      onChange={() => setUserType('lecturer')}
                    />
                    Lecturer
                  </label>
                </div>
              </div>

              <button type="submit" className="signin-button" disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Sign Up'}
              </button>
            </form>

            {message.text && (
              <p style={{ color: message.isError ? 'red' : 'green', marginTop: '1rem' }}>
                {message.text}
              </p>
            )}

            <button 
              style={{
                marginTop: '1rem',
                background: 'none',
                border: 'none',
                color: '#0066cc',
                cursor: 'pointer',
                textDecoration: 'underline'
              }} 
              onClick={handleLoginRedirect}
            >
              Already have an account? Sign In
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            maxWidth: '500px',
            width: '100%',
            textAlign: 'center'
          }}>
            <h2>Account Created Successfully!</h2>
            <p>You can now log in with your credentials.</p>
            <div style={{ marginTop: '1.5rem' }}>
              <button 
                onClick={handleLoginRedirect}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#0066cc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
