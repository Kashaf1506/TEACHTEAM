import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li><Link href="/">Home</Link></li>

        {/* Show tutor-specific or lecturer-specific links */}
        {userRole === 'tutor' && (
          <li><Link href="/tutor-application">Become a Tutor!</Link></li>
        )}
        {userRole === 'lecturer' && (
          <li><Link href="/tutor-page">View Applicants</Link></li>
        )}

        {/* Common Sign Out button */}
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
