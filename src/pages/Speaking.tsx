import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import PageFinalCTA from '../components/PageFinalCTA';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Mic, Users, TrendingUp, Heart, Award, Zap } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const speakers = [
  {
    name: 'Sara Hardwick Grintz',
    title: 'CEO, Giftology Group',
    bio: 'Sara brings John Ruhlin\'s relationship philosophy into a modern, actionable framework for enterprise audiences. Her talks combine emotional resonance with hard-hitting ROI data that moves executives to act.',
    topics: ['Relationship Revenue Systems', 'Culture-Driven Retention', 'Referral Architecture for Growth'],
    credentials: ['Fortune 500 conference keynotes', 'Private equity leadership retreats', 'Enterprise sales kickoffs'],
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp',
  },
  {
    name: 'Rod Neuenschwander',
    title: 'Chief Relationship Officer',
    bio: 'Rod delivers transformational sessions on leadership through generosity — built on decades inside Giftology\'s most complex enterprise relationships. His workshop-style keynotes leave audiences with a 30-day action plan.',
    topics: ['Leadership Through Generosity', 'Referral Ecosystem Design', 'Crisis to Clarity Leadership'],
    credentials: ['Executive offsites and C-suite workshops', 'Financial services leadership conferences', 'PE portfolio operating team summits'],
    image: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800&fm=webp',
  },
];

const talks = [
  { icon: <TrendingUp size={20} />, title: 'Relationship Revenue Systems', duration: '45–60 min', desc: 'How elite organizations turn their existing relationships into their most powerful growth channel.' },
  { icon: <Heart size={20} />, title: 'Retention Through Radical Generosity', duration: '45 min', desc: 'Why clients leave, what stops them, and the exact gifting and recognition system that creates loyalty that lasts.' },
  { icon: <Users size={20} />, title: 'Referral Ecosystem Design', duration: '60–90 min', desc: 'A blueprint for building a proactive referral engine from within your happiest client relationships.' },
  { icon: <Award size={20} />, title: 'Culture & Employee Loyalty', duration: '45 min', desc: 'How strategic internal gifting and recognition transforms team advocacy, tenure, and performance.' },
  { icon: <Zap size={20} />, title: 'Leadership Through Generosity', duration: '60 min', desc: 'The leadership philosophy that built Giftology — and how it applies to your team, culture, and growth.' },
  { icon: <Mic size={20} />, title: 'Crisis to Clarity Leadership', duration: '45 min', desc: 'How relationship capital becomes the most critical strategic asset when markets shift and trust is tested.' },
];

const outcomes = [
  { stat: '3×', label: 'Referral Increase', desc: 'Average referral lift reported by attendees within 90 days' },
  { stat: '40%', label: 'Loyalty Lift', desc: 'Improvement in client satisfaction scores post-implementation' },
  { stat: '2×', label: 'Culture Score', desc: 'Employee engagement score improvement in culture-focused sessions' },
  { stat: '89%', label: 'Action Rate', desc: 'Attendees who report taking immediate relationship action post-session' },
];

const formats = [
  { label: 'Keynote', time: '45–60 minutes', ideal: 'Conferences, sales kickoffs, leadership summits' },
  { label: 'Workshop', time: '2–4 hours', ideal: 'Team offsites, executive retreats, strategy days' },
  { label: 'Executive Retreat', time: 'Full day', ideal: 'C-suite alignment, culture transformation, PE portfolio teams' },
  { label: 'Virtual Training', time: 'Flexible', ideal: 'Distributed teams, digital events, ongoing training programs' },
];

export default function Speaking() {
  const { ref, visible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <PageLayout
      title="Speaking"
      description="Book a Giftology speaker for your conference, leadership retreat, or enterprise event. Sara Hardwick Grintz and Rod Neuenschwander deliver transformational keynotes on relationship-driven growth."
    >
      <PageHero
        label="Speaking & Keynotes"
        headline="Speakers Who Turn Relationships Into Revenue"
        subheadline="Bring Giftology's relationship-first frameworks to your leadership team, conference, private equity portfolio, or enterprise sales organization."
        primaryCTA="Book a Speaker Strategy Call"
        secondaryCTA="See Signature Talks"
        onSecondaryCTA={() => document.getElementById('talks')?.scrollIntoView({ behavior: 'smooth' })}
        image="https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1800&fm=webp"
        imageAlt="Speaker on stage"
      />

      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-divider mx-auto" />
            </div>
            <span className="section-label block mb-4">Featured Speakers</span>
            <h2 className="section-heading text-3xl md:text-4xl">
              Voices that move leaders to act
            </h2>
          </div>
          <div ref={ref} className="grid lg:grid-cols-2 gap-12">
            {speakers.map((speaker, i) => (
              <div key={i} className={`animate-on-scroll stagger-${i + 1} ${visible ? 'visible' : ''} grid sm:grid-cols-2 gap-6`}>
                <div className="relative overflow-hidden">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-80 sm:h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent p-4">
                    <p className="font-serif text-white text-lg">{speaker.name}</p>
                    <p className="font-sans text-gold text-xs">{speaker.title}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="font-sans text-sm text-text-muted leading-relaxed mb-5">{speaker.bio}</p>
                  <div className="mb-4">
                    <p className="font-sans text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">Signature Topics</p>
                    <ul className="space-y-1">
                      {speaker.topics.map((t, j) => (
                        <li key={j} className="flex items-center gap-2 font-sans text-xs text-charcoal-soft">
                          <span className="w-1 h-1 bg-gold rounded-full" />{t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-sans text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">Ideal For</p>
                    <ul className="space-y-1">
                      {speaker.credentials.map((c, j) => (
                        <li key={j} className="flex items-center gap-2 font-sans text-xs text-text-muted">
                          <span className="w-1 h-1 bg-cream-border rounded-full" />{c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="talks" className="py-20 lg:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-divider mx-auto" />
            </div>
            <span className="section-label text-gold block mb-4">Signature Talks</span>
            <h2 className="font-serif text-white text-3xl md:text-4xl">
              Every talk is built around one outcome: measurable relationship growth
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {talks.map((talk, i) => (
              <div key={i} className="border border-white/10 p-6 bg-white/[0.03] hover:bg-white/[0.06] transition-colors group">
                <div className="w-10 h-10 bg-gold/20 flex items-center justify-center text-gold mb-4 group-hover:bg-gold group-hover:text-white transition-colors">
                  {talk.icon}
                </div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-white text-base">{talk.title}</h3>
                </div>
                <p className="font-sans text-xs text-gold/70 mb-3 tracking-wide">{talk.duration}</p>
                <p className="font-sans text-white/50 text-sm leading-relaxed">{talk.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button
              onClick={() => { trackEvent('cta_click_audit'); navigate('/contact'); }}
              className="btn-primary text-sm flex items-center gap-2 mx-auto"
            >
              Book a Speaker <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-label block mb-4">Audience Outcomes</span>
            <h2 className="section-heading text-3xl md:text-4xl">What your audience leaves with</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {outcomes.map((o, i) => (
              <div key={i} className="card-premium text-center">
                <div className="font-serif text-4xl text-gold font-bold mb-1">{o.stat}</div>
                <div className="font-sans text-sm font-semibold text-charcoal mb-2">{o.label}</div>
                <p className="font-sans text-xs text-text-muted leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-10">
            <span className="section-label block mb-4">Booking Formats</span>
            <h2 className="section-heading text-2xl md:text-3xl">Flexible formats for every event type</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {formats.map((f, i) => (
              <div key={i} className="bg-white border border-cream-border p-6 text-center hover:shadow-lg transition-shadow">
                <h3 className="font-serif text-lg text-charcoal mb-1">{f.label}</h3>
                <p className="font-sans text-xs text-gold font-medium mb-3">{f.time}</p>
                <p className="font-sans text-xs text-text-muted leading-relaxed">{f.ideal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageFinalCTA
        headline="Bring a relationship growth keynote to your next event."
        subheadline="Contact our team to check availability, discuss your audience, and design a custom speaker experience that drives measurable change."
        buttonText="Book a Speaker Strategy Call"
      />
    </PageLayout>
  );
}
