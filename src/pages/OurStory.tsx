import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import PageFinalCTA from '../components/PageFinalCTA';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Quote, Zap, TrendingUp, Users, Heart, BarChart3 } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const evolution = [
  { icon: <Heart size={18} />, label: 'Strategic Gifting', desc: 'Curated, intentional gift campaigns that create emotional loyalty money can\'t buy.' },
  { icon: <Users size={18} />, label: 'Referral Activation', desc: 'Systems that convert satisfied clients into a proactive, organic referral engine.' },
  { icon: <TrendingUp size={18} />, label: 'Retention Architecture', desc: 'Structured relationship touchpoints that reduce churn and deepen client tenure.' },
  { icon: <BarChart3 size={18} />, label: 'Relationship OS™', desc: 'A scalable operating system that embeds relationship strategy into your org at every level.' },
];

export default function OurStory() {
  const { ref, visible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <PageLayout
      title="Our Story"
      description="The origin story of Giftology — from John Ruhlin's philosophy of radical generosity to a world-class relationship growth system trusted by leaders worldwide."
    >
      <PageHero
        label="Our Story"
        headline="The Relationship Philosophy That Built a Movement"
        subheadline="What began as intentional generosity became one of the most trusted relationship growth systems in business."
        image="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=1800&fm=webp"
        imageAlt="John Ruhlin speaking on stage"
      />

      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''}`}>
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-divider" />
                <span className="section-label">The Origin</span>
              </div>
              <h2 className="section-heading text-3xl md:text-4xl mb-6">From an Ohio Farm to the World Stage</h2>
              <div className="space-y-4 text-charcoal-soft font-sans text-base leading-relaxed">
                <p>John Ruhlin didn't grow up with a playbook for business. He grew up on a farm in Ohio where hard work, loyalty, and treating people well weren't strategies — they were values. That foundation shaped everything.</p>
                <p>As a young man selling Cutco cutlery, John discovered something that changed his trajectory: the salespeople winning the most weren't the most talented — they were the most <em className="text-charcoal font-medium not-italic">relational</em>. By focusing obsessively on the people in his life, John became Cutco's #1 salesperson out of 1.5 million reps in the company's history.</p>
                <p>The principle was simple and radical at the same time: when you make people feel genuinely valued, they don't just do business with you — they champion you. They refer you. They stay with you. They become advocates you couldn't manufacture with any marketing budget.</p>
              </div>
            </div>
            <div className={`animate-on-scroll stagger-1 ${visible ? 'visible' : ''} relative`}>
              <img
                src="https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=900&fm=webp"
                alt="John Ruhlin's relationship philosophy"
                className="w-full h-[460px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-5 -left-5 bg-gold px-6 py-4 hidden lg:block">
                <p className="font-serif text-white text-sm font-semibold">#1 of 1.5M</p>
                <p className="font-sans text-white/70 text-xs">Cutco reps worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-charcoal">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <Quote size={36} className="text-gold mx-auto mb-8 opacity-60" />
          <blockquote className="font-serif text-white text-2xl md:text-3xl lg:text-4xl leading-tight italic mb-8 text-balance">
            "The gift was never the point. The gift was just the most tangible expression of something far more rare: the decision to make another human being feel genuinely seen and valued."
          </blockquote>
          <div className="gold-divider mx-auto mb-5" />
          <p className="font-sans text-gold-light text-sm tracking-wide">— John Ruhlin, Founder, Giftology</p>
          <p className="font-sans text-white/50 text-sm mt-6 max-w-xl mx-auto leading-relaxed">
            This was the realization that turned a gifting philosophy into a business framework — and eventually into a relationship growth system used by some of the world's most respected organizations.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="gold-divider mx-auto" />
            </div>
            <span className="section-label block mb-4">The Evolution</span>
            <h2 className="section-heading text-3xl md:text-4xl max-w-2xl mx-auto">
              From philosophy to a full relationship operating system
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {evolution.map((item, i) => (
              <div key={i} className="card-premium text-center">
                <div className="w-10 h-10 bg-gold-pale flex items-center justify-center text-gold mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg text-charcoal mb-3">{item.label}</h3>
                <p className="font-sans text-xs text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=900&fm=webp"
                alt="Giftology team"
                className="w-full h-[440px] object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-divider" />
                <span className="section-label">Legacy Stewardship</span>
              </div>
              <h2 className="section-heading text-3xl md:text-4xl mb-6">The movement continues</h2>
              <div className="space-y-4 font-sans text-base text-charcoal-soft leading-relaxed">
                <p>John's passing left a void that no one in the relationship space had words for. But it also left something rare: a team, a methodology, and a mission that was already bigger than any one person.</p>
                <p>Today, led by Lindsay Ruhlin, Rod Neuenschwander, and the leadership team John built, Giftology continues its work with the same depth, precision, and generosity that defined John's life and career.</p>
                <p>We carry the responsibility of that legacy seriously. Every engagement, every strategy call, every gifted moment we create is an act of stewardship — honoring the belief that relationships, treated with intention, change everything.</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <button
                  onClick={() => { trackEvent('cta_click_audit'); navigate('/contact'); }}
                  className="btn-primary text-sm flex items-center gap-2"
                >
                  Meet the Team <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gold-pale border-y border-cream-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <Zap size={18} className="text-gold" />
            <span className="section-label">Why This Matters Now</span>
          </div>
          <h2 className="section-heading text-3xl md:text-4xl mb-6">
            Relationships are the last unfair advantage
          </h2>
          <div className="space-y-4 font-sans text-base text-charcoal-soft leading-relaxed max-w-3xl mx-auto">
            <p>AI is writing your emails. Automation is running your follow-up sequences. Every competitor has the same tools you do. The noise has never been louder — and that's exactly why human connection has never been more valuable.</p>
            <p>In a world where everything can be automated, the one thing that can't is a genuine relationship. The leaders, firms, and companies who invest in radical generosity right now will own the relationships their competitors can't touch.</p>
            <p className="font-medium text-charcoal">This is not a soft strategy. This is the highest-ROI growth channel available to you — and most of your competitors have no idea.</p>
          </div>
          <button
            onClick={() => { trackEvent('cta_click_audit'); navigate('/contact'); }}
            className="btn-primary text-sm flex items-center gap-2 mx-auto mt-10"
          >
            Find the Revenue Hidden in Your Relationships <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <PageFinalCTA
        headline="Find the revenue already hidden inside your relationships."
        subheadline="One conversation with our team will map your relationship gaps, referral leaks, and the fastest path to measurable growth."
        buttonText="Book a Relationship Revenue Audit"
      />
    </PageLayout>
  );
}
