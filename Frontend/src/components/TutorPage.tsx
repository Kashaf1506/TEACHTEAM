import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Chart } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { applicationApi, relationshipApi } from '../services/api'; // ← fixed path
import './TutorPage.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type SearchFields = {
  name: string;
  course: string;
  availability: string;
  skills: string;
};

type TutorApplication = {
  id: number;
  name: string;
  role: string;
  course: string;
  availability: string;
  skills: string;
  credentials: string;
};

const TutorPage: React.FC = () => {
  const [applications, setApplications] = useState<TutorApplication[]>([]);
  const [filteredApps, setFilteredApps] = useState<TutorApplication[]>([]);
  const [search, setSearch] = useState<SearchFields>({
    name: '',
    course: '',
    availability: '',
    skills: '',
  });
  const [sortBy, setSortBy] = useState<string>('');
  const [rankings, setRankings] = useState<Record<number, string>>({});
  const [comments, setComments] = useState<Record<number, string>>({});
  const [selections, setSelections] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  // 1) Load only this lecturer's courses, then 2) fetch each course's applications
  useEffect(() => {
    const lec = JSON.parse(localStorage.getItem('currentLecturer') || '{}');
    const lecturerId = lec.id as number;

    relationshipApi
      .getLecturerCourses(lecturerId)
      .then((courses: { id: number; code: string }[]) =>
        Promise.all(
          courses.map((c) =>
            applicationApi.getApplicationsByCourse(c.id).then((apps: any[]) =>
              apps.map((a) => ({
                id: a.id,
                name: `${a.applicant.firstName} ${a.applicant.lastName}`,
                role: a.role === 'TUTOR' ? 'Tutor' : 'Lab Assistant',
                course: a.course.code,
                availability: a.availability,
                skills: a.skills.map((s: any) => s.skill.name).join(', '),
                credentials: a.academicCreds,
              }))
            )
          )
        )
      )
      .then((nested: TutorApplication[][]) => {
        const flat = nested.flat();
        setApplications(flat);
        setFilteredApps(flat);
      })
      .catch(() => alert('Failed to load your applications'));
  }, []);

  // Filtering & sorting
  useEffect(() => {
    let result = [...applications];

    if (search.name) {
      result = result.filter((a) =>
        a.name.toLowerCase().includes(search.name.toLowerCase())
      );
    }
    if (search.course) {
      result = result.filter((a) =>
        a.course.toLowerCase().includes(search.course.toLowerCase())
      );
    }
    if (search.availability) {
      result = result.filter((a) =>
        a.availability.toLowerCase().includes(search.availability.toLowerCase())
      );
    }
    if (search.skills) {
      result = result.filter((a) =>
        a.skills.toLowerCase().includes(search.skills.toLowerCase())
      );
    }

    if (sortBy === 'course') {
      result.sort((a, b) => a.course.localeCompare(b.course));
    } else if (sortBy === 'availability') {
      result.sort((a, b) => a.availability.localeCompare(b.availability));
    }

    setFilteredApps(result);
  }, [search, sortBy, applications]);

  // Handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearch((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) =>
    setSortBy(e.target.value);
  const handleRankChange = (id: number, val: string) =>
    setRankings((p) => ({ ...p, [id]: val }));
  const handleCommentChange = (id: number, val: string) =>
    setComments((p) => ({ ...p, [id]: val }));
  const handleSelectionChange = (id: number, checked: boolean) =>
    setSelections((p) => ({ ...p, [id]: checked }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selected = filteredApps
      .filter((app) => selections[app.id])
      .map((app) => ({
        ...app,
        rank: rankings[app.id],
        comment: comments[app.id],
      }));
    console.log('Selected:', selected);
    alert('Selections submitted');
    setSubmitted(true);
  };

  // Prepare summary & chart
  const selectedIds = Object.entries(selections)
    .filter(([, sel]) => sel)
    .map(([id]) => Number(id));
  const counts: Record<number, number> = {};
  selectedIds.forEach((id) => (counts[id] = (counts[id] || 0) + 1));
  const most = selectedIds.length
    ? Number(
        Object.entries(counts).reduce((a, b) => (b[1] > a[1] ? b : a))[0]
      )
    : null;
  const least = selectedIds.length
    ? Number(
        Object.entries(counts).reduce((a, b) => (b[1] < a[1] ? b : a))[0]
      )
    : null;
  const unselected = applications
    .filter((a) => !selections[a.id])
    .map((a) => a.name);

  const chartData = {
    labels: [
      most !== null ? applications.find((a) => a.id === most)!.name : 'None',
      least !== null ? applications.find((a) => a.id === least)!.name : 'None',
    ],
    datasets: [
      {
        label: 'Selection Count',
        data: [
          most !== null ? counts[most] : 0,
          least !== null ? counts[least] : 0,
        ],
        backgroundColor: [], // your CSS handles colors
        borderColor: [],     // your CSS handles borders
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
            <h4 className="filter-heading">Search & Sort</h4>
            <div className="filter-grid">
              <input
                name="name"
                placeholder="Name"
                onChange={handleInputChange}
                className="tutor-input"
              />
              <input
                name="course"
                placeholder="Course"
                onChange={handleInputChange}
                className="tutor-input"
              />
              <input
                name="availability"
                placeholder="Availability"
                onChange={handleInputChange}
                className="tutor-input"
              />
              <input
                name="skills"
                placeholder="Skills"
                onChange={handleInputChange}
                className="tutor-input"
              />
              <select
                onChange={handleSortChange}
                className="tutor-select"
              >
                <option value="">Sort by…</option>
                <option value="course">Course</option>
                <option value="availability">Availability</option>
              </select>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {filteredApps.length === 0 && <p>No applications found.</p>}
            {filteredApps.map((app) => (
              <div key={app.id} className="applicant-item">
                <h4 className="applicant-name">{app.name}</h4>
                <p>
                  <strong>Course:</strong> {app.course}
                </p>
                <p>
                  <strong>Availability:</strong> {app.availability}
                </p>
                <p>
                  <strong>Skills:</strong> {app.skills}
                </p>
                <p>
                  <strong>Credentials:</strong> {app.credentials}
                </p>

                <label className="tutor-label">
                  Rank:
                  <input
                    type="number"
                    className="tutor-input"
                    value={rankings[app.id] || ''}
                    onChange={(e) =>
                      handleRankChange(app.id, e.target.value)
                    }
                  />
                </label>

                <label className="tutor-label">
                  Comment:
                  <input
                    type="text"
                    className="tutor-input"
                    value={comments[app.id] || ''}
                    onChange={(e) =>
                      handleCommentChange(app.id, e.target.value)
                    }
                  />
                </label>

                <label className="tutor-label">
                  <input
                    type="checkbox"
                    checked={selections[app.id] || false}
                    onChange={(e) =>
                      handleSelectionChange(app.id, e.target.checked)
                    }
                  />{' '}
                  Select
                </label>
              </div>
            ))}

            <button type="submit" className="tutor-button mt-4">
              Submit Selections
            </button>
          </form>
        </main>

        <aside className="tutor-sidebar-right">
          <h3>Summary</h3>
          {submitted && (
            <>
              <p>
                <strong>Most Selected:</strong>{' '}
                {most !== null
                  ? applications.find((a) => a.id === most)!.name
                  : 'None'}
              </p>
              <p>
                <strong>Least Selected:</strong>{' '}
                {least !== null
                  ? applications.find((a) => a.id === least)!.name
                  : 'None'}
              </p>
              <p>
                <strong>Unselected:</strong> {unselected.join(', ') || 'None'}
              </p>
              <Chart
                type="bar"
                data={chartData}
                options={{
                  responsive: true,
                  scales: { y: { beginAtZero: true } },
                  plugins: {
                    title: { display: true, text: 'Selection Summary' },
                  },
                }}
              />
            </>
          )}
        </aside>
      </div>
      <Footer />
    </div>
  );
};

export default TutorPage;
