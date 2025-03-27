import React from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex gap-4">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/sign-in">Sign In</Link></li>
        <li><Link href="/sign-up">Sign Up</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
