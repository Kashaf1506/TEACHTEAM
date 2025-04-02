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

  const courses = [
    { code: 'COSC1234', name: 'Full Stack Development' },
    { code: 'COSC2345', name: 'Data Structures' },
    { code: 'COSC3456', name: 'Machine Learning' },
  ];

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

          <div>
            <label className="tutor-label">Select Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="tutor-select"
            >
              <option value="">-- Select --</option>
              <option value="Tutor">Tutor</option>
              <option value="Lab Assistant">Lab Assistant</option>
            </select>
          </div>

          <div>
            <label className="tutor-label">Select Course</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
              className="tutor-select"
            >
              <option value="">-- Select Course --</option>
              {courses.map((course) => (
                <option key={course.code} value={course.code}>
                  {course.code} - {course.name}
                </option>
              ))}
            </select>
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
