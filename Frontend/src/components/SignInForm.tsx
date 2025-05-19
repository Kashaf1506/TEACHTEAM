import { useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import { applicantApi, lecturerApi } from '../services/api';

interface SignInCredentials {
  email: string;
  password: string;
}

const SignInForm: React.FC = () => {
  const [credentials, setCredentials] = useState<SignInCredentials>({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      // Try applicant login first
      const applicantResponse = await applicantApi.signInApplicant(credentials);
      
      // Handle successful login
      setMessage('Login successful!');
      setIsModalOpen(true);
      
      // You can access the user data from applicantResponse
      console.log('Logged in applicant:', applicantResponse);

    } catch (applicantError) {
      try {
        // Try lecturer login if applicant fails
        const lecturerResponse = await lecturerApi.signInLecturer(credentials);
        
        // Handle successful login
        setMessage('Login successful!');
        setIsModalOpen(true);
        
        // You can access the user data from lecturerResponse
        console.log('Logged in lecturer:', lecturerResponse);

      } catch (lecturerError) {
        setMessage('Invalid email or password');
      }
    } finally {
      setIsLoading(false);
    }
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
            <Header />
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
              <button type="submit" className="signin-button" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className={`signin-message ${message === 'Login successful!' ? 'success' : 'error'}`}>
              {message}
            </p>

            <button
              className="sign-up-button2"
              onClick={() => router.push('/sign-up')}
            >
              Don't have an account? Sign Up
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Welcome!</h2>
            <p>Would you like to become a tutor or view applicants?</p>
            <div className="modal-buttons">
              <button
                onClick={() => handleNavigation('/tutor-application')}
                className="modal-button blue"
              >
                Become a Tutor!
              </button>
              <button
                onClick={() => handleNavigation('/tutor-page')}
                className="modal-button gray"
              >
                View Applicants
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignInForm;