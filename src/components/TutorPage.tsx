
import React, { useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLocalStorage } from '../utils/useLocalStorage';

const LecturerDashboard: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [rankings, setRankings] = useState<any>({});
  const [comments, setComments] = useState<any>({});
  const [selections, setSelections] = useState<any>({});

  const [applications] = useLocalStorage('tutorApplicationList', []);

  const courses = [
    { code: 'COSC1234', name: 'Full Stack Development' },
    { code: 'COSC2345', name: 'Data Structures' },
    { code: 'COSC3456', name: 'Machine Learning' },
  ];

  const handleRankChange = (email: string, value: string) => {
    setRankings((prev: any) => ({ ...prev, [email]: value }));
  };

  const handleCommentChange = (email: string, value: string) => {
    setComments((prev: any) => ({ ...prev, [email]: value }));
  };

  const handleSelectionChange = (email: string, checked: boolean) => {
    setSelections((prev: any) => ({ ...prev, [email]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedApplicants = applications.filter(
      (app: any) => selections[app.email]
    ).map((app: any) => ({
      ...app,
      rank: rankings[app.email],
      comment: comments[app.email]
    }));

    console.log('Selected Candidates:', selectedApplicants);
    alert('Selection submitted successfully!');
  };

  return (
    <div>
      <Header />
      <Navbar />

      <main className="tutor-container">
        <h2 className="tutor-header">Lecturer Dashboard - Select Tutor Applicants</h2>

        <div className="mb-4">
          <label className="tutor-label">Select Course</label>
          <select
            className="tutor-select"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <option value="">-- Select Course --</option>
            {courses.map((course) => (
              <option key={course.code} value={course.code}>
                {course.code} - {course.name}
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleSubmit}>
          {applications
            .filter((app: any) => app.course === selectedCourse)
            .map((app: any) => (
              <div key={app.email} className="applicant-item">
                <p className="applicant-name">👤 {app.name}</p>
                <p className="applicant-qualifications">📚 {app.credentials}</p>
                <p className="applicant-subjects">🛠️ {app.skills}</p>

                <label className="tutor-label">⬆️ Rank</label>
                <input
                  type="number"
                  className="tutor-input"
                  value={rankings[app.email] || ''}
                  onChange={(e) => handleRankChange(app.email, e.target.value)}
                />

                <label className="tutor-label">📝 Comment</label>
                <input
                  type="text"
                  className="tutor-input"
                  value={comments[app.email] || ''}
                  onChange={(e) => handleCommentChange(app.email, e.target.value)}
                />

                <label className="tutor-label">
                  <input
                    type="checkbox"
                    checked={selections[app.email] || false}
                    onChange={(e) => handleSelectionChange(app.email, e.target.checked)}
                  />{' '}
                  Select Candidate
                </label>
              </div>
            ))}

          <button type="submit" className="tutor-button mt-4">
            Submit Selections
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default LecturerDashboard;
