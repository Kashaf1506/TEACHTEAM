
import { useState } from 'react';
import { useLocalStorage } from '../utils/useLocalStorage';


// Define the type for a tutor
interface Tutor {
  name: string;
  course: string;
  skills: string;
  availability: string;
}

const TutorApplicationForm: React.FC = () => {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [skills, setSkills] = useState('');
  const [availability, setAvailability] = useState('');
  const [message, setMessage] = useState('');
  const [tutors, setTutors] = useLocalStorage<Tutor[]>('tutors', []); // Set the correct type for tutors

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTutor: Tutor = { name, course, skills, availability }; // Ensure newTutor is typed correctly
    setTutors([...tutors, newTutor]);
    setMessage('Application submitted successfully!');
  };

  return (
    <div className="tutor-form-container">
      <h2 className="tutor-form-heading">Tutor Application</h2>
      <form onSubmit={handleSubmit} className="tutor-form">
        <div>
          <label className="tutor-form-label">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="tutor-form-input"
            required
          />
        </div>
        <div>
          <label className="tutor-form-label">Course</label>
          <input
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="tutor-form-input"
            required
          />
        </div>
        <div>
          <label className="tutor-form-label">Skills</label>
          <input
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="tutor-form-input"
            required
          />
        </div>
        <div>
          <label className="tutor-form-label">Availability</label>
          <input
            type="text"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="tutor-form-input"
            required
          />
        </div>
        <button type="submit" className="tutor-form-button">
          Submit Application
        </button>
      </form>
      {message && <p className="tutor-form-message">{message}</p>}
    </div>
  );
};

export default TutorApplicationForm;


