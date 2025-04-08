import "@/styles/globals.css";
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function App({ Component, pageProps }: any) {
  const router = useRouter();

  // List of routes that do not need the header/footer/navbar
  const noLayoutRoutes = ['/sign-in', '/sign-up'];
  const showLayout = !noLayoutRoutes.includes(router.pathname);

  return (
    <>
    <Component {...pageProps} />
    {showLayout && <Footer />}
  </>
);
}
