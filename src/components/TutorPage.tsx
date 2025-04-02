import React, { useState } from 'react';
import TutorApplicationForm from '../components/TutorApplicationForm'; // Import the form
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const TutorPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    course: '',
    previousRoles: '',
    availability: '',
    skills: '',
    credentials: '',
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem('tutorApplication', JSON.stringify(formData));
    alert('Application submitted!');
  };

  return (
    <div>
      <Header />
      <Navbar />

      <main className="tutor-container">
        <h2 className="tutor-header">Apply for Tutor/Lab Assistant Role</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label className="tutor-label">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="tutor-input"
            />
          </div>

          <button type="submit" className="tutor-button">
            Submit Application
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default TutorPage;
