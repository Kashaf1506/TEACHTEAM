import { useState } from 'react';
import { useRouter } from 'next/router';
import { applicantApi, lecturerApi } from '../services/api';

interface AuthResponse {
  token?: string;
  user: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  };
}

export default function SignInForm() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [userType, setUserType] = useState<'applicant' | 'lecturer'>('applicant');
  const [message, setMessage] = useState<{text: string, isError: boolean}>({text: '', isError: false});
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({text: '', isError: false});

    try {
      // Make API call based on user type
      const apiResponse = userType === 'applicant'
        ? await applicantApi.signInApplicant(credentials)
        : await lecturerApi.signInLecturer(credentials);

      // Type assertion after verifying response
      const response = apiResponse as AuthResponse;

      // Validate response structure
      if (response?.user?.id && response?.user?.email) {
        setIsModalOpen(true);
      } else {
        throw new Error('Invalid server response');
      }
    } catch (error: any) {
      let errorMessage = 'Login failed. Please try again.';
      
      if (error.response) {
        if (error.response.status === 404) {
          errorMessage = 'Account not found. Please check your email or sign up.';
        } else if (error.response.status === 401) {
          errorMessage = 'Incorrect password. Please try again.';
        } else if (error.response.data?.message) {
          errorMessage = error.response.data.message;
        }
      }
      
      setMessage({text: errorMessage, isError: true});
    } finally {
      setLoading(false);
    }
  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleNavigation = (path: string) => {
    setIsModalOpen(false);
    router.push(path);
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
              <h1 className="header-title">TEACHTEAM</h1>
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
            <h2 className="signin-heading">Sign In</h2>
            <form onSubmit={handleSubmit} className="signin-form">
              <div>
                <label className="signin-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={credentials.email}
                  onChange={handleChange}
                  className="signin-input"
                  required
                />
              </div>
              <div>
                <label className="signin-label">Password</label>
                <input
                  type="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  className="signin-input"
                  required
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

              <button 
                type="submit" 
                className="signin-button" 
                disabled={loading}
                style={{
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  padding: '10px 15px',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            {message.text && (
              <p style={{ 
                color: message.isError ? 'red' : 'green',
                marginTop: '1rem'
              }}>
                {message.text}
              </p>
            )}

            <button 
              onClick={() => router.push('/sign-up')}
              style={{
                background: 'none',
                border: 'none',
                color: '#4CAF50',
                marginTop: '1rem',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Don't have an account? Sign Up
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
            width: '400px',
            maxWidth: '90%',
            textAlign: 'center'
          }}>
            <h2 style={{ marginBottom: '1rem' }}>Welcome!</h2>
            {userType === 'applicant' ? (
              <>
                <p style={{ marginBottom: '1.5rem' }}>Would you like to become a tutor?</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                  <button
                    onClick={() => handleNavigation('/tutor-application')}
                    style={{
                      backgroundColor: '#2196F3',
                      color: 'white',
                      padding: '8px 16px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Become a Tutor!
                  </button>
                </div>
              </>
            ) : (
              <>
                <p style={{ marginBottom: '1.5rem' }}>You can view applicants now</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                  <button
                    onClick={() => handleNavigation('/tutor-page')}
                    style={{
                      backgroundColor: '#607D8B',
                      color: 'white',
                      padding: '8px 16px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    View Applicants
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}