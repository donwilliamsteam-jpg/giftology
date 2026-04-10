import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Gift, Users, BarChart3 } from 'lucide-react';

const methods = [
  {
    number: '01',
    icon: <Gift size={24} />,
    title: 'Strategic Gifting',
    tagline: 'Make them feel like the only client in the world.',
    outcomes: [
      'Memorable touchpoints that deepen relationships',
      'Custom-curated gifts that reflect genuine thought',
      'Moments that generate organic referrals and word-of-mouth',
      'Differentiation competitors cannot replicate',
    ],
    image: 'https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp',
  },
  {
    number: '02',
    icon: <Users size={24} />,
    title: 'Referral Activation',
    tagline: 'Turn satisfied clients into a referral engine.',
    outcomes: [
      'Structured referral programs that run on autopilot',
      'Relationship triggers that prompt introductions naturally',
      'Scripts and systems your team can deploy immediately',
      'Measurable referral velocity and source tracking',
    ],
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp',
  },
  {
    number: '03',
    icon: <BarChart3 size={24} />,
    title: 'Relationship Operating System™',
    tagline: 'Build relationships at scale without losing the human touch.',
    outcomes: [
      'CRM-integrated relationship management workflows',
      'Executive relationship calendars and milestones',
      'Employee recognition and culture gifting programs',
      'Quarterly relationship ROI reporting and optimization',
    ],
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp',
  },
];

export default function Method() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="method" className="py-24 lg:py-32 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''} mb-16`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="gold-divider" />
            <span className="section-label text-gold">The Giftology Method</span>
          </div>
          <h2 className="font-serif text-white text-3xl md:text-4xl lg:text-5xl leading-tight max-w-2xl">
            Three pillars. One relationship system that compounds over time.
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {methods.map((m, i) => (
            <div
              key={i}
              className={`animate-on-scroll stagger-${i + 1} ${visible ? 'visible' : ''} group`}
            >
              <div className="relative overflow-hidden mb-6">
                <img
                  src={m.image}
                  alt={m.title}
                  className="w-full h-52 object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 bg-gold flex items-center justify-center text-white">
                  {m.icon}
                </div>
                <span className="absolute bottom-4 right-4 font-serif text-4xl text-white/20 font-bold">
                  {m.number}
                </span>
              </div>

              <div className="border border-white/10 p-6 bg-white/[0.03]">
                <h3 className="font-serif text-white text-xl mb-2">{m.title}</h3>
                <p className="font-sans text-gold text-sm italic mb-5">{m.tagline}</p>
                <ul className="space-y-2.5">
                  {m.outcomes.map((outcome, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <span className="w-1 h-1 bg-gold rounded-full mt-2 flex-shrink-0" />
                      <span className="font-sans text-white/60 text-sm leading-relaxed">{outcome}</span>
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
