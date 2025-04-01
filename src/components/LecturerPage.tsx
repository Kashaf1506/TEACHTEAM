import React, { useState } from 'react';
import '../styles/lecturerPage.css'; // Import the CSS file for this component

const LecturerPage: React.FC = () => {
  const [selectedTutors, setSelectedTutors] = useState<string[]>([]);

  const handleSelect = (tutor: string) => {
    setSelectedTutors([...selectedTutors, tutor]);
  };

  return (
    <div className="lecturer-page">
      <h2 className="lecturer-title">Lecturer Panel</h2>
      <button className="select-tutor-btn" onClick={() => handleSelect('Tutor1')}>
        Select Tutor 1
      </button>
      <div className="selected-tutors-list">
        <h3>Selected Tutors:</h3>
        {selectedTutors.map((tutor, index) => (
          <p key={index}>{tutor}</p>
        ))}
      </div>
    </div>
  );
};

export default LecturerPage;


