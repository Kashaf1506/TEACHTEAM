import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Chart } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import '../styles/globals.css';

// Register necessary components for chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type SearchFields = {
  name: string;
  course: string;
  availability: string;
  skills: string;
};

const TutorsList: React.FC = () => {
  // State hooks for storing data
  const [applications, setApplications] = useState<any[]>([]); // Stores all tutor applications
  const [filteredApps, setFilteredApps] = useState<any[]>([]); // Stores filtered applications based on search criteria
  const [search, setSearch] = useState<SearchFields>({ // Stores the search filter values
    name: '',
    course: '',
    availability: '',
    skills: '',
  });

  const [sortBy, setSortBy] = useState(''); // Stores the sorting criterion
  const [rankings, setRankings] = useState<Record<string, string>>({}); // Stores the rankings for each tutor
  const [comments, setComments] = useState<Record<string, string>>({}); // Stores the comments for each tutor
  const [selections, setSelections] = useState<Record<string, boolean>>({}); // Tracks whether a tutor is selected
  const [submitted, setSubmitted] = useState(false); // Tracks if the selection has been submitted

  // Effect hook to load the tutor data when the component mounts
  useEffect(() => {
    const defaultData = [ // Default data to populate the list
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

    const storedData = localStorage.tutorApplicationList; // Retrieve stored tutor applications from local storage
    let extraData: any[] = []; // Variable to hold additional data

    // Try parsing stored data if it exists
    try {
      if (storedData && storedData.startsWith('[')) {
        extraData = Function('"use strict";return (' + storedData + ')')();
      }
    } catch {
      extraData = []; // If parsing fails, use an empty array
    }

    const all = [...defaultData, ...extraData]; // Combine default and stored data
    setApplications(all); // Set the applications state
    setFilteredApps(all); // Set the filtered applications state

    // Check if submission status is stored in localStorage
    const storedSubmitted = localStorage.getItem('submissionStatus');
    if (storedSubmitted === 'true') {
      setSubmitted(true); // Set the submitted state to true if status is found
    }
  }, []);

  // Effect hook to filter and sort applications whenever search or sort criteria change
  useEffect(() => {
    let filtered = [...applications]; // Start with all applications

    // Apply search filters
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

    // Apply sorting based on selected criterion
    if (sortBy === 'course') {
      filtered.sort((a, b) => a.course.localeCompare(b.course));
    } else if (sortBy === 'availability') {
      filtered.sort((a, b) => a.availability.localeCompare(b.availability));
    }

    setFilteredApps(filtered); // Set the filtered applications state
  }, [search, sortBy, applications]);

  // Handle input changes for search filters
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearch((prev: SearchFields) => ({ ...prev, [name]: value }));
  };

  // Handle changes to the sort selection
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  // Handle ranking changes for each tutor
  const handleRankChange = (name: string, value: string) => {
    setRankings((prev) => ({ ...prev, [name]: value }));
  };

  // Handle comment changes for each tutor
  const handleCommentChange = (name: string, value: string) => {
    setComments((prev) => ({ ...prev, [name]: value }));
  };

  // Handle selection changes for each tutor (whether the tutor is selected)
  const handleSelectionChange = (name: string, checked: boolean) => {
    setSelections((prev) => ({ ...prev, [name]: checked }));
  };

  // Handle the form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Collect selected applicants and their details
    const selected = filteredApps
      .filter((app) => selections[app.name])
      .map((app) => ({
        ...app,
        rank: rankings[app.name],
        comment: comments[app.name],
      }));

    console.log('Selected Applicants:', selected); // Log selected applicants
    alert('Selection submitted.'); // Show confirmation message

    setSubmitted(true); // Set submitted state to true
    localStorage.setItem('submissionStatus', 'true'); // Store the submission status in local storage
  };

  // Get the list of selected and unselected candidates
  const selectedCandidates = applications.filter((app) => selections[app.name]);
  const unselectedCandidates = applications.filter((app) => !selections[app.name]);

  // Get the names of selected candidates
  const selectedNames = Object.entries(selections)
    .filter(([_, isSelected]) => isSelected)
    .map(([name]) => name);

  // Calculate the counts of how many times each candidate was selected
  const selectionCounts: Record<string, number> = {};
  selectedNames.forEach((name) => {
    selectionCounts[name] = (selectionCounts[name] || 0) + 1;
  });

  // Get the most and least selected candidates
  const mostSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] > a[1] ? b : a))[0]
    : null;

  const leastSelected = selectedNames.length
    ? Object.entries(selectionCounts).reduce((a, b) => (b[1] < a[1] ? b : a))[0]
    : null;

  // Get the list of unselected candidates
  const unselected = applications
    .filter((app) => !selections[app.name])
    .map((app) => app.name);

  // Data for chart to show most and least selected candidates
  const chartData = {
    labels: [mostSelected || 'No Selections', leastSelected || 'No Selections'],
    datasets: [
      {
        label: 'Selection Count',
        data: [
          mostSelected ? selectionCounts[mostSelected] : 0,
          leastSelected ? selectionCounts[leastSelected] : 0,
        ],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',  // Most selected in red
          'rgba(54, 162, 235, 0.6)',  // Least selected in blue
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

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
          <h3>Selection Summary</h3>
          <div className="summary-section">
            {submitted && (
              <div>
                <p><strong>Most Selected Candidate:</strong> {mostSelected || 'None'}</p>
                <p><strong>Least Selected Candidate:</strong> {leastSelected || 'None'}</p>
                <p><strong>Unselected Candidates:</strong> {unselected.join(', ') || 'None'}</p>
              </div>
            )}

            {submitted && (
              <div>
                <Chart
                  type="bar"
                  data={chartData}
                  options={{
                    responsive: true,
                    scales: {
                      y: { beginAtZero: true },
                    },
                    plugins: {
                      title: { display: true, text: 'Selection Summary' },
                    },
                  }}
                />
              </div>
            )}

            {/* Display selected candidates */}
            {submitted && selectedCandidates.length > 0 && (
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
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
};

export default TutorsList;

