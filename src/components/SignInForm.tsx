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
      <div className="p-4 max-w-md mx-auto mt-8">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 shadow-md rounded-lg">
          <div>
            <label className="block font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>
          <div>
            <label className="block font-semibold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>
          <button type="submit" className="bg-blue-500 text-white p-2 w-full rounded">
            Sign In
          </button>
        </form>
        <p className={`mt-2 text-center ${message === 'Login successful!' ? 'text-green-600' : 'text-red-600'}`}>
  {message}
</p>

      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SignInForm;
