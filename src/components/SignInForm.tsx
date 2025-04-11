import { useState, useEffect } from 'react';
import { useLocalStorage } from '../utils/useLocalStorage';
import Header from '../components/Header';
import { useRouter } from 'next/router';

const SignInForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [storedUsers, setStoredUsers] = useLocalStorage<{ email: string; password: string }[]>('users', []);
  const router = useRouter();

  // Preload default user 
  useEffect(() => {
    const defaultUser = [
      {
        email: 'Janedoe21@gmail.com',
        password: 'Doe@12345',
      },
    ];
  
    // Only set if storedUsers is empty or contains different users
    if (
      storedUsers.length !== 1 ||
      storedUsers[0].email !== defaultUser[0].email ||
      storedUsers[0].password !== defaultUser[0].password
    ) {
      setStoredUsers(defaultUser);
    }
  }, [storedUsers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = storedUsers.find(
      (u: any) => u.email === email && u.password === password
    );

    if (user) {
      setMessage('Login successful!');
      setIsModalOpen(true);
      localStorage.setItem('isLoggedIn', 'true');
    } else {
      setMessage('Invalid credentials');
    }
  };

  const handleNavigation = (path: string) => {
    setIsModalOpen(false);
    router.push(path);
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

        {/* Right Side Sign-in Form with Header */}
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="signin-input"
                  required
                />
              </div>
              <div>
                <label className="signin-label">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="signin-input"
                  required
                />
              </div>
              <button type="submit" className="signin-button">
                Sign In
              </button>
            </form>
            <p
              className={`signin-message ${
                message === 'Login successful!' ? 'success' : 'error'
              }`}
            >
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

      {/* Modal */}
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
