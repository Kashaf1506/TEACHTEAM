// frontend/src/pages/tutor-page.tsx

import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Chart } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { applicationApi, relationshipApi, tutorApi } from "../services/api";
import styles from "./TutorPage.module.css";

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
    name: "",
    course: "",
    availability: "",
    skills: "",
  });
  const [sortBy, setSortBy] = useState<string>("");

  const [rankings, setRankings] = useState<Record<number, string>>({});
  const [comments, setComments] = useState<Record<number, string>>({});
  const [selections, setSelections] = useState<Record<number, boolean>>({});

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [showErrorModal, setShowErrorModal] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Load all applications for this lecturer
  useEffect(() => {
    const lec = JSON.parse(localStorage.getItem("currentLecturer") || "{}");
    const lecturerId = lec.id as number;
    if (!lecturerId) {
      alert("Not signed in as a lecturer");
      return;
    }
    relationshipApi
      .getLecturerCourses(lecturerId)
      .then((courses) =>
        Promise.all(
          courses.map((c) =>
            applicationApi
              .getApplicationsByCourse(c.id)
              .then((apps) =>
                apps.map((a) => ({
                  id: a.id,
                  name: `${a.applicant.firstName} ${a.applicant.lastName}`,
                  role: a.role === "TUTOR" ? "Tutor" : "Lab Assistant",
                  course: a.course.code,
                  availability: a.availability,
                  skills: a.skills
                    .map((s: { skill: { name: string } }) => s.skill.name)
                    .join(", "),
                  credentials: a.academicCreds,
                }))
              )
          )
        )
      )
      .then((nested) => {
        const all = nested.flat();
        setApplications(all);
        setFilteredApps(all);
      })
      .catch(() => alert("Failed to load applications"));
  }, []);

  // Filter & sort logic
  useEffect(() => {
    let out = [...applications];
    if (search.name) {
      out = out.filter((a) =>
        a.name.toLowerCase().includes(search.name.toLowerCase())
      );
    }
    if (search.course) {
      out = out.filter((a) =>
        a.course.toLowerCase().includes(search.course.toLowerCase())
      );
    }
    if (search.availability) {
      out = out.filter((a) =>
        a.availability
          .toLowerCase()
          .includes(search.availability.toLowerCase())
      );
    }
    if (search.skills) {
      out = out.filter((a) =>
        a.skills.toLowerCase().includes(search.skills.toLowerCase())
      );
    }
    if (sortBy === "course") {
      out.sort((a, b) => a.course.localeCompare(b.course));
    } else if (sortBy === "availability") {
      out.sort((a, b) => a.availability.localeCompare(b.availability));
    }
    setFilteredApps(out);
  }, [search, sortBy, applications]);

  // Handlers for search, sort, ranking, comment, selection
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearch((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) =>
    setSortBy(e.target.value);

  const handleRankChange = (id: number, val: string) =>
    setRankings((prev) => ({ ...prev, [id]: val }));

  const handleCommentChange = (id: number, val: string) =>
    setComments((prev) => ({ ...prev, [id]: val }));

  const handleSelectionChange = (id: number, checked: boolean) =>
    setSelections((prev) => ({ ...prev, [id]: checked }));

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Gather which application IDs are selected
    const selectedAppIds = Object.keys(selections)
      .filter((appId) => selections[Number(appId)])
      .map((idStr) => Number(idStr));

    if (selectedAppIds.length === 0) {
      alert("Please select at least one applicant before submitting.");
      return;
    }

    // Build payload of { applicationId, rank, comment } objects
    const submissionsPayload = selectedAppIds.map((appId) => ({
      applicationId: appId,
      rank: Number(rankings[appId] || 0),
      comment: comments[appId] || "",
    }));

    // Get current lecturer ID from localStorage
    const lec = JSON.parse(localStorage.getItem("currentLecturer") || "{}");
    const lecturerId = lec.id as number;
    if (!lecturerId) {
      alert("Cannot determine current lecturer. Please sign in as a lecturer.");
      return;
    }

    setSubmitted(true);

    try {
      // Attempt to create tutor selections
      await tutorApi.createTutorSelections({
        lecturerId,
        submissions: submissionsPayload,
      });

      // If successful, show success modal
      setShowSuccessModal(true);
      } catch (err: unknown) {
  if (
    typeof err === "object" &&
    err !== null &&
    "response" in err &&
    typeof (err as { response?: { status: number; data?: { message?: string } } }).response?.status === "number"
  ) {
    const response = (err as { response: { status: number; data?: { message?: string } } }).response;
    const status = response.status;

    if (status === 409) {
      setErrorMessage("Duplicate submissions are not allowed");
    } else {
      setErrorMessage(response.data?.message || "Failed to save your selections.");
    }
    setShowErrorModal(true);
  } else {
    setErrorMessage("An unexpected error occurred.");
    setShowErrorModal(true);
  }
  setSubmitted(false);
}

  };

  // Compute selection summary and chart data (unchanged)
  const counts: Record<number, number> = {};
  applications.forEach((app) => {
    counts[app.id] = 0;
  });
  Object.entries(selections)
    .filter(([, sel]) => sel)
    .forEach(([key]) => {
      const id = Number(key);
      counts[id] = (counts[id] || 0) + 1;
    });

  const entries = Object.entries(counts).map(
    ([id, cnt]) => [Number(id), cnt] as [number, number]
  );
  const mostEntry =
    entries.length > 0
      ? entries.reduce((a, b) => (b[1] > a[1] ? b : a))
      : ([null, 0] as [number | null, number]);
  const leastEntry =
    entries.length > 0
      ? entries.reduce((a, b) => (b[1] < a[1] ? b : a))
      : ([null, 0] as [number | null, number]);
  const mostId = mostEntry[0];
  const leastId = leastEntry[0];

  const unselected = applications
    .filter((a) => !selections[a.id])
    .map((a) => a.name);

  const chartData = {
    labels: [
      mostId !== null
        ? applications.find((a) => a.id === mostId)!.name
        : "None",
      leastId !== null
        ? applications.find((a) => a.id === leastId)!.name
        : "None",
    ],
    datasets: [
      {
        label: "Selection Count",
        data: [
          mostId !== null ? counts[mostId] : 0,
          leastId !== null ? counts[leastId] : 0,
        ],
        backgroundColor: "#6a561a",
        borderColor: "#574511",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className={styles.tutorPageRoot}>
      <Header />
      <Navbar />

      <div className={styles.tutorPageLayout}>
        <main className={styles.tutorMain}>
          <h2 className={styles.tutorHeader}>Tutor Applicants</h2>

          {/* Search & Sort */}
          <div className={styles.professionalFilter}>
            <h4 className={styles.filterHeading}>
              Search &amp; Sort Applicants
            </h4>
            <div className={styles.filterGrid}>
              <input
                name="name"
                placeholder="Name"
                onChange={handleInputChange}
                className={styles.tutorInput}
              />
              <input
                name="course"
                placeholder="Course"
                onChange={handleInputChange}
                className={styles.tutorInput}
              />
              <input
                name="availability"
                placeholder="Availability"
                onChange={handleInputChange}
                className={styles.tutorInput}
              />
              <input
                name="skills"
                placeholder="Skills"
                onChange={handleInputChange}
                className={styles.tutorInput}
              />
              <select
                onChange={handleSortChange}
                className={styles.tutorSelect}
              >
                <option value="">Sort by…</option>
                <option value="course">Course</option>
                <option value="availability">Availability</option>
              </select>
            </div>
          </div>

          {/* Application List */}
          <form onSubmit={handleSubmit}>
            {filteredApps.length === 0 && <p>No applications found.</p>}
            {filteredApps.map((app) => (
              <div
                key={app.id}
                className={`${styles.applicantItem} ${
                  selections[app.id] ? styles.selectedApplicantItem : ""
                }`}
              >
                <h4 className={styles.applicantName}>{app.name}</h4>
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

                <label className={styles.tutorLabel}>
                  Rank:
                  <input
                    type="number"
                    className={styles.tutorInput}
                    value={rankings[app.id] || ""}
                    onChange={(e) =>
                      handleRankChange(app.id, e.target.value)
                    }
                  />
                </label>

                <label className={styles.tutorLabel}>
                  Comment:
                  <input
                    type="text"
                    className={styles.tutorInput}
                    value={comments[app.id] || ""}
                    onChange={(e) =>
                      handleCommentChange(app.id, e.target.value)
                    }
                  />
                </label>

                <div className={styles.checkboxGroup}>
                  <input
                    id={`select-${app.id}`}
                    type="checkbox"
                    checked={selections[app.id] || false}
                    onChange={(e) =>
                      handleSelectionChange(app.id, e.target.checked)
                    }
                  />
                  <label htmlFor={`select-${app.id}`}>Select</label>
                </div>
              </div>
            ))}

            <button type="submit" className={styles.tutorButton}>
              Submit Selections
            </button>
          </form>
        </main>

        {/* Sidebar Summary */}
        <aside className={styles.tutorSidebarRight}>
          <h3 className={styles.summaryHeader}>Selection Summary</h3>
          {submitted && (
            <>
              <p>
                <strong>Most Selected:</strong>{" "}
                {mostId !== null
                  ? applications.find((a) => a.id === mostId)!.name
                  : "None"}
              </p>
              <p>
                <strong>Least Selected:</strong>{" "}
                {leastId !== null
                  ? applications.find((a) => a.id === leastId)!.name
                  : "None"}
              </p>
              <p>
                <strong>Unselected:</strong> {unselected.join(", ") || "None"}
              </p>
              <div className={styles.chartContainer}>
                <Chart
                  type="bar"
                  data={chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { y: { beginAtZero: true } },
                    plugins: {
                      title: {
                        display: true,
                        text: "Selection Summary",
                      },
                      legend: { labels: { boxWidth: 12 } },
                    },
                  }}
                />
              </div>
            </>
          )}
        </aside>
      </div>

      <Footer />

      {/* Success Modal */}
      {showSuccessModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2>Application Submitted</h2>
            <p>Your selections have been submitted successfully!</p>
            <button
              className={styles.modalButton}
              onClick={() => {
                setShowSuccessModal(false);
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {showErrorModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2>Submission Error</h2>
            <p>{errorMessage}</p>
            <button
              className={styles.modalButton}
              onClick={() => setShowErrorModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutorPage;
