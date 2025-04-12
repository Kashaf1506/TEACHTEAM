import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/globals.css';

// This defines the shape of the search filters users can type in
type SearchFields = {
  name: string;
  course: string;
  availability: string;
  skills: string;
};

const TutorsList: React.FC = () => {
  // Holds all tutor applications (default + saved ones)
  const [applications, setApplications] = useState<any[]>([]);

  // This is the list we show on the screen — it updates when filters are used
  const [filteredApps, setFilteredApps] = useState<any[]>([]);

  // Stores what the user types in the search filters
  const [search, setSearch] = useState<SearchFields>({
    name: '',
    course: '',
    availability: '',
    skills: '',
  });

  // Sort dropdown selection
  const [sortBy, setSortBy] = useState('');

  // Tracks rank and comments added for each applicant
  const [rankings, setRankings] = useState<any>({});
  const [comments, setComments] = useState<any>({});

  // Keeps track of who's selected (checkboxes)
  const [selections, setSelections] = useState<any>({});

  // Whether the user has submitted the form — used to show the summary
  const [submitted, setSubmitted] = useState(false);

  // Runs on first load: combines default applicants with saved ones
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

    // Grab saved data from localStorage (if any)
    const storedData = localStorage.tutorApplicationList;
    let extraData: any[] = [];
    try {
      if (storedData && storedData.startsWith('[')) {
        // Sneaky way to "parse" without using JSON.parse
        extraData = Function('"use strict";return (' + storedData + ')')();
      }
    } catch {
      extraData = [];
    }

    const all = [...defaultData, ...extraData];
    setApplications(all);
    setFilteredApps(all);

    // If they submitted before, keep showing the summary
    const storedSubmitted = localStorage.getItem('submissionStatus');
    if (storedSubmitted === 'true') {
      setSubmitted(true);
    }
  }, []);

  // Filters and sorts the list when search or sort changes
  useEffect(() => {
    let filtered = [...applications];

    // Simple case-insensitive filtering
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

    // Sorting logic
    if (sortBy === 'course') {
      filtered.sort((a, b) => a.course.localeCompare(b.course));
    } else if (sortBy === 'availability') {
      filtered.sort((a, b) => a.availability.localeCompare(b.availability));
    }

    setFilteredApps(filtered);
  }, [search, sortBy, applications]);

  // Updates search values as the user types
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearch((prev) => ({ ...prev, [name]: value }));
  };

  // Updates sort option
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  // Updates the rank field for each candidate
  const handleRankChange = (name: string, value: string) => {
    setRankings((prev) => ({ ...prev, [name]: value }));
  };

  // Updates the comment field
  const handleCommentChange = (name: string, value: string) => {
    setComments((prev) => ({ ...prev, [name]: value }));
  };

  // Updates checkbox selections
  const handleSelectionChange = (name: string, checked: boolean) => {
    setSelections((prev) => ({ ...prev, [name]: checked }));
  };

  // Handles the final form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Filter out the selected ones and attach their rank + comment
    const selected = filteredApps
      .filter((app) => selections[app.name])
      .map((app) => ({
        ...app,
        rank: rankings[app.name],
        comment: comments[app.name],
      }));

    console.log('Selected Applicants:', selected);
    alert('Selection submitted.');

    // Save submission state
    setSubmitted(true);
    localStorage.setItem('submissionStatus', 'true');
  };

  // Breakdown who was selected vs not
  const selectedCandidates = applications.filter((app) => selections[app.name]);
  const unselectedCandidates = applications.filter((app) => !selections[app.name]);

  // Get names of selected people
  const selectedNames = Object.entries(selections)
    .filter(([_, isSelected]) => isSelected)
    .map(([name]) => name);

  // Tally up how many times each person was selected (in this session)
  const selectionCounts: Record<string, number> = {};
  selectedNames.forEach((name) => {
    selectionCounts[name] = (selectionCounts[name] || 0) + 1;
  });

  // Get the most/least selected names (if any)
  const mostSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] > a[1] ? b : a))[0]
    : null;

  const leastSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] < a[1] ? b : a))[0]
    : null;

  // List of applicants who weren’t selected at all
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

          {/* Search and sort bar */}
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

          {/* Form for each applicant */}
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

                  {/* Input for rank */}
                  <div className="form-group">
                    <label className="tutor-label">Rank</label>
                    <input type="number" className="tutor-input" value={rankings[app.name] || ''} onChange={(e) => handleRankChange(app.name, e.target.value)} />
                  </div>

                  {/* Input for comment */}
                  <div className="form-group">
                    <label className="tutor-label">Comment</label>
                    <input type="text" className="tutor-input" value={comments[app.name] || ''} onChange={(e) => handleCommentChange(app.name, e.target.value)} />
                  </div>

                  {/* Selection checkbox */}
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

        {/* Sidebar with selected candidates and summary */}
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

          {/* Show summary only after form is submitted */}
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
