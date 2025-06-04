import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { api, Course, Skill, applicationApi } from "../services/api";

type FormData = {
  name: string;
  role: "TUTOR" | "LAB_ASSISTANT";
  courseCodes: string[];
  availability: "Full-time" | "Part-time";
  skillNames: string;
  credentials: string;
};

export default function TutorApplicationPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    name: "",
    role: "TUTOR",
    courseCodes: [],
    availability: "Full-time",
    skillNames: "",
    credentials: "",
  });
  const [courses, setCourses] = useState<Course[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState({ courses: true, skills: true });
  const [submitting, setSubmitting] = useState(false);

  // Show this modal if we detect a duplicate application
  const [showErrorModal, setShowErrorModal] = useState(false);

  // Existing “success” modal
  const [showModal, setShowModal] = useState(false);

  const dummyCourseOptions = [
    "COSC1001",
    "COSC1002",
    "COSC1003",
    "COSC1004",
    "COSC1005",
    "COSC1006",
    "COSC1007",
    "COSC1008",
    "COSC1009",
    "COSC1010",
  ];

  useEffect(() => {
    ;(async () => {
      try {
        const res = await api.get<Course[]>("/courses");
        setCourses(res.data);
      } catch {
        alert("Could not load courses");
      } finally {
        setLoading((l) => ({ ...l, courses: false }));
      }
    })();
    ;(async () => {
      try {
        const res = await api.get<Skill[]>("/skills");
        setSkills(res.data);
      } catch {
        alert("Could not load skills");
      } finally {
        setLoading((l) => ({ ...l, skills: false }));
      }
    })();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "courseCodes") {
      const code = value;
      setForm((f) => {
        const exists = f.courseCodes.includes(code);
        const updated = exists
          ? f.courseCodes.filter((c) => c !== code)
          : [...f.courseCodes, code];
        return { ...f, courseCodes: updated };
      });
    } else {
      setForm((f) => ({ ...f, [name]: value } as FormData));
    }
  };

  const validate = () => {
    if (!form.name.trim()) {
      alert("Enter your name");
      return false;
    }
    if (form.courseCodes.length === 0) {
      alert("Select at least one course");
      return false;
    }
    if (!form.credentials.trim()) {
      alert("Enter your academic credentials");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    try {
      // 1) Normalize and validate course codes
      const normalizedCodes = form.courseCodes.map((c) => c.trim().toUpperCase());
      const invalid = normalizedCodes.filter((c) => !/^COSC\d{4}$/.test(c));
      if (invalid.length) {
        throw new Error(`Invalid course codes: ${invalid.join(", ")}`);
      }

      // 2) Create missing courses, ignoring duplicates
      for (const code of normalizedCodes) {
        if (!courses.find((c) => c.code === code)) {
          try {
            await api.post("/courses", { code, name: code });
          } catch (err) {
            const error = err as unknown;
            if (
              typeof error === 'object' &&
              error !== null &&
              ("response" in error &&
  typeof (error as { response: { status: number } }).response?.status === "number" &&
  (
    (error as { response: { status: number } }).response.status === 400 ||
    (error as { response: { status: number } }).response.status === 409
  )
)
            ) {
              // skill already existed
            } else {
              throw error;
            }
          }
        }
      }

      // 3) Re-fetch courses to get IDs
      const cr = await api.get<Course[]>("/courses");
      setCourses(cr.data);
      const courseIds = normalizedCodes.map(
        (code) => cr.data.find((c) => c.code === code)!.id
      );

      // 4) Create missing skills, ignoring duplicates
      const names = form.skillNames
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      for (const name of names) {
        if (!skills.find((s) => s.name === name)) {
          try {
            await api.post("/skills", { name });
                    } catch (err) {
            const error = err as unknown;
            if (
              typeof error === 'object' &&
              error !== null &&
              ("response" in error &&
  typeof (error as { response: { status: number } }).response?.status === "number" &&
  (
    (error as { response: { status: number } }).response.status === 400 ||
    (error as { response: { status: number } }).response.status === 409
  )
)

            ) {
              // course already existed
            } else {
              throw error;
            }

          }
        }
      }
      const sr = await api.get<Skill[]>("/skills");
      setSkills(sr.data);
      const skillIds = names.map(
        (n) => sr.data.find((s) => s.name === n)!.id
      );

      // 5) Get current applicant ID from localStorage
      const current = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const applicantId = current.id as number;
      if (!applicantId) throw new Error("Not signed in as an applicant");

      // 6) Fetch all existing applications
      const allApps = await applicationApi.getAllApplications();
      const duplicateWarnings: string[] = [];
      const toSubmit: number[] = [];

      for (let i = 0; i < courseIds.length; i++) {
        const cid = courseIds[i];
        const code = normalizedCodes[i];
        const exists = allApps.some(
          (app) =>
            app.applicant.id === applicantId &&
            app.course.id === cid &&
            app.role === form.role
        );
        if (exists) {
          duplicateWarnings.push(`${code} as ${form.role}`);
        } else {
          toSubmit.push(cid);
        }
      }

      // 7) If duplicates found, show the styled modal and stop
      if (duplicateWarnings.length) {
        setShowErrorModal(true);
        setSubmitting(false);
        return;
      }

      // 8) Attempt to create each new application one by one,
      //     so that if a 409 comes back, we can catch it and show the modal.
      for (const courseId of toSubmit) {
        try {
          await api.post("/applications", {
            applicantId,
            courseId,
            role: form.role,
            availability: form.availability,
            academicCreds: form.credentials,
            skillIds,
          });
                } catch (err) {
          const error = err as unknown;
          if (
            typeof error === 'object' &&
            error !== null &&
            'response' in error &&
typeof (error as { response: { status: number } }).response?.status === "number" &&
(error as { response: { status: number } }).response.status === 409

          ) {
            setShowErrorModal(true);
            setSubmitting(false);
            return;
          } else {
            throw error;
          }

        }
      }

      // 9) If all succeeded, show success modal
      setShowModal(true);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Submission failed";
      alert(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading.courses || loading.skills) {
    return (
      <p style={{ padding: "2rem", textAlign: "center" }}>
        Loading…
      </p>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#fafafa",
        fontFamily: "Segoe UI, Roboto, sans-serif",
      }}
    >
      <Header />
      <Navbar />
      <main
        style={{
          flex: 1,
          padding: "2rem",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            borderRadius: "8px",
            padding: "2rem",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "1.5rem",
              color: "#1f2f3e",
            }}
          >
            Tutor Application
          </h2>
          <form onSubmit={handleSubmit}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#6a561a",
              }}
            >
              <strong>Full Name</strong>
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: ".5rem",
                marginBottom: "1rem",
                border: "1px solid #cbd5e1",
                borderRadius: "4px",
                fontSize: "1rem",
              }}
            />

            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#6a561a",
              }}
            >
              <strong>Role</strong>
            </label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: ".5rem",
                marginBottom: "1rem",
                border: "1px solid #cbd5e1",
                borderRadius: "4px",
                fontSize: "1rem",
                background: "#fff",
              }}
            >
              <option value="TUTOR">Tutor</option>
              <option value="LAB_ASSISTANT">Lab Assistant</option>
            </select>

            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#6a561a",
              }}
            >
              <strong>Courses (select one or more)</strong>
            </label>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                marginBottom: "1rem",
              }}
            >
              {dummyCourseOptions.map((code) => (
                <label
                  key={code}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    color: "#333",
                  }}
                >
                  <span>{code}</span>
                  <input
                    type="checkbox"
                    name="courseCodes"
                    value={code}
                    checked={form.courseCodes.includes(code)}
                    onChange={handleChange}
                    style={{ transform: "scale(1.2)" }}
                  />
                </label>
              ))}
            </div>

            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#6a561a",
              }}
            >
              <strong>Availability</strong>
            </label>
            <select
              name="availability"
              value={form.availability}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: ".5rem",
                marginBottom: "1rem",
                border: "1px solid #cbd5e1",
                borderRadius: "4px",
                fontSize: "1rem",
                background: "#fff",
              }}
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
            </select>

            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#6a561a",
              }}
            >
              <strong>Skills (comma-separated)</strong>
            </label>
            <input
              name="skillNames"
              value={form.skillNames}
              onChange={handleChange}
              placeholder="JavaScript, Python"
              style={{
                width: "100%",
                padding: ".5rem",
                marginBottom: "1rem",
                border: "1px solid #cbd5e1",
                borderRadius: "4px",
                fontSize: "1rem",
              }}
            />

            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#6a561a",
              }}
            >
              <strong>Academic Credentials</strong>
            </label>
            <input
              name="credentials"
              value={form.credentials}
              onChange={handleChange}
              required
              placeholder="Bachelor of Engineering"
              style={{
                width: "100%",
                padding: ".5rem",
                marginBottom: "1.5rem",
                border: "1px solid #cbd5e1",
                borderRadius: "4px",
                fontSize: "1rem",
              }}
            />

            <button
              type="submit"
              disabled={submitting}
              style={{
                width: "100%",
                padding: ".75rem",
                backgroundColor: "#6a561a",
                color: "#fff",
                fontWeight: 600,
                border: "none",
                borderRadius: "4px",
                fontSize: "1rem",
                cursor: "pointer",
              }}
            >
              {submitting ? "Submitting…" : "Submit Application"}
            </button>
          </form>
        </div>
      </main>
      <Footer />

      {/* Success Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              padding: "2rem",
              maxWidth: "400px",
              width: "90%",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                marginBottom: "1rem",
                color: "#1f2f3e",
                fontSize: "1.5rem",
              }}
            >
              Application Submitted
            </h2>
            <p style={{ marginBottom: "1.5rem", color: "#333" }}>
              Your application has been submitted successfully!
            </p>
            <button
              style={{
                padding: "0.75rem 1.5rem",
                backgroundColor: "#6a561a",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: "1rem",
              }}
              onClick={() => {
                setShowModal(false);
                router.push("/");
              }}          
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Error Modal (duplicate course+role) */}
      {showErrorModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Duplicate submission</h2>
            <p>You can not apply for the same courses/roles twice.</p>
            <div className="modal-buttons">
              <button
                className="modal-button blue"
                onClick={() => setShowErrorModal(false)}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
