import "@/styles/globals.css";

import { useRouter } from 'next/router';
import type { AppProps } from 'next/app';
import Footer from '../components/Footer';

export default function App({ Component, pageProps }: AppProps) {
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