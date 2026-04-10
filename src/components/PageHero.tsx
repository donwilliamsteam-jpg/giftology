import { ArrowRight } from 'lucide-react';
import { trackEvent, AnalyticsEvent } from '../utils/analytics';
import { useNavigate } from 'react-router-dom';

interface PageHeroProps {
  label: string;
  headline: string;
  subheadline: string;
  primaryCTA?: string;
  secondaryCTA?: string;
  onPrimaryCTA?: () => void;
  onSecondaryCTA?: () => void;
  primaryEvent?: AnalyticsEvent;
  image: string;
  imageAlt?: string;
  overlayDark?: boolean;
}

export default function PageHero({
  label,
  headline,
  subheadline,
  primaryCTA = 'Book a Relationship Revenue Audit',
  secondaryCTA,
  onPrimaryCTA,
  onSecondaryCTA,
  primaryEvent = 'cta_click_hero',
  image,
  imageAlt = 'Hero image',
  overlayDark = true,
}: PageHeroProps) {
  const navigate = useNavigate();

  const handlePrimary = () => {
    trackEvent(primaryEvent);
    if (onPrimaryCTA) {
      onPrimaryCTA();
    } else {
      navigate('/contact');
    }
  };

  return (
    <section className="relative min-h-[72vh] flex items-end pb-20 overflow-hidden bg-charcoal pt-20">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center"
          style={{ filter: overlayDark ? 'brightness(0.35) contrast(1.1)' : 'brightness(0.5)' }}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="gold-divider" />
            <span className="font-sans font-medium text-xs tracking-widest2 uppercase text-gold-light">
              {label}
            </span>
          </div>

          <h1 className="font-serif text-white text-4xl md:text-5xl lg:text-[3.5rem] leading-tight mb-6 text-balance">
            {headline}
          </h1>

          <p className="font-sans text-lg text-white/70 leading-relaxed mb-10 max-w-2xl">
            {subheadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={handlePrimary} className="btn-primary flex items-center justify-center gap-2 text-sm">
              {primaryCTA}
              <ArrowRight size={16} />
            </button>
            {secondaryCTA && onSecondaryCTA && (
              <button
                onClick={onSecondaryCTA}
                className="border border-white/40 text-white font-sans font-medium px-8 py-4 rounded-none tracking-wide transition-all duration-300 hover:bg-white/10 text-sm flex items-center justify-center gap-2"
              >
                {secondaryCTA}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
