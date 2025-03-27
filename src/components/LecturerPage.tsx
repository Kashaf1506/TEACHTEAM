import React, { useState } from 'react';

const LecturerPage: React.FC = () => {
  const [selectedTutors, setSelectedTutors] = useState<string[]>([]);  // Explicitly typing as string[]

  const handleSelect = (tutor: string) => {  // Defining tutor as string
    setSelectedTutors([...selectedTutors, tutor]);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Lecturer Panel</h2>
      {/* Display tutors based on course selection */}
      <button onClick={() => handleSelect('Tutor1')}>Select Tutor 1</button>
      <div>
        <h3>Selected Tutors:</h3>
        {selectedTutors.map((tutor, index) => (
          <p key={index}>{tutor}</p>
        ))}
      </div>
    </div>
  );
};

export default LecturerPage;

