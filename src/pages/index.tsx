import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Link from 'next/link';
import '../styles/globals.css'; // Importing the separate CSS file

const Home = () => {
  return (
    <div className="homepage-container">
      <Header />
      <Navbar />
  
      <main className="homepage-main">
        <section>
          <h2 className="homepage-section-header">Welcome to TeachTeam!</h2>
          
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
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
