import Nav from '../components/Nav.jsx';
import PageHero from '../components/PageHero.jsx';
import MembershipGiftCards from '../components/MembershipGiftCards.jsx';
import FinancingBand from '../components/FinancingBand.jsx';
import Faq from '../components/Faq.jsx';
import ConsultBooking from '../components/ConsultBooking.jsx';
import Footer from '../components/Footer.jsx';
import StickyMobileCTA from '../components/StickyMobileCTA.jsx';

export default function Membership() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="Membership & Gift Cards"
          sub="Make the results you love the easy habit, and give the gift of a good day."
        />
        <MembershipGiftCards />
        <FinancingBand />
        <Faq />
        <ConsultBooking />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
