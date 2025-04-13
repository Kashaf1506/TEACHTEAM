import { useState, useEffect } from 'react';
import { useLocalStorage } from '../utils/useLocalStorage'; // Custom hook for localStorage
import Header from '../components/Header'; // Header component for the page
import { useRouter } from 'next/router'; // Next.js router for page navigation

const SignInForm: React.FC = () => {
  // State variables to hold the values of the form fields and message
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state (whether to show modal or not)
  const [storedUsers, setStoredUsers] = useLocalStorage<{ email: string; password: string }[]>('users', []); // Users data from localStorage using custom hook
  const router = useRouter(); // Next.js router to navigate between pages

  // Preload default user if no users are found in localStorage
  useEffect(() => {
    const hasUsers = localStorage.getItem('users');
    if (!hasUsers) {
      const defaultUser = [
        {
          email: 'Janedoe21@gmail.com', // Default user email
          password: 'Doe@12345', // Default user password
        },
      ];
      setStoredUsers(defaultUser); // Save default user to localStorage
    }
  }, []);

  // Handle form submission when user tries to sign in
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission behavior
    const user = storedUsers.find(
      (u: any) => u.email === email && u.password === password // Find user in stored users based on email and password
    );

    if (user) {
      setMessage('Login successful!'); // Show success message
      setIsModalOpen(true); // Open modal
      localStorage.setItem('isLoggedIn', 'true'); // Set user as logged in in localStorage
    } else {
      setMessage('Invalid credentials'); // Show error message for invalid credentials
    }
  };

  // Handle navigation based on the button click inside the modal
  const handleNavigation = (path: string) => {
    setIsModalOpen(false); // Close the modal
    router.push(path); // Navigate to the specified path
  };

  return (
    <div>
      <div style={{ display: 'flex', height: '100vh' }}>
        {/* Left Side Image */}
        <div
          style={{
            flex: 1,
            backgroundImage: "url('/digby-cheung-C0mRoL82zV0-unsplash.jpg')", // Background image for left side
            backgroundSize: 'cover', // Ensure the image covers the entire area
            backgroundPosition: 'center', // Center the image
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
            <Header /> {/* Header component */}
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
              {/* Email input */}
              <div>
                <label className="signin-label">Email</label>
                <input
                  type="email"
                  value={email} // Bind the input value to the email state
                  onChange={(e) => setEmail(e.target.value)} // Update email state on change
                  className="signin-input"
                  required
                />
              </div>
              {/* Password input */}
              <div>
                <label className="signin-label">Password</label>
                <input
                  type="password"
                  value={password} // Bind the input value to the password state
                  onChange={(e) => setPassword(e.target.value)} // Update password state on change
                  className="signin-input"
                  required
                />
              </div>
              <button type="submit" className="signin-button">
                Sign In
              </button>
            </form>
            {/* Display success or error message */}
            <p
              className={`signin-message ${
                message === 'Login successful!' ? 'success' : 'error'
              }`}
            >
              {message} {/* Show either 'Login successful!' or 'Invalid credentials' */}
            </p>

            {/* Redirect to sign up page if user doesn't have an account */}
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
              {/* Button to navigate to tutor application */}
              <button
                onClick={() => handleNavigation('/tutor-application')}
                className="modal-button blue"
              >
                Become a Tutor!
              </button>
              {/* Button to navigate to tutor page */}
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
