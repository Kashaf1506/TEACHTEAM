// importing the usual stuff — React and components for the page layout
import React, { useState } from 'react';
import { useRouter } from 'next/router'; // ✅ Next.js router
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// making a type to shape how the form data is stored — just to keep things clean and typed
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
  const router = useRouter(); // ✅ useRouter hook

  // setting up state to hold all the form data — all fields start empty
  const [formData, setFormData] = useState<TutorFormData>({
    name: '',
    role: '',
    course: '',
    previousRoles: '',
    availability: '',
    skills: '',
    credentials: '',
  });

  // dummy course list — realistically this would probs come from a database or API
  const courses = [
    { code: 'COSC1234', name: 'Full Stack Development' },
    { code: 'COSC2345', name: 'Data Structures' },
    { code: 'COSC3456', name: 'Machine Learning' },
  ];

  // whenever someone types or selects something, this updates the state
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // basic form checks to make sure the inputs are valid before we save anything
  const validateForm = () => {
    const courseCodePattern = /^COSC\d{4}$/; // course code must look like COSC1234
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

  // when the user hits submit — we check the form and then save to localStorage
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const existing = JSON.parse(localStorage.getItem('tutorApplicationList') || '[]');
    const updated = [...existing, formData];
    localStorage.setItem('tutorApplicationList', JSON.stringify(updated));

    alert('Application submitted successfully!');
    router.push('/tutor-page'); // ✅ use Next.js navigation
  };

  return (
    <div>
      {/* layout stuff at the top */}
      <Header />
      <Navbar />
      <main className="tutor-container">
        <h2 className="tutor-header">Tutor Application</h2>

        {/* the actual form — on submit we call handleSubmit */}
        <form onSubmit={handleSubmit}>
          {/* each input follows the same pattern: label + input + handleChange */}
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

          {/* final button to send the form */}
          <button type="submit" className="tutor-button">
            Submit Application
          </button>
        </form>
      </main>
      {/* footer to wrap up the page */}
      <Footer />
    </div>
  );
};

export default TutorApplication;

