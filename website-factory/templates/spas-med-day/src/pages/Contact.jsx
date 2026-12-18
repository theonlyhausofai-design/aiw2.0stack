import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import ConsultBooking from '../components/ConsultBooking.jsx';
import WhatToExpect from '../components/WhatToExpect.jsx';
import Location from '../components/Location.jsx';
import Footer from '../components/Footer.jsx';
import StickyMobileCTA from '../components/StickyMobileCTA.jsx';

export default function Contact() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="Book a Consult"
          sub="Tell us a little about what you are considering. We will take it from there, no pressure."
        />
        <ConsultBooking />
        <WhatToExpect />
        <Location />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
