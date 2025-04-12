import React, { useState } from 'react';
import { useRouter } from 'next/router';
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
  const router = useRouter();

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

  const validateForm = () => {
    const courseCodePattern = /^COSC\d{4}$/;
    if (!courseCodePattern.test(formData.course)) {
      alert('Course code must match COSCxxxx format.');
      return false;
    }
    if (!['Full-time', 'Part-time'].includes(formData.availability)) {
      alert('Availability must be either Full-time or Part-time.');
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const existing = JSON.parse(localStorage.getItem('tutorApplicationList') || '[]');
    const updated = [...existing, formData];
    localStorage.setItem('tutorApplicationList', JSON.stringify(updated));

    alert('Application submitted successfully!');
    router.push('/tutor-page');
  };

  return (
    <div>
      <Header />
      <Navbar />
      <main className="tutor-main">
        <h2 className="tutor-title">Tutor Application</h2>

        <div className="tutor-flex-layout">
          {/* Left image */}
          <img
            src="/tutor1image.jpg"
            alt="Mentor assisting student"
            className="tutor-side-image"
          />

          {/* Form */}
          <form onSubmit={handleSubmit} className="tutor-form">
            <label className="tutor-label">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="tutor-input"
              required
            />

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

            <label className="tutor-label">Previous Roles</label>
            <input
              type="text"
              name="previousRoles"
              value={formData.previousRoles}
              onChange={handleChange}
              className="tutor-input"
            />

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

            <label className="tutor-label">Skills</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              className="tutor-input"
              required
            />

            <label className="tutor-label">Academic Credentials</label>
            <input
              type="text"
              name="credentials"
              value={formData.credentials}
              onChange={handleChange}
              className="tutor-input"
              required
            />

            <button type="submit" className="tutor-button">
              Submit Application
            </button>
          </form>

          {/* Right image */}
          <img
            src="/tutor2image.jpg"
            alt="Group of students"
            className="tutor-side-image"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TutorApplication;
