import Nav from '../components/Nav.jsx';
import LegalBody from '../components/LegalBody.jsx';
import Footer from '../components/Footer.jsx';

export default function Terms() {
  return (
    <>
      <Nav />
      <main>
        <LegalBody kind="terms" />
      </main>
      <Footer />
    </>
  );
}
