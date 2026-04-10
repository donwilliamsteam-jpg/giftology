import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    quote: "Implementing Giftology's relationship system transformed our client experience. We went from chasing renewals to clients calling us proactively. Our retention rate hit an all-time high and referrals became our number one lead source.",
    name: 'Robert K.',
    title: 'CEO, Financial Advisory Group',
    stars: 5,
  },
  {
    quote: "We were skeptical about strategic gifting. Within 90 days of deploying their referral activation program, we had 11 new qualified introductions from existing clients alone. The ROI was undeniable and immediate.",
    name: 'Sarah M.',
    title: 'VP of Sales, Enterprise SaaS',
    stars: 5,
  },
  {
    quote: "John's philosophy didn't just change how we gift — it changed how we think about every client relationship. The Giftology team built us a relationship operating system we actually use, that our team loves, and that our clients remember.",
    name: 'James T.',
    title: 'Managing Partner, Private Equity',
    stars: 5,
  },
  {
    quote: "We used to treat appreciation as an afterthought. Now it's a core revenue strategy. Our employee advocacy scores doubled in one quarter, and our best clients refer us constantly. This isn't just gifting — it's a competitive advantage.",
    name: 'Laura D.',
    title: 'Chief People Officer, Tech Company',
    stars: 5,
  },
  {
    quote: "The Giftology team helped us identify $800K in referral revenue we were leaving on the table every year. The audit alone was worth 10× what the engagement cost us. Working with them is one of the best investments we've made.",
    name: 'Michael R.',
    title: 'President, National Insurance Firm',
    stars: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const { ref, visible } = useScrollAnimation();

  const navigate = useCallback((dir: 1 | -1) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
      setAnimating(false);
    }, 200);
  }, [animating]);

  useEffect(() => {
    const timer = setInterval(() => navigate(1), 6000);
    return () => clearInterval(timer);
  }, [navigate]);

  const t = testimonials[current];

  return (
    <section className="py-24 lg:py-32 bg-charcoal">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''} text-center mb-14`}>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-divider mx-auto" />
          </div>
          <span className="section-label text-gold">What Leaders Say</span>
        </div>

        <div className={`text-center transition-opacity duration-200 ${animating ? 'opacity-0' : 'opacity-100'}`}>
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: t.stars }).map((_, i) => (
              <Star key={i} size={16} className="text-gold fill-gold" />
            ))}
          </div>

          <blockquote className="font-serif text-white text-xl lg:text-2xl leading-relaxed italic mb-8 text-balance">
            "{t.quote}"
          </blockquote>

          <div className="flex flex-col items-center gap-1">
            <span className="font-sans font-semibold text-white text-sm tracking-wide">{t.name}</span>
            <span className="font-sans text-text-muted text-xs tracking-wide">{t.title}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 border border-white/20 text-white/60 hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-gold w-6' : 'bg-white/30'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => navigate(1)}
            className="w-10 h-10 border border-white/20 text-white/60 hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
