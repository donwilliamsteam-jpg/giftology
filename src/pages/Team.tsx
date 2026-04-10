import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import PageFinalCTA from '../components/PageFinalCTA';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const leadership = [
  {
    name: 'Sara Hardwick Grintz',
    role: 'Chief Executive Officer',
    expertise: ['Relationship Strategy', 'Enterprise Growth', 'Culture Systems'],
    bio: 'Sara brings deep expertise in enterprise relationship strategy and a relentless commitment to client outcomes. As CEO, she ensures Giftology\'s mission remains alive in every engagement.',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp',
  },
  {
    name: 'Kami',
    role: 'Chief Strategy Officer',
    expertise: ['Referral Systems', 'B2B Growth', 'Private Equity'],
    bio: 'Kami architects the strategic frameworks that turn client relationships into measurable revenue — with a specialization in private equity, financial services, and enterprise sales.',
    image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp',
  },
  {
    name: 'Sharlia',
    role: 'VP of Client Success',
    expertise: ['Retention Programs', 'Gifting ROI', 'Client Advocacy'],
    bio: 'Sharlia leads client success with a focus on retention, gifting ROI measurement, and building advocacy programs that turn your happiest clients into your most powerful growth channel.',
    image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp',
  },
];

const teamMembers = [
  {
    name: 'Carissa',
    role: 'Senior Relationship Strategist',
    focus: 'Campaign Design & Fulfillment Systems',
    image: 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=500&fm=webp',
  },
  {
    name: 'Alexis',
    role: 'Gifting Operations Lead',
    focus: 'Vendor Relations & Precision Fulfillment',
    image: 'https://images.pexels.com/photos/3807571/pexels-photo-3807571.jpeg?auto=compress&cs=tinysrgb&w=500&fm=webp',
  },
  {
    name: 'Sharon',
    role: 'Relationship Systems Analyst',
    focus: 'CRM Integration & ROI Tracking',
    image: 'https://images.pexels.com/photos/3931553/pexels-photo-3931553.jpeg?auto=compress&cs=tinysrgb&w=500&fm=webp',
  },
];

const process = [
  { step: '01', label: 'Relationship Revenue Audit', desc: 'We map your current relationship ecosystem and identify gaps, leaks, and opportunities.' },
  { step: '02', label: 'Relationship Blueprint', desc: 'Our team designs a custom gifting, referral, and retention strategy aligned to your business goals.' },
  { step: '03', label: 'Implementation', desc: 'We execute — from gift curation and fulfillment to team training and system integration.' },
  { step: '04', label: 'Measurement & Optimization', desc: 'We track referral velocity, retention lift, and engagement scores — and continuously optimize.' },
  { step: '05', label: 'Scale', desc: 'Once proven, we help you scale the system across your entire organization and leadership team.' },
];

export default function Team() {
  const { ref, visible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <PageLayout
      title="Our Team"
      description="Meet the strategists and relationship architects behind Giftology's world-class client results. Our team helps leaders turn generosity into measurable growth."
    >
      <PageHero
        label="The Team"
        headline="The Team Behind World-Class Relationship Growth"
        subheadline="Meet the strategists, operators, and relationship architects helping leaders turn generosity into measurable growth."
        primaryCTA="Book a Relationship Revenue Audit"
        image="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1800&fm=webp"
        imageAlt="Giftology team"
      />

      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-divider mx-auto" />
            </div>
            <span className="section-label block mb-4">Leadership</span>
            <h2 className="section-heading text-3xl md:text-4xl">
              The architects of your relationship strategy
            </h2>
          </div>
          <div ref={ref} className="grid md:grid-cols-3 gap-8">
            {leadership.map((member, i) => (
              <div key={i} className={`animate-on-scroll stagger-${i + 1} ${visible ? 'visible' : ''} group`}>
                <div className="relative overflow-hidden mb-5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-serif text-xl text-charcoal mb-1">{member.name}</h3>
                <p className="font-sans text-sm text-gold font-medium mb-3">{member.role}</p>
                <p className="font-sans text-sm text-text-muted leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((tag, j) => (
                    <span key={j} className="font-sans text-xs text-charcoal bg-gold-pale px-3 py-1 border border-cream-border">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-10">
            <div className="gold-divider" />
            <span className="section-label">Operations & Execution</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="flex items-center gap-5 bg-white border border-cream-border p-5 hover:shadow-md transition-shadow">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-16 h-16 object-cover flex-shrink-0"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-serif text-lg text-charcoal">{member.name}</h4>
                  <p className="font-sans text-xs text-gold font-medium mb-1">{member.role}</p>
                  <p className="font-sans text-xs text-text-muted">{member.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-divider mx-auto" />
            </div>
            <span className="section-label text-gold block mb-4">Our Process</span>
            <h2 className="font-serif text-white text-3xl md:text-4xl">How we work with clients</h2>
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            {process.map((p, i) => (
              <div key={i} className="text-center border border-white/10 p-6 bg-white/[0.03] hover:bg-white/[0.06] transition-colors">
                <div className="font-serif text-3xl text-gold/30 font-bold mb-3">{p.step}</div>
                <h4 className="font-serif text-white text-sm mb-3 leading-tight">{p.label}</h4>
                <p className="font-sans text-white/50 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button
              onClick={() => { trackEvent('cta_click_audit'); navigate('/contact'); }}
              className="btn-primary text-sm flex items-center gap-2 mx-auto"
            >
              Book Time With Our Team <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gold">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-white text-3xl md:text-4xl mb-5">
            We are not a gifting vendor.
          </h2>
          <p className="font-serif text-white/90 text-2xl md:text-3xl italic mb-8">
            We are a relationship growth partner.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {['Referral Strategy', 'Client Retention', 'Employee Advocacy', 'Gifting Execution', 'Relationship ROI'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-white/70" />
                <span className="font-sans text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageFinalCTA
        headline="Book time with the team that can unlock referrals, loyalty, and retention."
        buttonText="Book a Relationship Revenue Audit"
      />
    </PageLayout>
  );
}
