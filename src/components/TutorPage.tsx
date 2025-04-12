// React stuff – importing hooks and custom components
import React, { useEffect, useState } from 'react';

// Basic layout components (header/navbar/footer) to make it look clean
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/globals.css';

// Recharts pie chart stuff – for showing selected vs unselected in a cool way
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// This type defines the search filters the user can type in which basically lets us filter by name, course, etc.
type SearchFields = {
  name: string;
  course: string;
  availability: string;
  skills: string;
};

// Darker tan/beige tones for a more grounded, natural pie chart look
const COLORS = ['#D2B48C', '#C3A384', '#A67B5B', '#8B7355', '#A0522D', '#CD853F', '#BC8F8F', '#966F33'];

const TutorsList: React.FC = () => {
  // This holds all the applications – including default + saved ones
  const [applications, setApplications] = useState<any[]>([]);

  // This is the list we actually display, which gets filtered
  const [filteredApps, setFilteredApps] = useState<any[]>([]);

  // This holds whatever the user types in the search boxes
  const [search, setSearch] = useState<SearchFields>({ name: '', course: '', availability: '', skills: '' });

  // This is used to track how we want to sort stuff (like by course or availability)
  const [sortBy, setSortBy] = useState('');

  // These store ranks and comments for each applicant (based on their name)
  const [rankings, setRankings] = useState<any>({});
  const [comments, setComments] = useState<any>({});

  // Tracks if someone is selected or not (true/false by name)
  const [selections, setSelections] = useState<any>({});

  // On first load, combine default applicants with saved data from localStorage
  useEffect(() => {
    const defaultData = [
      {
        name: 'Abdul Hammad',
        role: 'Tutor',
        course: 'COSC1234',
        previousRoles: 'Lab Assistant',
        availability: 'Full-time',
        skills: 'Python, Teaching, Communication',
        credentials: 'BSc in Computer Science'
      },
      {
        name: 'Rafay Hashmi',
        role: 'Lab Assistant',
        course: 'COSC2345',
        previousRoles: 'None',
        availability: 'Part-time',
        skills: 'Java, Teamwork',
        credentials: 'MSc in Software Engineering'
      }
    ];

    const stored = localStorage.getItem('tutorApplicationList');
    let parsed = [];
    if (stored) {
      parsed = JSON.parse(stored); // convert the string back to array
    }

    // Combine default people + what was saved locally
    const combined = [...defaultData, ...parsed];
    setApplications(combined);
    setFilteredApps(combined);
  }, []);

  // Filters and sorts applications when the user types something or selects sort
  useEffect(() => {
    let filtered = [...applications];

    // Apply filters based on what the user typed
    if (search.name) filtered = filtered.filter(app => app.name.toLowerCase().includes(search.name.toLowerCase()));
    if (search.course) filtered = filtered.filter(app => app.course.toLowerCase().includes(search.course.toLowerCase()));
    if (search.availability) filtered = filtered.filter(app => app.availability.toLowerCase().includes(search.availability.toLowerCase()));
    if (search.skills) filtered = filtered.filter(app => app.skills.toLowerCase().includes(search.skills.toLowerCase()));

    // Sort if a sort option is selected
    if (sortBy === 'course') filtered.sort((a, b) => a.course.localeCompare(b.course));
    else if (sortBy === 'availability') filtered.sort((a, b) => a.availability.localeCompare(b.availability));

    setFilteredApps(filtered);
  }, [search, sortBy, applications]);

  // Updates whatever the user types into the search bar
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearch((prev: SearchFields) => ({ ...prev, [name]: value }));
  };

  // Updates sorting when the user chooses from the dropdown
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  // User inputs a rank for a person, and we save it
  const handleRankChange = (name: string, value: string) => {
    setRankings(prev => ({ ...prev, [name]: value }));
  };

  // Same as above but for comments
  const handleCommentChange = (name: string, value: string) => {
    setComments(prev => ({ ...prev, [name]: value }));
  };

  // User clicks the checkbox – we save if they selected someone
  const handleSelectionChange = (name: string, checked: boolean) => {
    setSelections(prev => ({ ...prev, [name]: checked }));
  };

  // When the user hits submit, we log selected people along with rank + comment
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selected = filteredApps.filter(app => selections[app.name])
      .map(app => ({
        ...app,
        rank: rankings[app.name],
        comment: comments[app.name]
      }));

    console.log('Selected Applicants:', selected);
    alert('Selection submitted.');
  };

  // Split everyone into 2 groups: selected and not selected
  const selectedCandidates = applications.filter(app => selections[app.name]);
  const unselectedCandidates = applications.filter(app => !selections[app.name]);

  // Pie chart data – each person gets one slice, either selected or not
  const pieData = [
    ...selectedCandidates.map((app) => ({ name: `${app.name} (Selected)`, value: 1 })),
    ...unselectedCandidates.map((app) => ({ name: `${app.name} (Unselected)`, value: 1 }))
  ];

  return (
    <div>
      <Header />
      <Navbar />
      <div className="tutor-page-layout">
        {/* The main part of the page with the search, form, and list */}
        <main className="tutor-main">
          <h2 className="tutor-header">Tutor Applicants</h2>

          {/* Section where users can search and sort */}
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

          {/* The list of applicants that match search/sort + input fields */}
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

        {/* Sidebar that shows selected applicants and the pie chart */}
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

          {/* Pie chart that visually shows who's picked and who isn't */}
          <div className="visual-section mt-4" style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={130}
                  dataKey="value"
                  nameKey="name"
                  label={({ name }) => name.length > 20 ? name.slice(0, 20) + '...' : name}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={80} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </aside>
      </div>
      <Footer />
    </div>
  );
};

export default TutorsList;
