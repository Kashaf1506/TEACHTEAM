import React from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/sign-in">Sign In</Link></li>
        <li><Link href="/sign-up">Sign Up</Link></li>
        <li><Link href="/TutorApplicationForm">Become a Tutor!</Link></li>
        <li><Link href="/TutorPage">Tutors</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;

