import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { TrendingUp, Award, Users, Heart } from 'lucide-react';

const cases = [
  {
    category: 'Sports & Entertainment',
    company: 'Chicago Cubs',
    metric: '3× renewal rate',
    stat: '94%',
    statLabel: 'Suite holder retention',
    description: 'The Cubs deployed Giftology\'s relationship system to transform their premium suite program. Strategic gifting campaigns created emotional loyalty that price negotiations could never erode.',
    outcomes: ['3× improvement in suite renewal rates', 'Corporate partner referral increase of 40%', 'Measurable brand affinity scores rose across all tiers'],
    icon: <Award size={18} />,
    image: 'https://images.pexels.com/photos/1616428/pexels-photo-1616428.jpeg?auto=compress&cs=tinysrgb&w=900&fm=webp',
  },
  {
    category: 'Financial Services',
    company: 'Private Equity Firm',
    metric: '$12M in new AUM',
    stat: '6×',
    statLabel: 'Referral lift in 90 days',
    description: 'A Midwest private equity firm implemented the Relationship Operating System™ across their portfolio company network. The result was a pipeline of warm introductions from within their own relationship graph.',
    outcomes: ['6× increase in qualified referrals within 90 days', '$12M in new assets under management attributed directly', 'Executive relationship satisfaction scores increased 38%'],
    icon: <TrendingUp size={18} />,
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900&fm=webp',
  },
  {
    category: 'Enterprise Sales',
    company: 'B2B Technology Leader',
    metric: '43% better retention',
    stat: '43%',
    statLabel: 'Improvement in client retention',
    description: 'An enterprise SaaS company with $50M+ ARR integrated strategic gifting into their customer success playbook. Churn dropped significantly while NPS scores reached all-time highs.',
    outcomes: ['43% reduction in client churn year-over-year', 'NPS scores improved from 32 to 71', 'Upsell revenue increased by $2.1M in first year'],
    icon: <TrendingUp size={18} />,
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=900&fm=webp',
  },
  {
    category: 'Leadership & Culture',
    company: 'Executive Team Program',
    metric: '89% engagement score',
    stat: '89%',
    statLabel: 'Employee engagement post-program',
    description: 'A leadership team of 120 executives implemented Giftology\'s employee recognition system. The shift from transactional to relational culture drove measurable increases in engagement, advocacy, and tenure.',
    outcomes: ['Employee engagement score rose to 89% (from 61%)', 'Average employee tenure increased by 1.4 years', '3× increase in internal referrals for open positions'],
    icon: <Users size={18} />,
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=900&fm=webp',
  },
];

export default function CaseStudies() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="case-studies" className="py-24 lg:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''} mb-16`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="gold-divider" />
            <span className="section-label">Client Results</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl max-w-xl">
              Real relationships. Measurable results.
            </h2>
            <p className="font-sans text-sm text-text-muted max-w-sm leading-relaxed">
              Every engagement starts with a relationship audit. Every outcome is tracked to revenue.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <div
              key={i}
              className={`animate-on-scroll stagger-${i % 2 + 1} ${visible ? 'visible' : ''} bg-white border border-cream-border overflow-hidden group hover:shadow-xl transition-all duration-500`}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.company}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-sans text-xs text-white/70 tracking-widest uppercase bg-gold/80 px-2 py-1">
                    {c.category}
                  </span>
                  <div className="text-right">
                    <div className="font-serif text-white text-2xl font-bold">{c.stat}</div>
                    <div className="font-sans text-white/60 text-xs">{c.statLabel}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 lg:p-8">
                <div className="flex items-center gap-2 text-gold mb-3">
                  {c.icon}
                  <span className="font-sans text-xs tracking-wide font-medium">{c.metric}</span>
                </div>
                <h3 className="font-serif text-xl text-charcoal mb-3">{c.company}</h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed mb-5">{c.description}</p>
                <ul className="space-y-2">
                  {c.outcomes.map((o, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gold rounded-full mt-2 flex-shrink-0" />
                      <span className="font-sans text-xs text-charcoal-soft">{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
