import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  const [userRole, setUserRole] = useState<string | null>(null);
  
  useEffect(() => {
    // Get the full user data from localStorage (where we store it during sign-in)
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        // Set role based on the stored data (tutor/applicant or lecturer)
        setUserRole(parsedUser.role || (parsedUser.email?.includes('@tutor.') ? 'tutor' : 'lecturer'));
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link href="/">Home</Link></li>

        {/* Show tutor-specific or lecturer-specific links */}
        {(userRole === 'tutor' || userRole === 'applicant') && (
          <li><Link href="/tutor-application">Become a Tutor!</Link></li>
        )}
        {userRole === 'lecturer' && (
          <li><Link href="/tutor-page">View Applicants</Link></li>
        )}
        
        {/* Common links */}
        <li>
          <Link href="/profile">My Profile</Link>
        </li>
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