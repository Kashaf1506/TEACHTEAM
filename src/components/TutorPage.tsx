import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TutorsList: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    // Clear the localStorage on page load
    localStorage.removeItem('tutorApplicationList');

    // Optionally, set empty state immediately
    setApplications([]);
  }, []);

  return (
    <div>
      <Header />
      <Navbar />
      <main className="tutor-container">
        <h2 className="tutor-header">All Tutor Applicants</h2>
        {applications.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          applications.map((app, idx) => (
            <div key={idx} className="applicant-item">
              <p className="applicant-name">👤 {app.name}</p>
              <p className="applicant-qualifications">📚 {app.credentials}</p>
              <p className="applicant-subjects">🛠️ {app.skills}</p>
              <p>📘 Course: {app.course}</p>
              <p>🧑‍🏫 Role: {app.role}</p>
              <p>🕒 Availability: {app.availability}</p>
              {app.previousRoles && <p>📌 Previous Roles: {app.previousRoles}</p>}
            </div>
          ))
        )}
      </main>
      <Footer />
    </div>
  );
};

export default TutorsList;
