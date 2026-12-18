import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import HonestyPromiseBand from '../components/HonestyPromiseBand.jsx';
import ProviderGrid from '../components/ProviderGrid.jsx';
import FeaturedProvider from '../components/FeaturedProvider.jsx';
import ReviewsWall from '../components/ReviewsWall.jsx';
import ConsultBooking from '../components/ConsultBooking.jsx';
import Footer from '../components/Footer.jsx';
import StickyMobileCTA from '../components/StickyMobileCTA.jsx';

export default function About() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="About"
          sub="Who we are, how we work, and the people who will care for you."
        />
        <HonestyPromiseBand />
        <ProviderGrid />
        <FeaturedProvider />
        <ReviewsWall />
        <ConsultBooking />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
