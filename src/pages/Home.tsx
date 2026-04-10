import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Problem from '../components/Problem';
import Method from '../components/Method';
import CaseStudies from '../components/CaseStudies';
import FounderLegacy from '../components/FounderLegacy';
import Testimonials from '../components/Testimonials';
import AuditCTA from '../components/AuditCTA';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ExitIntent from '../components/ExitIntent';
import StickyBar from '../components/StickyBar';
import { useEffect } from 'react';
import { initScrollTracking } from '../utils/analytics';

export default function Home() {
  useEffect(() => {
    document.title = 'Giftology Group — Turn Relationships Into Revenue';
    const cleanup = initScrollTracking();
    return cleanup;
  }, []);

  return (
    <div className="min-h-screen bg-cream font-sans">
      <Navigation />
      <main>
        <Hero />
        <TrustBar />
        <Problem />
        <Method />
        <CaseStudies />
        <FounderLegacy />
        <Testimonials />
        <AuditCTA />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <ExitIntent />
      <StickyBar />
    </div>
  );
}
