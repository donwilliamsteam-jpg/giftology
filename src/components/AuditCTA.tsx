import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CheckCircle2, ArrowRight, Calendar } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const benefits = [
  'Referral leak analysis — discover where introductions stop cold',
  'Retention blind spots — identify the relationships at highest churn risk',
  'Gifting ROI opportunities — find your highest-leverage touchpoints',
  'Leadership relationship systems — build a cadence your team can execute',
];

export default function AuditCTA() {
  const { ref, visible } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', revenue: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    trackEvent('cta_click_audit', { form });

    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <section id="audit" className="py-24 lg:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''}`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider" />
              <span className="section-label">Relationship Revenue Audit</span>
            </div>

            <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
              Find the hidden revenue already inside your relationships
            </h2>

            <p className="font-sans text-base text-text-muted leading-relaxed mb-10">
              In a focused 45-minute strategy call, our team will map your current relationship ecosystem and identify specific, actionable opportunities to turn existing relationships into measurable revenue.
            </p>

            <div className="space-y-4 mb-10">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-sm text-charcoal-soft leading-relaxed">{b}</span>
                </div>
              ))}
            </div>

            <div className="bg-white border border-cream-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar size={18} className="text-gold" />
                <span className="font-sans text-sm font-medium text-charcoal">What to expect</span>
              </div>
              <ul className="space-y-2">
                {[
                  '45-minute focused strategy session',
                  'Custom relationship gap analysis',
                  'Prioritized action plan for immediate ROI',
                  'No obligation, no hard sell',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 font-sans text-xs text-text-muted">
                    <span className="w-1 h-1 bg-gold rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`animate-on-scroll stagger-1 ${visible ? 'visible' : ''}`}>
            {submitted ? (
              <div className="bg-white border border-cream-border p-10 text-center">
                <div className="w-14 h-14 bg-gold-pale flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={28} className="text-gold" />
                </div>
                <h3 className="font-serif text-2xl text-charcoal mb-3">You're confirmed.</h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  A member of our team will reach out within one business day to schedule your Relationship Revenue Audit. Check your inbox.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-cream-border p-8 lg:p-10">
                <h3 className="font-serif text-2xl text-charcoal mb-2">Book a Relationship Revenue Audit</h3>
                <p className="font-sans text-xs text-text-muted mb-8 leading-relaxed">
                  Reserved for companies serious about relationship-driven growth.
                </p>

                <div className="space-y-5">
                  <div>
                    <label className="font-sans text-xs font-medium text-charcoal uppercase tracking-wider block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-cream-border px-4 py-3 font-sans text-sm text-charcoal bg-cream focus:outline-none focus:border-gold transition-colors"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-xs font-medium text-charcoal uppercase tracking-wider block mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-cream-border px-4 py-3 font-sans text-sm text-charcoal bg-cream focus:outline-none focus:border-gold transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-xs font-medium text-charcoal uppercase tracking-wider block mb-1.5">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full border border-cream-border px-4 py-3 font-sans text-sm text-charcoal bg-cream focus:outline-none focus:border-gold transition-colors"
                      placeholder="Your company"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-xs font-medium text-charcoal uppercase tracking-wider block mb-1.5">
                      Annual Revenue
                    </label>
                    <select
                      value={form.revenue}
                      onChange={(e) => setForm({ ...form, revenue: e.target.value })}
                      className="w-full border border-cream-border px-4 py-3 font-sans text-sm text-charcoal bg-cream focus:outline-none focus:border-gold transition-colors appearance-none"
                    >
                      <option value="">Select revenue range</option>
                      <option>$1M – $5M</option>
                      <option>$5M – $25M</option>
                      <option>$25M – $100M</option>
                      <option>$100M+</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Submitting...' : (
                      <>
                        Book a Call
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <p className="font-sans text-xs text-text-muted text-center">
                    We respect your privacy. No spam, ever.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
