
// pages/tutor-application.tsx

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api, Course, Skill } from '../services/api';

type FormData = {
  name: string;
  role: 'TUTOR' | 'LAB_ASSISTANT';
  courseCodes: string;    // comma-separated
  availability: 'Full-time' | 'Part-time';
  skillNames: string;     // comma-separated
  credentials: string;
};

export default function TutorApplicationPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    name: '',
    role: 'TUTOR',
    courseCodes: '',
    availability: 'Full-time',
    skillNames: '',
    credentials: '',
  });
  const [courses, setCourses] = useState<Course[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState({ courses: true, skills: true });
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // 1️⃣ Load courses & skills once
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get<Course[]>('/courses');
        setCourses(res.data);
      } catch {
        alert('Could not load courses');
      } finally {
        setLoading(l => ({ ...l, courses: false }));
      }
    })();
    (async () => {
      try {
        const res = await api.get<Skill[]>('/skills');
        setSkills(res.data);
      } catch {
        alert('Could not load skills');
      } finally {
        setLoading(l => ({ ...l, skills: false }));
      }
    })();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value } as FormData));
  };

  const validate = () => {
    if (!form.name.trim())        { alert('Enter your name'); return false; }
    if (!form.courseCodes.trim()) { alert('Enter at least one course code'); return false; }
    if (!form.credentials.trim()) { alert('Enter your credentials'); return false; }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    try {
      // — normalize & validate course codes
      const codes = form.courseCodes
        .split(',')
        .map(s => s.trim().toUpperCase())
        .filter(Boolean);
      const invalid = codes.filter(c => !/^COSC\d{4}$/.test(c));
      if (invalid.length) throw new Error(`Invalid course codes: ${invalid.join(', ')}`);

      // — create missing courses
      for (const code of codes) {
        if (!courses.find(c => c.code === code)) {
          await api.post('/courses', { code, name: code });
        }
      }
      // — re-fetch courses
      const cr = await api.get<Course[]>('/courses');
      setCourses(cr.data);
      const courseIds = codes.map(code => cr.data.find(c => c.code === code)!.id);

      // — normalize skill names
      const names = form.skillNames
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

      // 🔧 **CREATE any missing skills**
      for (const name of names) {
        if (!skills.find(s => s.name === name)) {
          await api.post('/skills', { name });
        }
      }
      // — re-fetch skills
      const sr = await api.get<Skill[]>('/skills');
      setSkills(sr.data);
      const skillIds = names.map(name => sr.data.find(s => s.name === name)!.id);

      // — get applicant ID
      const current = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const applicantId = current.id as number;
      if (!applicantId) throw new Error('Not signed in');

      // 🔧 **POST each application** (now including role!)
      await Promise.all(
        courseIds.map(courseId =>
          api.post('/applications', {
            applicantId,
            courseId,
            role: form.role,                // ← required!
            availability: form.availability,
            academicCreds: form.credentials,
            skillIds,
          })
        )
      );

      setShowModal(true);
    } catch (err: unknown) {
      let errorMessage = 'Submission failed';
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      alert(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading.courses || loading.skills) {
    return <p className="loading">Loading…</p>;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Navbar />

      <main style={{ flex: 1, padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Tutor Application</h2>
        <form onSubmit={handleSubmit}>
          <label><strong>Full Name</strong></label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '.5rem', marginBottom: '1rem' }}
          />

          <label><strong>Role</strong></label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            style={{ width: '100%', padding: '.5rem', marginBottom: '1rem' }}
          >
            <option value="TUTOR">Tutor</option>
            <option value="LAB_ASSISTANT">Lab Assistant</option>
          </select>

          <label><strong>Course Codes (comma-separated)</strong></label>
          <input
            name="courseCodes"
            value={form.courseCodes}
            onChange={handleChange}
            placeholder="COSC1234, COSC2345"
            required
            style={{ width: '100%', padding: '.5rem', marginBottom: '1rem' }}
          />

          <label><strong>Availability</strong></label>
          <select
            name="availability"
            value={form.availability}
            onChange={handleChange}
            style={{ width: '100%', padding: '.5rem', marginBottom: '1rem' }}
          >
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
          </select>

          <label><strong>Skills (comma-separated)</strong></label>
          <input
            name="skillNames"
            value={form.skillNames}
            onChange={handleChange}
            placeholder="JavaScript, Python"
            style={{ width: '100%', padding: '.5rem', marginBottom: '1rem' }}
          />

          <label><strong>Academic Credentials</strong></label>
          <input
            name="credentials"
            value={form.credentials}
            onChange={handleChange}
            required
            placeholder="Software Engineering"
            style={{ width: '100%', padding: '.5rem', marginBottom: '1.5rem' }}
          />

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              padding: '.75rem',
              backgroundColor: '#6a561a',
              color: 'white',
              fontWeight: 600,
              border: 'none',
              borderRadius: '4px',
            }}
          >
            {submitting ? 'Submitting…' : 'Submit Application'}
          </button>
        </form>
      </main>

      <Footer />

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Application Submitted</h2>
            <p>Your application has been submitted successfully!</p>
            <div className="modal-buttons">
              <button
                className="modal-button blue"
                onClick={() => {
                  setShowModal(false);
                  router.push('/');
                }}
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
