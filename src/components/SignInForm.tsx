import { useState } from 'react';
import { useLocalStorage } from '../utils/useLocalStorage';
import Header from '../components/Header'; // Import Header
import Navbar from '../components/Navbar'; // Import Navbar
import Footer from '../components/Footer'; // Import Footer

const SignInForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [storedUsers] = useLocalStorage('users', []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = storedUsers.find((u: any) => u.email === email && u.password === password);

    if (user) {
      setMessage('Login successful!');
    } else {
      setMessage('Invalid credentials');
    }
  };

  return (
    <div>
      {/* Header */}
      <Header />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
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
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SignInForm;
