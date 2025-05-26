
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
  previousRoles: string;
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
    previousRoles: '',
    availability: 'Full-time',
    skillNames: '',
    credentials: '',
  });
  const [courses, setCourses] = useState<Course[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState({ courses: true, skills: true });
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Load courses & skills on mount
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
    if (!form.name.trim())         { alert('Enter your name'); return false; }
    if (!form.courseCodes.trim())  { alert('Enter at least one course code'); return false; }
    if (!form.credentials.trim())  { alert('Enter your credentials'); return false; }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    // split & normalize course codes
    const codes = form.courseCodes
      .split(',')
      .map(s => s.trim().toUpperCase())
      .filter(Boolean);

    // enforce COSCxxxx
    const invalid = codes.filter(c => !/^COSC\d{4}$/.test(c));
    if (invalid.length) {
      alert(`Invalid course codes: ${invalid.join(', ')}`);
      setSubmitting(false);
      return;
    }

    // auto-create new courses
    for (const code of codes) {
      if (!courses.find(c => c.code === code)) {
        await api.post('/courses', { code, name: code });
      }
    }
    // re-fetch courses
    const updated = await api.get<Course[]>('/courses');
    setCourses(updated.data);

    const courseIds = codes.map(code =>
      updated.data.find(c => c.code === code)!.id
    );

    // map skill names → ids
    const names = form.skillNames
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean);
    const skillIds = names
      .map(n => skills.find(s => s.name.toLowerCase() === n))
      .filter((s): s is Skill => !!s)
      .map(s => s.id);

    try {
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      await Promise.all(
        courseIds.map(courseId =>
          api.post('/applications', {
            applicantId: user.id,
            courseId,
            role: form.role,
            availability: form.availability,
            academicCreds: form.credentials,
            previousRoles: form.previousRoles,
            skillIds,
          })
        )
      );
      // show our custom modal
      setShowModal(true);
    } catch (err: any) {
      alert(err.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading.courses || loading.skills) {
    return <p className="loading">Loading…</p>;
  }

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
      <Header />
      <Navbar />

      <main style={{ flex:1, padding:'2rem', maxWidth:'600px', margin:'0 auto' }}>
        <h2 style={{ textAlign:'center', marginBottom:'1.5rem' }}>Tutor Application</h2>
        <form onSubmit={handleSubmit}>
          <label><strong>Full Name</strong></label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width:'100%', padding:'0.5rem', marginBottom:'1rem' }}
          />

          <label><strong>Role</strong></label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            style={{ width:'100%', padding:'0.5rem', marginBottom:'1rem' }}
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
            style={{ width:'100%', padding:'0.5rem', marginBottom:'1rem' }}
          />

          <label><strong>Previous Roles</strong></label>
          <input
            name="previousRoles"
            value={form.previousRoles}
            onChange={handleChange}
            style={{ width:'100%', padding:'0.5rem', marginBottom:'1rem' }}
          />

          <label><strong>Availability</strong></label>
          <select
            name="availability"
            value={form.availability}
            onChange={handleChange}
            style={{ width:'100%', padding:'0.5rem', marginBottom:'1rem' }}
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
            style={{ width:'100%', padding:'0.5rem', marginBottom:'1rem' }}
          />

          <label><strong>Academic Credentials</strong></label>
          <input
            name="credentials"
            value={form.credentials}
            onChange={handleChange}
            required
            style={{ width:'100%', padding:'0.5rem', marginBottom:'1.5rem' }}
          />

          <button
            type="submit"
            disabled={submitting}
            style={{
              width:'100%',
              padding:'0.75rem',
              backgroundColor:'#6a561a',
              color:'white',
              fontWeight:600,
              border:'none',
              borderRadius:'4px',
            }}
          >
            {submitting ? 'Submitting…' : 'Submit Application'}
          </button>
        </form>
      </main>

      <Footer/>

      {/* SUCCESS MODAL */}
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
