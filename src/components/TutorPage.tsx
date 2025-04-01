import React, { useState } from 'react';
import TutorApplicationForm from '../components/TutorApplicationForm'; // Import the form

const TutorPage: React.FC = () => {
  const [tutorData, setTutorData] = useState({
    name: '',
    course: '',
    skills: '',
    availability: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTutorData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save tutor data in localStorage
    localStorage.setItem('tutorData', JSON.stringify(tutorData));
  };

  return (
    <div className="tutor-page-container">
      <h2 className="tutor-page-heading">Apply as a Tutor</h2>
      <form onSubmit={handleSubmit} className="tutor-page-form">
        <div>
          <label className="tutor-page-label">Name</label>
          <input
            type="text"
            name="name"
            value={tutorData.name}
            onChange={handleChange}
            className="tutor-page-input"
            required
          />
        </div>
        <div>
          <label className="tutor-page-label">Course</label>
          <input
            type="text"
            name="course"
            value={tutorData.course}
            onChange={handleChange}
            className="tutor-page-input"
            required
          />
        </div>
        <div>
          <label className="tutor-page-label">Skills</label>
          <input
            type="text"
            name="skills"
            value={tutorData.skills}
            onChange={handleChange}
            className="tutor-page-input"
            required
          />
        </div>
        <div>
          <label className="tutor-page-label">Availability</label>
          <input
            type="text"
            name="availability"
            value={tutorData.availability}
            onChange={handleChange}
            className="tutor-page-input"
            required
          />
        </div>
        <button type="submit" className="tutor-page-button">
          Apply
        </button>
      </form>
      <TutorApplicationForm /> {/* Include the TutorApplicationForm component here */}
    </div>
  );
};

export default TutorPage;
