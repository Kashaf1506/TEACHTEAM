// importing React stuff and Next.js router for page navigation
import React, { useState } from 'react';
import { useRouter } from 'next/router';

// bringing in our layout components (these are custom-made)
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// defining the shape of our form — just a TypeScript type for clean state
type TutorFormData = {
  name: string;
  role: string;
  course: string;
  previousRoles: string;
  availability: string;
  skills: string;
  credentials: string;
};

// main component for the tutor application page
const TutorApplication: React.FC = () => {
  const router = useRouter(); // for redirecting after form submission

  // setting up initial form state — all empty to start with
  const [formData, setFormData] = useState<TutorFormData>({
    name: '',
    role: '',
    course: '',
    previousRoles: '',
    availability: '',
    skills: '',
    credentials: '',
  });

  // hardcoded list of courses to choose from
  const courses = [
    { code: 'COSC1234', name: 'Full Stack Development' },
    { code: 'COSC2345', name: 'Data Structures' },
    { code: 'COSC3456', name: 'Machine Learning' },
  ];

  // whenever any input changes, update the form state
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // some quick validation checks before allowing submission
  const validateForm = () => {
    const courseCodePattern = /^COSC\d{4}$/; // making sure the course code is legit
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

  // what happens when the form gets submitted
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // stops page from reloading
    if (!validateForm()) return; // don't move on unless form is valid

    // grab whatever’s already stored in localStorage (previous apps)
    const existing = JSON.parse(localStorage.getItem('tutorApplicationList') || '[]');
    const updated = [...existing, formData]; // add new form data to that list
    localStorage.setItem('tutorApplicationList', JSON.stringify(updated)); // save back to localStorage

    alert('Application submitted successfully!');
    router.push('/tutor-page'); // redirect to the tutor list page or success page
  };

  // what we actually render on screen
  return (
    <div>
      <Header />
      <Navbar />
      <main className="tutor-main">
        <h2 className="tutor-title">Tutor Application</h2>

        <div className="tutor-flex-layout">
          {/* left-side image next to the form */}
          <img
            src="/tutor1image.jpg"
            alt="Mentor assisting student"
            className="tutor-side-image"
          />

          {/* the actual form, with labels + inputs for each piece of info */}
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

          {/* right-side image next to the form */}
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
