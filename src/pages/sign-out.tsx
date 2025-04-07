// pages/sign-out.tsx
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useLocalStorage } from '../utils/useLocalStorage';

const SignOut: React.FC = () => {
  const [_, setIsLoggedIn] = useLocalStorage('isLoggedIn', false);
  const router = useRouter();

  useEffect(() => {
    // Clear the login state and redirect to the Sign In page
    setIsLoggedIn(false);
    router.push('/sign-in'); // Redirect to sign-in page
  }, [setIsLoggedIn, router]);

  return <div>Signing you out...</div>; // You can customize the loading text
};

export default SignOut;
