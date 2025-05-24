import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  joinDate: string;
  role: 'tutor' | 'lecturer';
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Get user data from localStorage (set during sign-in)
        const userData = localStorage.getItem('currentUser');
        
        if (!userData) {
          router.push('/sign-in');
          return;
        }

        const parsedUser = JSON.parse(userData);
        const joinDate = new Date(parsedUser.joinDate || parsedUser.createdAt).toLocaleDateString();
        
        setProfile({
          id: parsedUser.id,
          firstName: parsedUser.firstName,
          lastName: parsedUser.lastName,
          email: parsedUser.email,
          joinDate: joinDate,
          role: parsedUser.role || (parsedUser.email.includes('@tutor.') ? 'tutor' : 'lecturer')
        });

      } catch (err) {
        setError('Failed to load profile');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  if (loading) return <div className="loading">Loading profile...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!profile) return <div>No profile data found</div>;

  return (
    <div className="profile-container">
      <Header />
      <Navbar />
      <main className="profile-content">
        <div className="profile-card">
          <h1>Welcome, {profile.firstName}!</h1>
          
          <div className="profile-details">
            <div className="detail-row">
              <span className="label">Name:</span>
              <span>{profile.firstName} {profile.lastName}</span>
            </div>
            
            <div className="detail-row">
              <span className="label">Email:</span>
              <span>{profile.email}</span>
            </div>
            
            <div className="detail-row">
              <span className="label">Role:</span>
              <span>{profile.role === 'tutor' ? 'Tutor' : 'Lecturer'}</span>
            </div>
            
            <div className="detail-row">
              <span className="label">Member Since:</span>
              <span>{profile.joinDate}</span>
            </div>
          </div>

          <div className="profile-actions">
            {profile.role === 'tutor' && (
              <button 
                onClick={() => router.push('/tutor-application')}
                className="action-button"
              >
                View My Applications
              </button>
            )}
            
            {profile.role === 'lecturer' && (
              <button 
                onClick={() => router.push('/tutor-page')}
                className="action-button"
              >
                View Applicants
              </button>
            )}
          </div>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .profile-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #f5f5f5;
        }
        .profile-content {
          flex: 1;
          padding: 2rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .profile-card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          padding: 2rem;
          width: 100%;
          max-width: 600px;
        }
        .profile-details {
          margin: 2rem 0;
        }
        .detail-row {
          display: flex;
          margin-bottom: 1rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid #eee;
        }
        .label {
          font-weight: bold;
          width: 150px;
          color: #555;
        }
        .profile-actions {
          margin-top: 2rem;
          display: flex;
          gap: 1rem;
        }
        .action-button {
          background: #;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1rem;
          transition: background-color 0.2s;
        }
        .action-button:hover {
          background: #45a049;
        }
        .loading, .error {
          text-align: center;
          padding: 2rem;
          font-size: 1.2rem;
        }
        .error {
          color: #d32f2f;
        }
      `}</style>
    </div>
  );
}