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
    <div className="p-4">
      <h2 className="text-xl mb-4">Apply as a Tutor</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={tutorData.name}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>
        <div>
          <label>Course</label>
          <input
            type="text"
            name="course"
            value={tutorData.course}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>
        <div>
          <label>Skills</label>
          <input
            type="text"
            name="skills"
            value={tutorData.skills}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>
        <div>
          <label>Availability</label>
          <input
            type="text"
            name="availability"
            value={tutorData.availability}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2">Apply</button>
      </form>
      <TutorApplicationForm /> {/* Include the TutorApplicationForm component here */}
    </div>
  );
};

export default TutorPage;
