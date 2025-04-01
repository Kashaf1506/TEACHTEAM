import React, { useState } from 'react';
import Header from '../components/Header'; // Import Header
import Navbar from '../components/Navbar'; // Import Navbar
import Footer from '../components/Footer'; // Import Footer

const SignUpForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (email && password) {
      // Retrieve existing users from localStorage
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (!Array.isArray(existingUsers)) {
        localStorage.setItem('users', JSON.stringify([]));
      }
      
      // Check if the email is already registered
      if (existingUsers.some((user: any) => user.email === email)) {
        setMessage('User already exists!');
        return;
      }

      // Add new user
      const newUser = { email, password };
      const updatedUsers = [...existingUsers, newUser];
      localStorage.setItem('users', JSON.stringify(updatedUsers));

      setMessage('Sign up successful!');
    } else {
      setMessage('Please enter both email and password.');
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
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>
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
            Sign Up
          </button>
        </form>
        {message && <p className="mt-2 text-green-600 text-center">{message}</p>}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SignUpForm;
