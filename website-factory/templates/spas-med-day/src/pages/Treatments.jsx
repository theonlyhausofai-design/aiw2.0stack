import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import TreatmentsGrid from '../components/TreatmentsGrid.jsx';
import HonestyPromiseBand from '../components/HonestyPromiseBand.jsx';
import WhatToExpect from '../components/WhatToExpect.jsx';
import ConsultBooking from '../components/ConsultBooking.jsx';
import Footer from '../components/Footer.jsx';
import StickyMobileCTA from '../components/StickyMobileCTA.jsx';

export default function Treatments() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="Treatments"
          sub="Injectables, laser, microneedling, facials and peels. Every one starts with a consult, not a commitment."
        />
        <TreatmentsGrid />
        <HonestyPromiseBand />
        <WhatToExpect />
        <ConsultBooking />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
