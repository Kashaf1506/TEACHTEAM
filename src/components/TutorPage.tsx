import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/globals.css';

type SearchFields = {
  name: string;
  course: string;
  availability: string;
  skills: string;
};

const TutorsList: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [filteredApps, setFilteredApps] = useState<any[]>([]);
  const [search, setSearch] = useState<SearchFields>({
    name: '',
    course: '',
    availability: '',
    skills: '',
  });

  const [sortBy, setSortBy] = useState('');
  const [rankings, setRankings] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [selections, setSelections] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const defaultData = [
      {
        name: 'Abdul Hammad',
        role: 'Tutor',
        course: 'COSC1234',
        previousRoles: 'Lab Assistant',
        availability: 'Full-time',
        skills: 'Python, Teaching, Communication',
        credentials: 'BSc in Computer Science',
      },
      {
        name: 'Rafay Hashmi',
        role: 'Lab Assistant',
        course: 'COSC2345',
        previousRoles: 'None',
        availability: 'Part-time',
        skills: 'Java, Teamwork',
        credentials: 'MSc in Software Engineering',
      },
    ];

    const storedData = localStorage.tutorApplicationList;
    let extraData: any[] = [];
    try {
      if (storedData && storedData.startsWith('[')) {
        extraData = Function('"use strict";return (' + storedData + ')')();
      }
    } catch {
      extraData = [];
    }

    const all = [...defaultData, ...extraData];
    setApplications(all);
    setFilteredApps(all);

    const storedSubmitted = localStorage.getItem('submissionStatus');
    if (storedSubmitted === 'true') {
      setSubmitted(true);
    }
  }, []);

  useEffect(() => {
    let filtered = [...applications];

    if (search.name)
      filtered = filtered.filter((a) =>
        a.name.toLowerCase().includes(search.name.toLowerCase())
      );
    if (search.course)
      filtered = filtered.filter((a) =>
        a.course.toLowerCase().includes(search.course.toLowerCase())
      );
    if (search.availability)
      filtered = filtered.filter((a) =>
        a.availability.toLowerCase().includes(search.availability.toLowerCase())
      );
    if (search.skills)
      filtered = filtered.filter((a) =>
        a.skills.toLowerCase().includes(search.skills.toLowerCase())
      );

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
    setRankings((prev: Record<string, string>) => ({ ...prev, [name]: value }));
  };

  const handleCommentChange = (name: string, value: string) => {
    setComments((prev: Record<string, string>) => ({ ...prev, [name]: value }));
  };

  const handleSelectionChange = (name: string, checked: boolean) => {
    setSelections((prev: Record<string, boolean>) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selected = filteredApps
      .filter((app) => selections[app.name])
      .map((app) => ({
        ...app,
        rank: rankings[app.name],
        comment: comments[app.name],
      }));

    console.log('Selected Applicants:', selected);
    alert('Selection submitted.');

    setSubmitted(true);
    localStorage.setItem('submissionStatus', 'true');
  };

  const selectedCandidates = applications.filter((app) => selections[app.name]);
  const unselectedCandidates = applications.filter((app) => !selections[app.name]);

  const selectedNames = Object.entries(selections)
    .filter(([_, isSelected]) => isSelected)
    .map(([name]) => name);

  const selectionCounts: Record<string, number> = {};
  selectedNames.forEach((name) => {
    selectionCounts[name] = (selectionCounts[name] || 0) + 1;
  });

  const mostSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] > a[1] ? b : a))[0]
    : null;

  const leastSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] < a[1] ? b : a))[0]
    : null;

  const unselected = applications
    .filter((app) => !selections[app.name])
    .map((app) => app.name);

  return (
    <div>
      <Header />
      <Navbar />

      <div className="tutor-page-layout">
        <main className="tutor-main">
          <h2 className="tutor-header">Tutor Applicants</h2>

          <div className="filter-section professional-filter">
            <h4 className="filter-heading">Search and Sort Applicants</h4>
            <div className="filter-grid">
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
          </div>

          <form onSubmit={handleSubmit}>
            {filteredApps.length === 0 ? (
              <p>No applications found.</p>
            ) : (
              filteredApps.map((app, idx) => (
                <div key={idx} className="applicant-item">
                  <h4 className="applicant-name">{app.name}</h4>
                  <div className="applicant-details">
                    <p><strong>Course:</strong> {app.course}</p>
                    <p><strong>Availability:</strong> {app.availability}</p>
                    <p><strong>Skills:</strong> {app.skills}</p>
                    <p><strong>Academic Credentials:</strong> {app.credentials}</p>
                  </div>

                  <div className="form-group">
                    <label className="tutor-label">Rank</label>
                    <input type="number" className="tutor-input" value={rankings[app.name] || ''} onChange={(e) => handleRankChange(app.name, e.target.value)} />
                  </div>

                  <div className="form-group">
                    <label className="tutor-label">Comment</label>
                    <input type="text" className="tutor-input" value={comments[app.name] || ''} onChange={(e) => handleCommentChange(app.name, e.target.value)} />
                  </div>

                  <div className="form-group">
                    <label className="tutor-label">
                      <input type="checkbox" checked={selections[app.name] || false} onChange={(e) => handleSelectionChange(app.name, e.target.checked)} /> Select Candidate
                    </label>
                  </div>
                </div>
              ))
            )}
            <button type="submit" className="tutor-button mt-4">Submit Selections</button>
          </form>
        </main>

        <aside className="tutor-sidebar-right">
          <h3>Selected Candidates</h3>
          {selectedCandidates.length === 0 ? (
            <p>No candidates selected.</p>
          ) : (
            <div className="selected-cards">
              {selectedCandidates.map((app, idx) => (
                <div key={idx} className="selected-card">
                  <h4 className="candidate-name">{app.name}</h4>
                  <p><strong>Course:</strong> {app.course}</p>
                  <p><strong>Availability:</strong> {app.availability}</p>
                  <p><strong>Skills:</strong> {app.skills}</p>
                  <p><strong>Academic Credentials:</strong> {app.credentials}</p>
                </div>
              ))}
            </div>
          )}

          {submitted && (
            <div className="summary-section mt-4">
              <h4 className="summary-title">📊 Selection Summary</h4>
              <p><strong>Most Selected:</strong> {mostSelected || 'N/A'}</p>
              <p><strong>Least Selected:</strong> {leastSelected || 'N/A'}</p>
              <div>
                <strong>Unselected Candidates:</strong>
                <ul>
                  {unselected.length === 0 ? (
                    <li>None 🎉</li>
                  ) : (
                    unselected.map((name, i) => <li key={i}>{name}</li>)
                  )}
                </ul>
              </div>
            </div>
          )}
        </aside>
      </div>

      <Footer />
    </div>
  );
};

export default TutorsList;
