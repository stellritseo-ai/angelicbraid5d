import Header from './Header';
import Footer from './Footer';
import Copyright from './Copyright';
import BackToTop from './BackToTop';
import useWowAnimation from '../hooks/useWowAnimation';

export default function Layout({ children }) {
  useWowAnimation();

  return (
    <div className="wrapper">
      <Header />
      <main className="ab-main-content">{children}</main>
      <Footer />
      <Copyright />
      <BackToTop />
    </div>
  );
}
