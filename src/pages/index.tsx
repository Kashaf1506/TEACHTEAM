import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Link from 'next/link';
import '../styles/globals.css'; // Importing the separate CSS file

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
          
          {/* Side-by-side Boxes for Applicants & Lecturers */}
          <div className="info-boxes">
            {/* For Applicants */}
            <div className="info-box">
              <h3 className="info-box-title">For Applicants</h3>
              <p className="info-box-description">
                Are you looking to become a tutor? Fill out the form and submit your details to apply.
              </p>
              <Link href="/sign-up">
                <button className="info-box-button">Sign up as an applicant</button>
              </Link>
            </div>

            {/* For Lecturers */}
            <div className="info-box">
              <h3 className="info-box-title">For Lecturers</h3>
              <p className="info-box-description">
                Looking for a tutor? Browse applicants and select the one that fits your requirements.
              </p>
              <Link href="/tutor-page">
                <button className="info-box-button">View applicants</button>
              </Link>
            </div>
          </div>
        </section>

        {/* Display Applicants for Lecturer's View */}
        <section className="applicants-section">
          <h3 className="applicants-title">Applicants</h3>
          <div className="applicants-list">
            {applicants.length === 0 ? (
              <p className="no-applicants-message">No applicants found. Please encourage applicants to sign up!</p>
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
