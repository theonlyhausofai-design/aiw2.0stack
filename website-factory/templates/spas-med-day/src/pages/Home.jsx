import Nav from '../components/Nav.jsx';
import Hero from '../components/Hero.jsx';
import TrustStrip from '../components/TrustStrip.jsx';
import TreatmentsGrid from '../components/TreatmentsGrid.jsx';
import HonestyPromiseBand from '../components/HonestyPromiseBand.jsx';
import BeforeAfterGallery from '../components/BeforeAfterGallery.jsx';
import ProviderGrid from '../components/ProviderGrid.jsx';
import FeaturedProvider from '../components/FeaturedProvider.jsx';
import WhatToExpect from '../components/WhatToExpect.jsx';
import ReviewsWall from '../components/ReviewsWall.jsx';
import FinancingBand from '../components/FinancingBand.jsx';
import MembershipGiftCards from '../components/MembershipGiftCards.jsx';
import ConsultBooking from '../components/ConsultBooking.jsx';
import Location from '../components/Location.jsx';
import Footer from '../components/Footer.jsx';
import StickyMobileCTA from '../components/StickyMobileCTA.jsx';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <TreatmentsGrid />
        <HonestyPromiseBand />
        <BeforeAfterGallery />
        <ProviderGrid />
        <FeaturedProvider />
        <WhatToExpect />
        <ReviewsWall />
        <FinancingBand />
        <MembershipGiftCards />
        <ConsultBooking />
        <Location />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
