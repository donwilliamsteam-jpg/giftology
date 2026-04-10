import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { AlertCircle, UserMinus, TrendingDown, Heart } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const problems = [
  {
    icon: <AlertCircle size={22} />,
    title: 'Missed Referrals',
    body: 'Your happiest clients never send anyone your way — not because they don\'t love you, but because no system exists to make it easy or memorable.',
  },
  {
    icon: <UserMinus size={22} />,
    title: 'Poor Retention',
    body: 'Clients leave for competitors offering 10% less — because they never felt genuinely valued. Price becomes the differentiator when relationship isn\'t.',
  },
  {
    icon: <TrendingDown size={22} />,
    title: 'Low Employee Advocacy',
    body: 'Your team is your greatest relationship asset — yet most employees don\'t feel seen, celebrated, or motivated to go above and beyond.',
  },
  {
    icon: <Heart size={22} />,
    title: 'Inconsistent Appreciation',
    body: 'You sporadically send gifts or thank-you notes when you remember. There\'s no strategy, no system, and no measurable return on the gestures you do make.',
  },
];

export default function Problem() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="problem" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="gold-divider" />
            <span className="section-label">The Hidden Revenue Leak</span>
          </div>

          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-6 max-w-3xl">
            Most companies leave millions trapped inside neglected relationships
          </h2>

          <p className="font-sans text-base text-text-muted max-w-xl leading-relaxed mb-16">
            The relationships you already have are your highest-ROI growth channel. Most businesses have no system to activate them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {problems.map((p, i) => (
            <div
              key={i}
              className={`animate-on-scroll stagger-${i + 1} ${visible ? 'visible' : ''} card-premium group`}
            >
              <div className="w-10 h-10 bg-gold-pale flex items-center justify-center mb-5 text-gold">
                {p.icon}
              </div>
              <h3 className="font-serif text-xl text-charcoal mb-3">{p.title}</h3>
              <p className="font-sans text-sm text-text-muted leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className={`animate-on-scroll ${visible ? 'visible' : ''}`}>
          <button
            onClick={() => {
              trackEvent('cta_click_problem');
              document.getElementById('method')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-sans text-sm text-gold hover:text-gold-light font-medium tracking-wide flex items-center gap-2 transition-colors group"
          >
            Fix the relationship leak
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
