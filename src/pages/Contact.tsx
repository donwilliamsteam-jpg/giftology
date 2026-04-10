import { useState } from 'react';
import PageLayout from '../components/PageLayout';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CheckCircle2, ArrowRight, Calendar, Users, TrendingUp, Heart, BarChart3, Shield, Star } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const benefits = [
  { icon: <TrendingUp size={16} />, text: 'Uncover referral blind spots and leaks in your pipeline' },
  { icon: <Heart size={16} />, text: 'Increase client retention by identifying at-risk relationships' },
  { icon: <BarChart3 size={16} />, text: 'Strengthen leadership gifting systems for executive teams' },
  { icon: <Users size={16} />, text: 'Improve employee advocacy and internal culture signals' },
  { icon: <Shield size={16} />, text: 'Build repeatable relationship processes that scale' },
];

const initialForm = {
  name: '',
  email: '',
  company: '',
  companySize: '',
  revenue: '',
  referralDependency: '',
  teamSize: '',
  challenge: '',
  desiredOutcome: '',
  speakingInterest: '',
  message: '',
};

const calDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const calDates = [
  [null, null, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24, 25, 26],
  [27, 28, 29, 30, null, null, null],
];
const times = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

export default function Contact() {
  const { ref, visible } = useScrollAnimation();
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'calendar' | 'form'>('calendar');

  const handleChange = (field: keyof typeof initialForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    trackEvent('cta_click_audit', { form, selectedDate, selectedTime });
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1400);
  };

  return (
    <PageLayout
      title="Book a Relationship Revenue Audit"
      description="Book a free 45-minute Relationship Revenue Audit with the Giftology team. Uncover referral leaks, retention blind spots, and your fastest path to relationship-driven growth."
    >
      <section className="relative bg-charcoal pt-20 pb-0 min-h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.07]"
          style={{ backgroundImage: `url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1800&fm=webp')` }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center pt-16 pb-12">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="gold-divider mx-auto" />
            </div>
            <span className="font-sans font-medium text-xs tracking-widest2 uppercase text-gold-light block mb-5">
              Relationship Revenue Audit
            </span>
            <h1 className="font-serif text-white text-4xl md:text-5xl lg:text-[3.25rem] leading-tight mb-5 text-balance">
              Find the Revenue Already Hidden<br className="hidden lg:block" /> in Your Relationships
            </h1>
            <p className="font-sans text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
              In one strategy session, we'll identify referral leaks, retention blind spots, gifting ROI opportunities, and the fastest path to relationship-driven growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 pb-20">
            <div className="lg:col-span-2 space-y-6">
              <div className="border border-white/10 p-6 bg-white/[0.04]">
                <div className="flex items-center gap-2 mb-5">
                  <Calendar size={16} className="text-gold" />
                  <span className="font-sans text-xs font-semibold text-white uppercase tracking-wider">What you'll walk away with</span>
                </div>
                <div className="space-y-4">
                  {benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="text-gold mt-0.5 flex-shrink-0">{b.icon}</div>
                      <span className="font-sans text-sm text-white/70 leading-relaxed">{b.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 bg-white/[0.03] p-5">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="font-serif text-white/80 text-sm italic leading-relaxed mb-3">
                  "The audit alone was worth 10× what the engagement cost us. They identified $800K in referral revenue we were leaving on the table every year."
                </p>
                <span className="font-sans text-xs text-white/40">— President, National Insurance Firm</span>
              </div>

              <div className="border border-white/10 bg-white/[0.03] p-5">
                <img
                  src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600&fm=webp"
                  alt="Giftology team"
                  className="w-full h-36 object-cover mb-4 opacity-80"
                  loading="lazy"
                />
                <p className="font-sans text-xs text-white/50 text-center leading-relaxed">
                  This is not a sales pitch. This is a strategic revenue audit focused on relationship ROI.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              {submitted ? (
                <div className="border border-white/10 bg-white/[0.04] p-10 text-center">
                  <CheckCircle2 size={40} className="text-gold mx-auto mb-5" />
                  <h3 className="font-serif text-white text-2xl mb-3">You're confirmed.</h3>
                  <p className="font-sans text-white/60 text-sm leading-relaxed max-w-sm mx-auto">
                    A Giftology strategist will reach out within one business day to confirm your session. Check your inbox for a preparation guide.
                  </p>
                  <p className="font-sans text-xs text-white/30 mt-5">
                    Selected: April {selectedDate}, 2026 · {selectedTime}
                  </p>
                </div>
              ) : (
                <div className="border border-white/10 bg-white/[0.04]">
                  <div className="flex border-b border-white/10">
                    {(['calendar', 'form'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-4 font-sans text-xs font-medium uppercase tracking-wider transition-colors ${
                          activeTab === tab
                            ? 'text-gold border-b-2 border-gold'
                            : 'text-white/40 hover:text-white/70'
                        }`}
                      >
                        {tab === 'calendar' ? 'Select a Time' : 'Tell Us About Your Business'}
                      </button>
                    ))}
                  </div>

                  {activeTab === 'calendar' ? (
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-serif text-white text-lg">April 2026</h3>
                        <div className="flex items-center gap-2">
                          <button className="w-7 h-7 border border-white/20 text-white/50 hover:border-gold hover:text-gold flex items-center justify-center text-xs transition-colors">‹</button>
                          <button className="w-7 h-7 border border-white/20 text-white/50 hover:border-gold hover:text-gold flex items-center justify-center text-xs transition-colors">›</button>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1 mb-2">
                        {calDays.map((d) => (
                          <div key={d} className="text-center font-sans text-xs text-white/30 py-1">{d}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1 mb-6">
                        {calDates.flat().map((date, i) => (
                          <button
                            key={i}
                            disabled={!date || [1, 7, 13, 19, 25].includes(date!)}
                            onClick={() => date && setSelectedDate(date)}
                            className={`h-9 font-sans text-sm rounded-none transition-all ${
                              !date ? 'invisible' :
                              [1, 7, 13, 19, 25].includes(date!) ? 'text-white/20 cursor-not-allowed' :
                              selectedDate === date ? 'bg-gold text-white font-medium' :
                              'text-white/70 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {date}
                          </button>
                        ))}
                      </div>
                      {selectedDate && (
                        <>
                          <p className="font-sans text-xs text-white/50 mb-3 uppercase tracking-wide">Available times · April {selectedDate}</p>
                          <div className="grid grid-cols-2 gap-2 mb-6">
                            {times.map((t) => (
                              <button
                                key={t}
                                onClick={() => setSelectedTime(t)}
                                className={`py-2.5 font-sans text-sm border transition-all ${
                                  selectedTime === t
                                    ? 'border-gold bg-gold text-white'
                                    : 'border-white/20 text-white/60 hover:border-gold/50 hover:text-white'
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                          {selectedTime && (
                            <button
                              onClick={() => setActiveTab('form')}
                              className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
                            >
                              Continue — Tell Us About Your Business
                              <ArrowRight size={15} />
                            </button>
                          )}
                        </>
                      )}
                      {!selectedDate && (
                        <p className="font-sans text-xs text-white/30 text-center mt-4">Select a date above to see available times</p>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="p-6 lg:p-8">
                      {selectedDate && selectedTime && (
                        <div className="flex items-center gap-2 bg-gold/20 border border-gold/30 px-4 py-2.5 mb-6">
                          <Calendar size={14} className="text-gold" />
                          <span className="font-sans text-xs text-gold">April {selectedDate}, 2026 · {selectedTime}</span>
                        </div>
                      )}
                      <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''} space-y-5`}>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Field label="Full Name *" value={form.name} onChange={(v) => handleChange('name', v)} placeholder="Your full name" required />
                          <Field label="Business Email *" value={form.email} onChange={(v) => handleChange('email', v)} placeholder="you@company.com" type="email" required />
                        </div>
                        <Field label="Company *" value={form.company} onChange={(v) => handleChange('company', v)} placeholder="Company name" required />

                        <div className="grid sm:grid-cols-2 gap-4">
                          <SelectField label="Company Size" value={form.companySize} onChange={(v) => handleChange('companySize', v)}
                            options={['1–10 employees', '11–50', '51–250', '251–1,000', '1,000+']} />
                          <SelectField label="Annual Revenue" value={form.revenue} onChange={(v) => handleChange('revenue', v)}
                            options={['Under $1M', '$1M–$5M', '$5M–$25M', '$25M–$100M', '$100M+']} />
                        </div>

                        <SelectField label="How dependent is your growth on referrals?" value={form.referralDependency} onChange={(v) => handleChange('referralDependency', v)}
                          options={['Not at all', 'Somewhat — we get occasional referrals', 'Significantly — referrals are a key channel', 'Critically — referrals are our primary growth driver']} />

                        <SelectField label="Revenue-generating team size" value={form.teamSize} onChange={(v) => handleChange('teamSize', v)}
                          options={['Just me', '2–5', '6–20', '21–100', '100+']} />

                        <SelectField label="Biggest growth challenge right now" value={form.challenge} onChange={(v) => handleChange('challenge', v)}
                          options={['Low referral rate from existing clients', 'High client churn / poor retention', 'Weak employee culture or advocacy', 'Inconsistent gifting / no system', 'Scaling relationships across a large team']} />

                        <SelectField label="Desired outcome from this engagement" value={form.desiredOutcome} onChange={(v) => handleChange('desiredOutcome', v)}
                          options={['Increase referral volume', 'Improve client retention / reduce churn', 'Build an employee recognition program', 'Design a strategic gifting system', 'All of the above']} />

                        <SelectField label="Are you interested in keynote speaking / events?" value={form.speakingInterest} onChange={(v) => handleChange('speakingInterest', v)}
                          options={['No', 'Possibly — tell me more', 'Yes — we have an upcoming event', 'Yes — planning for next quarter']} />

                        <div>
                          <label className="font-sans text-xs font-medium text-white/60 uppercase tracking-wider block mb-1.5">Anything else we should know?</label>
                          <textarea
                            value={form.message}
                            onChange={(e) => handleChange('message', e.target.value)}
                            rows={3}
                            className="w-full border border-white/20 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold transition-colors resize-none"
                            placeholder="Context, goals, timing, or anything else..."
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={loading}
                          className="btn-primary w-full flex items-center justify-center gap-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {loading ? 'Confirming your session...' : (
                            <> Book My Relationship Revenue Audit <ArrowRight size={15} /> </>
                          )}
                        </button>

                        <p className="font-sans text-xs text-white/30 text-center">
                          This is not a sales pitch. This is a strategic revenue audit focused on relationship ROI.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

function Field({
  label, value, onChange, placeholder, type = 'text', required = false
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="font-sans text-xs font-medium text-white/60 uppercase tracking-wider block mb-1.5">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-white/20 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold transition-colors"
        placeholder={placeholder}
      />
    </div>
  );
}

function SelectField({
  label, value, onChange, options
}: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  return (
    <div>
      <label className="font-sans text-xs font-medium text-white/60 uppercase tracking-wider block mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-white/20 bg-charcoal px-4 py-3 font-sans text-sm text-white/70 focus:outline-none focus:border-gold transition-colors appearance-none"
      >
        <option value="">Select...</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
