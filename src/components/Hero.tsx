import { ArrowRight, ChevronDown } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export default function Hero() {
  const handleBookCall = () => {
    trackEvent('cta_click_hero');
    document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSeeHow = () => {
    document.getElementById('method')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      <div className="absolute inset-0 bg-noise pointer-events-none" />

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1800&fm=webp')`,
          filter: 'brightness(0.08)',
        }}
      />

      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <img
          src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=webp"
          alt="Executive relationship building"
          className="w-full h-full object-cover object-center"
          style={{ filter: 'brightness(0.6) contrast(1.1) sepia(0.15)' }}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/60 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-32 lg:py-48 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-8 animate-fade-up">
            <div className="gold-divider" />
            <span className="font-sans font-medium text-xs tracking-widest2 uppercase text-gold-light">The Relationship Revenue System</span>
          </div>

          <h1 className="font-serif text-white text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up stagger-1 text-balance leading-[1.15]">
            Turn Relationships Into Referrals, Retention, and Revenue
          </h1>

          <p className="font-sans text-lg text-white/75 leading-relaxed mb-10 animate-fade-up stagger-2 max-w-xl">
            Giftology helps growth-focused companies build a repeatable relationship system that creates loyalty, referrals, employee advocacy, and long-term client retention.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up stagger-3">
            <button
              onClick={handleBookCall}
              className="btn-primary flex items-center justify-center gap-2 text-sm"
            >
              Book a Relationship Revenue Audit
              <ArrowRight size={16} />
            </button>
            <button
              onClick={handleSeeHow}
              className="border border-white/40 text-white font-sans font-medium px-8 py-4 rounded-none tracking-wide transition-all duration-300 hover:bg-white/10 text-sm flex items-center justify-center gap-2"
            >
              See How It Works
            </button>
          </div>

          <div className="mt-14 flex items-center gap-8 animate-fade-up stagger-4">
            <div className="text-center">
              <div className="font-serif text-2xl text-white font-semibold">10,000+</div>
              <div className="font-sans text-xs text-white/50 mt-1 tracking-wide uppercase">Gifts Delivered</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <div className="font-serif text-2xl text-white font-semibold">$2B+</div>
              <div className="font-sans text-xs text-white/50 mt-1 tracking-wide uppercase">Revenue Influenced</div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <div className="font-serif text-2xl text-white font-semibold">97%</div>
              <div className="font-sans text-xs text-white/50 mt-1 tracking-wide uppercase">Client Retention</div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleSeeHow}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-gold-light transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <span className="font-sans text-xs tracking-widest2 uppercase">Discover</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
}
