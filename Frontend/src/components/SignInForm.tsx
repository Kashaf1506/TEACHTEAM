import { useState } from 'react';
import { useRouter } from 'next/router';
import { applicantApi, lecturerApi } from '../services/api';

export default function SignInForm() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [userType, setUserType] = useState<'applicant' | 'lecturer'>('applicant');
  const [message, setMessage] = useState<{text: string, isError: boolean}>({text: '', isError: false});
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({text: '', isError: false});

    try {
      if (userType === 'applicant') {
        await applicantApi.signInApplicant(credentials);
      } else {
        await lecturerApi.signInLecturer(credentials);
      }
      
      setIsModalOpen(true);
      setMessage({text: '', isError: false});
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setMessage({text: errorMessage, isError: true});
    } finally {
      setIsLoading(false);
    }
  };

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

              <button type="submit" className="signin-button" disabled={isLoading}>
                {isLoading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            {message.text && (
              <p className={`signin-message ${message.isError ? 'error' : ''}`}>
                {message.text}
              </p>
            )}

            <button className="sign-up-button2" onClick={() => router.push('/sign-up')}>
              Don't have an account? Sign Up
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Welcome!</h2>
            {userType === 'applicant' ? (
              <>
                <p>Would you like to become a tutor?</p>
                <div className="modal-buttons">
                  <button
                    onClick={() => handleNavigation('/tutor-application')}
                    className="modal-button blue"
                  >
                    Become a Tutor!
                  </button>
                </div>
              </>
            ) : (
              <>
                <p>You can view applicants now</p>
                <div className="modal-buttons">
                  <button
                    onClick={() => handleNavigation('/tutor-page')}
                    className="modal-button gray"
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