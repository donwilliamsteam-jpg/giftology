import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

export default function FinalCTA() {
  const navigate = useNavigate();
  const handleCTA = () => {
    trackEvent('cta_click_final');
    navigate('/contact');
  };

  return (
    <section className="relative py-28 lg:py-40 bg-charcoal overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1800&fm=webp')`,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-transparent to-charcoal/50" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <div className="gold-divider mx-auto mb-8" />

        <h2 className="font-serif text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 text-balance">
          Relationships are your highest ROI growth channel.
        </h2>

        <p className="font-serif text-gold/90 text-xl lg:text-2xl italic mb-10">
          Start treating them like it.
        </p>

        <p className="font-sans text-white/60 text-base max-w-xl mx-auto leading-relaxed mb-12">
          Every day you wait is another referral that doesn't happen, another renewal at risk, another relationship that quietly slips. Your audit starts with a single conversation.
        </p>

        <button
          onClick={handleCTA}
          className="btn-primary text-base px-10 py-5 flex items-center gap-3 mx-auto"
        >
          Book a Relationship Revenue Audit
          <ArrowRight size={18} />
        </button>

        <p className="font-sans text-white/30 text-xs mt-6 tracking-wide">
          No obligation. No pitch. Just clarity on your relationship revenue potential.
        </p>
      </div>
    </section>
  );
}
