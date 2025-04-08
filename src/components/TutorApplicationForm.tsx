import React, { useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

type TutorFormData = {
  name: string;
  role: string;
  course: string;
  previousRoles: string;
  availability: string;
  skills: string;
  credentials: string;
};

const TutorApplication: React.FC = () => {
  const [formData, setFormData] = useState<TutorFormData>({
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const existing = JSON.parse(localStorage.getItem('tutorApplicationList') || '[]');
    const updated = [...existing, formData];
    localStorage.setItem('tutorApplicationList', JSON.stringify(updated));
    window.location.href = '/TutorsList'; // simple redirect
  };

  return (
    <div>
      <Header />
      <Navbar />

      <main className="tutor-container">
        <h2 className="tutor-header">Tutor Application</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label className="tutor-label">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="tutor-input"
              required
            />
          </div>

          <div>
            <label className="tutor-label">Select Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="tutor-select"
              required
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
              className="tutor-select"
              required
            >
              <option value="">-- Select Course --</option>
              {courses.map((course) => (
                <option key={course.code} value={course.code}>
                  {course.code} - {course.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="tutor-label">Previous Roles</label>
            <input
              type="text"
              name="previousRoles"
              value={formData.previousRoles}
              onChange={handleChange}
              className="tutor-input"
            />
          </div>

          <div>
            <label className="tutor-label">Availability</label>
            <select
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className="tutor-select"
              required
            >
              <option value="">-- Select --</option>
              <option value="Part-time">Part-time</option>
              <option value="Full-time">Full-time</option>
            </select>
          </div>

          <div>
            <label className="tutor-label">Skills</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              className="tutor-input"
              required
            />
          </div>

          <div>
            <label className="tutor-label">Academic Credentials</label>
            <input
              type="text"
              name="credentials"
              value={formData.credentials}
              onChange={handleChange}
              className="tutor-input"
              required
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

export default TutorApplication;
