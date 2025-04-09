import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useLocalStorage } from '../utils/useLocalStorage';

const SignOut: React.FC = () => {
  const [_, setIsLoggedIn] = useLocalStorage('isLoggedIn', false);
  const [loading, setLoading] = useState(true); // State for showing loading
  const router = useRouter();

  useEffect(() => {
    // Simulate some delay for the "signing out" process
    const timer = setTimeout(() => {
      setIsLoggedIn(false); // Clear the login state
      router.push('/sign-in'); // Redirect to sign-in page
    }, 2000); // 2 seconds delay for the sign-out process

    return () => clearTimeout(timer); // Cleanup timeout on component unmount
  }, [setIsLoggedIn, router]);

  return (
    <div className="container">
      {loading ? (
        <div className="loading">
          <p>Signing you out...</p>
          {/* Spinner animation */}
          <div className="spinner"></div>
        </div>
      ) : (
        <div>Redirecting...</div>
      )}
    </div>
  );
};

export default SignOut;

