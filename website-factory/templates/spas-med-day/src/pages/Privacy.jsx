import Nav from '../components/Nav.jsx';
import LegalBody from '../components/LegalBody.jsx';
import Footer from '../components/Footer.jsx';

export default function Privacy() {
  return (
    <>
      <Nav />
      <main>
        <LegalBody kind="privacy" />
      </main>
      <Footer />
    </>
  );
}
