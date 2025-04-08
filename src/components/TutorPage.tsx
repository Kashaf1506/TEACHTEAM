import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

type SearchFields = {
  name: string;
  course: string;
  availability: string;
  skills: string;
};

const TutorsList: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [filteredApps, setFilteredApps] = useState<any[]>([]);
  const [search, setSearch] = useState<SearchFields>({ name: '', course: '', availability: '', skills: '' });
  const [sortBy, setSortBy] = useState('');
  const [rankings, setRankings] = useState<any>({});
  const [comments, setComments] = useState<any>({});
  const [selections, setSelections] = useState<any>({});

  useEffect(() => {
    const stored = localStorage.getItem('tutorApplicationList');
    if (stored) {
      const parsed = JSON.parse(stored);
      setApplications(parsed);
      setFilteredApps(parsed);
    }
  }, []);

  useEffect(() => {
    let filtered = [...applications];
    if (search.name) filtered = filtered.filter(app => app.name.toLowerCase().includes(search.name.toLowerCase()));
    if (search.course) filtered = filtered.filter(app => app.course.toLowerCase().includes(search.course.toLowerCase()));
    if (search.availability) filtered = filtered.filter(app => app.availability.toLowerCase().includes(search.availability.toLowerCase()));
    if (search.skills) filtered = filtered.filter(app => app.skills.toLowerCase().includes(search.skills.toLowerCase()));

    if (sortBy === 'course') {
      filtered.sort((a, b) => a.course.localeCompare(b.course));
    } else if (sortBy === 'availability') {
      filtered.sort((a, b) => a.availability.localeCompare(b.availability));
    }

    setFilteredApps(filtered);
  }, [search, sortBy, applications]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearch((prev: SearchFields) => ({ ...prev, [name]: value }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  const handleRankChange = (name: string, value: string) => {
    setRankings(prev => ({ ...prev, [name]: value }));
  };

  const handleCommentChange = (name: string, value: string) => {
    setComments(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectionChange = (name: string, checked: boolean) => {
    setSelections(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selected = filteredApps.filter(app => selections[app.name])
      .map(app => ({
        ...app,
        rank: rankings[app.name],
        comment: comments[app.name]
      }));

    console.log('Selected Applicants:', selected);
    alert('Selection submitted!');
  };

  return (
    <div>
      <Header />
      <Navbar />
      <main className="tutor-container">
        <h2 className="tutor-header">All Tutor Applicants</h2>

        <div className="filter-section">
          <input name="name" placeholder="Search by Name" onChange={handleInputChange} className="tutor-input" />
          <input name="course" placeholder="Search by Course" onChange={handleInputChange} className="tutor-input" />
          <input name="availability" placeholder="Search by Availability" onChange={handleInputChange} className="tutor-input" />
          <input name="skills" placeholder="Search by Skills" onChange={handleInputChange} className="tutor-input" />
          <select onChange={handleSortChange} className="tutor-select">
            <option value="">Sort by</option>
            <option value="course">Course</option>
            <option value="availability">Availability</option>
          </select>
        </div>

        <form onSubmit={handleSubmit}>
          {filteredApps.length === 0 ? (
            <p>No applications found.</p>
          ) : (
            filteredApps.map((app, idx) => (
              <div key={idx} className="applicant-item">
                <p className="applicant-name">👤 {app.name}</p>
                <p className="applicant-qualifications">📚 {app.credentials}</p>
                <p className="applicant-subjects">🛠️ {app.skills}</p>
                <p>📘 Course: {app.course}</p>
                <p>🕒 Availability: {app.availability}</p>

                <label className="tutor-label">⬆️ Rank</label>
                <input
                  type="number"
                  className="tutor-input"
                  value={rankings[app.name] || ''}
                  onChange={(e) => handleRankChange(app.name, e.target.value)}
                />

                <label className="tutor-label">📝 Comment</label>
                <input
                  type="text"
                  className="tutor-input"
                  value={comments[app.name] || ''}
                  onChange={(e) => handleCommentChange(app.name, e.target.value)}
                />

                <label className="tutor-label">
                  <input
                    type="checkbox"
                    checked={selections[app.name] || false}
                    onChange={(e) => handleSelectionChange(app.name, e.target.checked)}
                  />{' '}
                  Select Candidate
                </label>
              </div>
            ))
          )}
          <button type="submit" className="tutor-button mt-4">Submit Selections</button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default TutorsList;
