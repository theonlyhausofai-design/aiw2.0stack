import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import BeforeAfterGallery from '../components/BeforeAfterGallery.jsx';
import ReviewsWall from '../components/ReviewsWall.jsx';
import ConsultBooking from '../components/ConsultBooking.jsx';
import Footer from '../components/Footer.jsx';
import StickyMobileCTA from '../components/StickyMobileCTA.jsx';

export default function Results() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="Real Results"
          sub="Real patients, treated here. See the work, then hear it in their words."
        />
        <BeforeAfterGallery />
        <ReviewsWall />
        <ConsultBooking />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
