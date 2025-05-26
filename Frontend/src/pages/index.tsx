import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Link from 'next/link';
import Image from 'next/image';
import { lecturerApi, applicantApi } from '../services/api';

interface AuthResponse {
  token: string;
  user: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    role?: string;
  };
}

const Home: React.FC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Get token from localStorage (set during sign-in)
        const token = localStorage.getItem('token');
        
        if (!token) {
          setIsLoading(false);
          return;
        }

        // First try to verify as lecturer
        try {
          const response = await fetch('http://localhost:3001/lecturers/me', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.ok) {
            setUserRole('lecturer');
            setIsLoading(false);
            return;
          }
        } catch (lecturerError) {
          console.log('Not a lecturer, checking if applicant...');
        }

        // Then try to verify as applicant
        try {
          const response = await fetch('http://localhost:3001/applicants/me', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.ok) {
            setUserRole('tutor');
            setIsLoading(false);
            return;
          }
        } catch (applicantError) {
          console.log('Not authenticated as either role');
        }

        // If neither worked, clear token and show public view
        localStorage.removeItem('token');
        setIsLoading(false);
        
      } catch (error) {
        console.error('Error checking auth:', error);
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return <div className="loading-container">Loading...</div>;
  }

  return (
    <div className="homepage-container">
      <Header />
      {/* @ts-ignore */}
      <Navbar userRole={userRole} />
  
      <main className="homepage-main">
        <section>
          <h2 className="homepage-section-header">Welcome to TeachTeam!</h2>
  
          <div className="homepage-hero-section">
            <div className="image-wrapper">
              <Image
                src="/mira-kireeva-2Fsc8ICRGbM-unsplash.jpg"
                alt="Students working together on a laptop"
                className="hero-image"
                width={700}
                height={467}
                priority
              />
            </div>
  
            <div className="info-boxes-container">
              <div className="info-boxes-side">
                {/* Website Description Box */}
                <div className="info-box description-box">
                  <h3 className="info-box-title">About TeachTeam</h3>
                  <p className="info-box-description">
                    TeachTeam connects passionate tutors with university lecturers looking for teaching assistance. 
                    Our platform simplifies the process of finding qualified tutors for specific courses and subjects.
                    {userRole === 'tutor' && (
                      <> As a tutor, you can apply for available positions and showcase your expertise to potential supervisors.</>
                    )}
                    {userRole === 'lecturer' && (
                      <> As a lecturer, you can browse tutor applications and select the best candidates for your courses.</>
                    )}
                    {!userRole && (
                      <> Sign up as either a tutor or lecturer to get started with our matching platform.</>
                    )}
                  </p>
                </div>
  
                {userRole === 'tutor' && (
                  <div className="info-box">
                    <h3 className="info-box-title">For Tutors</h3>
                    <p className="info-box-description">
                      Are you looking to become a tutor? Fill out the form and submit your details to apply.
                    </p>
                    <Link href="/tutor-application">
                      <button className="info-box-button">Become a tutor!</button>
                    </Link>
                  </div>
                )}
  
                {userRole === 'lecturer' && (
                  <div className="info-box">
                    <h3 className="info-box-title">For Lecturers</h3>
                    <p className="info-box-description">
                      Looking for a tutor? Browse applicants and select the one that fits your requirements.
                    </p>
                    <Link href="/tutor-page">
                      <button className="info-box-button">View applicants</button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
  
      <Footer />
    </div>
  );
};

export default Home;