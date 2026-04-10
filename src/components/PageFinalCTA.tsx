import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

interface PageFinalCTAProps {
  headline: string;
  subheadline?: string;
  buttonText?: string;
}

export default function PageFinalCTA({
  headline,
  subheadline = 'One conversation can uncover the referrals, retention wins, and relationship revenue you didn\'t know were waiting.',
  buttonText = 'Book a Relationship Revenue Audit',
}: PageFinalCTAProps) {
  const navigate = useNavigate();

  return (
    <section className="relative py-24 lg:py-32 bg-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal to-charcoal/90" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <div className="gold-divider mx-auto mb-8" />
        <h2 className="font-serif text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-balance">
          {headline}
        </h2>
        <p className="font-sans text-white/60 text-base max-w-xl mx-auto leading-relaxed mb-10">
          {subheadline}
        </p>
        <button
          onClick={() => {
            trackEvent('cta_click_final');
            navigate('/contact');
          }}
          className="btn-primary text-sm px-10 py-4 flex items-center gap-3 mx-auto"
        >
          {buttonText}
          <ArrowRight size={16} />
        </button>
        <p className="font-sans text-white/30 text-xs mt-5 tracking-wide">
          No obligation. No pitch. Just clarity on your relationship revenue potential.
        </p>
      </div>
    </section>
  );
}
