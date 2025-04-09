import React from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link href="/">Home</Link></li>
        
        {/* Links visible for all users */}
        {/* <li><Link href="/sign-in">Sign In</Link></li>
        <li><Link href="/sign-up">Sign Up</Link></li> (since they can just click log out)*/}
        
        {/* Links visible when logged in */}
        <li><Link href="/tutor-application">Become a Tutor!</Link></li>
        <li><Link href="/tutor-page">View Applicants</Link></li>
        
        {/* Sign Out button linking to the SignOut page */}
        <li>
          <Link href="/sign-out">
            <button className="signout-button">Sign Out</button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

