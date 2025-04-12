// importing React, hooks and components we made (Header, Navbar, etc)
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/globals.css'; // global styles to make things look decent

// making a type for search filters so TypeScript doesn't yell at us
type SearchFields = {
  name: string;
  course: string;
  availability: string;
  skills: string;
};

// this is the actual page component
const TutorsList: React.FC = () => {
  // this is all the raw data we're working with (default + localStorage)
  const [applications, setApplications] = useState<any[]>([]);
  // this is what actually shows after filtering/sorting
  const [filteredApps, setFilteredApps] = useState<any[]>([]);
  // this holds our search box inputs
  const [search, setSearch] = useState<SearchFields>({
    name: '',
    course: '',
    availability: '',
    skills: '',
  });

  // sorting, rankings, comments and selection status per applicant
  const [sortBy, setSortBy] = useState('');
  const [rankings, setRankings] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [selections, setSelections] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false); // if form was submitted

  // load data when component loads
  useEffect(() => {
    // these are like the hardcoded base applicants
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

    // check if there's extra data in localStorage
    const storedData = localStorage.tutorApplicationList;
    let extraData: any[] = [];

    // try to parse it safely
    try {
      if (storedData && storedData.startsWith('[')) {
        extraData = Function('"use strict";return (' + storedData + ')')();
      }
    } catch {
      extraData = [];
    }

    // merge hardcoded + stored data
    const all = [...defaultData, ...extraData];
    setApplications(all);
    setFilteredApps(all);

    // check if submission already happened earlier
    const storedSubmitted = localStorage.getItem('submissionStatus');
    if (storedSubmitted === 'true') {
      setSubmitted(true);
    }
  }, []);

  // apply filtering + sorting whenever user types or selects something
  useEffect(() => {
    let filtered = [...applications];

    // basic filtering logic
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

    // sorting logic based on what user picked
    if (sortBy === 'course') {
      filtered.sort((a, b) => a.course.localeCompare(b.course));
    } else if (sortBy === 'availability') {
      filtered.sort((a, b) => a.availability.localeCompare(b.availability));
    }

    setFilteredApps(filtered);
  }, [search, sortBy, applications]);

  // handles all search inputs (name, course, etc.)
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearch((prev: SearchFields) => ({ ...prev, [name]: value }));
  };

  // sorting dropdown change handler
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  // when you update someone's ranking
  const handleRankChange = (name: string, value: string) => {
    setRankings((prev) => ({ ...prev, [name]: value }));
  };

  // when you add/edit a comment for someone
  const handleCommentChange = (name: string, value: string) => {
    setComments((prev) => ({ ...prev, [name]: value }));
  };

  // checkbox toggle for selecting someone
  const handleSelectionChange = (name: string, checked: boolean) => {
    setSelections((prev) => ({ ...prev, [name]: checked }));
  };

  // when you hit the Submit Selections button
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // get selected people + add their rank/comment
    const selected = filteredApps
      .filter((app) => selections[app.name])
      .map((app) => ({
        ...app,
        rank: rankings[app.name],
        comment: comments[app.name],
      }));

    // just showing results in console for now
    console.log('Selected Applicants:', selected);
    alert('Selection submitted.');

    // save submission state
    setSubmitted(true);
    localStorage.setItem('submissionStatus', 'true');
  };

  // list of selected vs not selected people
  const selectedCandidates = applications.filter((app) => selections[app.name]);
  const unselectedCandidates = applications.filter((app) => !selections[app.name]);

  // gather names of selected peeps
  const selectedNames = Object.entries(selections)
    .filter(([_, isSelected]) => isSelected)
    .map(([name]) => name);

  // calculate how many times each person was selected
  const selectionCounts: Record<string, number> = {};
  selectedNames.forEach((name) => {
    selectionCounts[name] = (selectionCounts[name] || 0) + 1;
  });

  // who got picked most / least
  const mostSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] > a[1] ? b : a))[0]
    : null;

  const leastSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] < a[1] ? b : a))[0]
    : null;

  // names of people who didn’t get selected at all
  const unselected = applications
    .filter((app) => !selections[app.name])
    .map((app) => app.name);

  // JSX starts here (the actual HTML structure of the page)
  return (
    <div>
      <Header />
      <Navbar />

      <div className="tutor-page-layout">
        <main className="tutor-main">
          <h2 className="tutor-header">Tutor Applicants</h2>

          {/* Filters section for searching + sorting */}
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

          {/* The actual form to review + select candidates */}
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

                  {/* Inputs for ranking and comments */}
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

        {/* Sidebar showing selected people and stats */}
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

          {/* Summary panel if submitted */}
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
