import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { lecturerApi, applicantApi, ApplicantProfile, LecturerProfile } from '../services/api';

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
        const userData = localStorage.getItem('currentUser');
        if (!userData) {
          router.push('/sign-in');
          return;
        }
  
        const parsedUser = JSON.parse(userData);
        
        // Use the joinDate from localStorage directly
        let joinDate = 'Unknown date';
        if (parsedUser.joinDate) {
          try {
            joinDate = new Date(parsedUser.joinDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            });
          } catch (e) {
            console.warn('Error formatting date:', e);
          }
        }
  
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
          <div className="profile-header">
            <h1 className="welcome-message">Welcome back, {profile.firstName}!</h1>
            <div className="role-badge">
              {profile.role === 'tutor' ? '🎓 Tutor' : '👨‍🏫 Lecturer'}
            </div>
          </div>
          
          <div className="profile-details">
            <div className="detail-card">
              <div className="detail-row">
                <span className="label">Full Name</span>
                <span className="value">{profile.firstName} {profile.lastName}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">Email Address</span>
                <span className="value">{profile.email}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">Account Type</span>
                <span className="value">{profile.role === 'tutor' ? 'Tutor Account' : 'Lecturer Account'}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">Member Since</span>
                <span className="value">{profile.joinDate}</span>
              </div>
            </div>
            
          </div>
        </div>
      </main>
  
      <Footer />
  
      <style jsx>{`
        .profile-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: #f8f5ee;
        }
        
        .profile-content {
          flex: 1;
          padding: 2rem;
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }
        
        .profile-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          padding: 2.5rem;
          width: 100%;
          max-width: 700px;
          border: 1px solid #e0d6c2;
        }
        
        .profile-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid #e0d6c2;
        }
        
        .welcome-message {
          font-size: 1.8rem;
          color: #6a561a;
          margin: 0;
          font-weight: 600;
        }
        
        .role-badge {
          background-color: #f0e9d9;
          color: #6a561a;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .detail-card {
          background-color: #faf8f3;
          border-radius: 8px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          border: 1px solid #e0d6c2;
        }
        
        .detail-row {
          display: flex;
          margin-bottom: 1.2rem;
          padding: 0.8rem 0;
          border-bottom: 1px solid #e8e1d1;
        }
        
        .detail-row:last-child {
          border-bottom: none;
          margin-bottom: 0;
        }
        
        .label {
          font-weight: 600;
          width: 180px;
          color: #6a561a;
          font-size: 0.95rem;
        }
        
        .value {
          flex: 1;
          color: #333;
          font-weight: 500;
        }
        
        .profile-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        
        .action-button {
          border: none;
          padding: 0.8rem 1.8rem;
          border-radius: 6px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        
        .action-button.primary {
          background-color: #6a561a;
          color: white;
        }
        
        .action-button.primary:hover {
          background-color: #574511;
          transform: translateY(-1px);
        }
        
        .action-button.secondary {
          background-color: #f0e9d9;
          color: #6a561a;
          border: 1px solid #d4c9a8;
        }
        
        .action-button.secondary:hover {
          background-color: #e0d6c2;
        }
        
        .loading, .error {
          text-align: center;
          padding: 2rem;
          font-size: 1.2rem;
        }
        
        .error {
          color: #d32f2f;
        }
        
        @media (max-width: 768px) {
          .profile-card {
            padding: 1.5rem;
          }
          
          .profile-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          
          .detail-row {
            flex-direction: column;
            gap: 0.5rem;
          }
          
          .label {
            width: 100%;
          }
          
          .profile-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
 }