// pages/index.tsx
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar'; // Import Navbar
import Link from 'next/link';
import '../styles/globals.css'; // Importing global CSS file

const Home = () => {
  const [applicants, setApplicants] = useState<any[]>([]);

  useEffect(() => {
    // Load applicants from localStorage
    const storedApplicants = JSON.parse(localStorage.getItem('applicants') || '[]');
    setApplicants(storedApplicants);
  }, []);

  return (
    <div className="homepage-container">
      
          <Header />
        <Navbar />
  
      <main className="homepage-main">
        <section>
          <h2 className="homepage-section-header">Welcome to the Tutor Management System</h2>
          
          <div className="text-center mb-12">
            <h3 className="text-xl font-semibold">For Applicants</h3>
            <p className="homepage-section-description">
              Are you looking to become a tutor? Fill out the form and submit your details to apply.
            </p>
            <Link href="/sign-up" className="homepage-link">Sign up as an applicant</Link>
          </div>

          <div className="text-center">
            <h3 className="text-xl font-semibold">For Lecturers</h3>
            <p className="homepage-section-description">
              Looking for a tutor? Browse applicants and select the one that fits your requirements.
            </p>
            <Link href="/lecturer-dashboard" className="homepage-link">View applicants</Link>
          </div>
        </section>

        {/* Display Applicants for Lecturer's View */}
        <section className="mt-12">
          <h3 className="text-2xl font-semibold text-center">Applicants</h3>
          <div className="mt-6">
            {applicants.length === 0 ? (
              <p>No applicants found. Please encourage applicants to sign up!</p>
            ) : (
              <ul className="applicant-list">
                {applicants.map((applicant, index) => (
                  <li key={index} className="applicant-item">
                    <h4 className="applicant-name">{applicant.name}</h4>
                    <p className="applicant-qualifications">{applicant.qualifications}</p>
                    <p className="applicant-subjects">{applicant.subjects.join(', ')}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
