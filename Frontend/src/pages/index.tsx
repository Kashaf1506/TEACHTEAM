import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Link from 'next/link';
import Image from 'next/image';

const Home: React.FC = () => {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('userRole');

    setIsLoggedIn(loggedIn);
    setUserRole(role);

    if (!loggedIn) {
      router.push('/sign-in');
    }
  }, [router]);

  if (!isLoggedIn) return null;

  return (
    <div className="homepage-container">
      <Header />
      <Navbar />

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

            <div className="info-boxes-side">
              {userRole === 'tutor' && (
                <div className="info-box">
                  <h3 className="info-box-title">For Applicants</h3>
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
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
