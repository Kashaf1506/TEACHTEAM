import { useState } from 'react';
import { useLocalStorage } from '../utils/useLocalStorage';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useRouter } from 'next/router';

const SignInForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [storedUsers] = useLocalStorage('users', []);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = storedUsers.find((u: any) => u.email === email && u.password === password);

    if (user) {
      setMessage('Login successful!');
      setIsModalOpen(true); // Open the modal
      localStorage.setItem('isLoggedIn', 'true'); // Set the logged-in status in localStorage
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
      <Header />
      <div className="signin-container">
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
        <p className={`signin-message ${message === 'Login successful!' ? 'success' : 'error'}`}>
          {message}
        </p>

        {/* Smaller Sign Up Button */}
        <button className="sign-up-button2" onClick={() => router.push('/sign-up')}>
          Don't have an account? Sign Up
        </button>
      </div>
      <Footer />

      {/* Basic Modal */}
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
    </div>
  );
};

export default SignInForm;
