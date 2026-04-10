import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    q: 'Who is Giftology designed for?',
    a: 'Giftology is built for founders, CEOs, sales leaders, and enterprise teams where relationships are the primary growth lever. If you rely on referrals, repeat business, or key executive relationships to drive revenue — this is built for you. We work across financial services, private equity, technology, professional services, and luxury brands.',
  },
  {
    q: 'Is there a minimum company size?',
    a: 'We typically engage companies generating $5M+ in annual revenue where relationship-driven growth is a strategic priority. That said, we evaluate each engagement individually. If your business has a significant concentration of high-value relationships that aren\'t being fully activated, we\'d love to talk.',
  },
  {
    q: 'Do you handle gift fulfillment?',
    a: 'Yes — end-to-end. We handle everything from strategy and curation to procurement, personalization, and delivery. Our team manages all logistics so your team can focus entirely on the relationships themselves. We have relationships with premium artisan vendors across dozens of categories.',
  },
  {
    q: 'Can you help train our internal team?',
    a: 'Absolutely. Our Relationship Operating System™ includes team training, implementation workshops, and ongoing coaching. We build your team\'s capability to execute the system independently — with Giftology as your strategic partner and fulfillment backbone.',
  },
  {
    q: 'Can this work specifically for referral generation?',
    a: 'Referral Activation is one of our three core pillars. We design structured programs that create natural, non-transactional referral moments inside your existing client relationships. Most clients see measurable referral lift within 60–90 days of activation.',
  },
  {
    q: 'Do you support enterprise organizations?',
    a: 'Yes. We work with large enterprise teams, PE portfolio companies, and distributed sales organizations. Our Relationship Operating System™ is designed to scale — from 10 key relationships to 10,000 — while maintaining the personal, thoughtful quality that drives results.',
  },
  {
    q: 'What ROI timeline should I expect?',
    a: 'Most clients see measurable impact within 90 days: increased referral rates, improved client satisfaction scores, and reduced churn indicators. Your Relationship Revenue Audit will establish baseline metrics and define success milestones specific to your business.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="faq" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''} text-center mb-14`}>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-divider mx-auto" />
          </div>
          <span className="section-label block mb-4">Common Questions</span>
          <h2 className="section-heading text-3xl md:text-4xl">
            Everything you need to know before booking
          </h2>
        </div>

        <div className="space-y-1">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`animate-on-scroll ${visible ? 'visible' : ''} stagger-${(i % 4) + 1} border border-cream-border bg-white`}
            >
              <button
                className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-sans font-medium text-charcoal text-sm leading-relaxed group-hover:text-gold transition-colors">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-text-muted transition-transform duration-300 mt-0.5 ${
                    open === i ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <div className="w-full h-px bg-cream-border mb-4" />
                  <p className="font-sans text-sm text-text-muted leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
