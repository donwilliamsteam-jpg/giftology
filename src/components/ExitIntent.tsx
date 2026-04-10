import { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export default function ExitIntent() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem('exit_intent_seen');
    if (hasSeen || dismissed) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && !dismissed) {
        setVisible(true);
        sessionStorage.setItem('exit_intent_seen', 'true');
        trackEvent('exit_intent_shown');
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setVisible(false);
    setDismissed(true);
    trackEvent('exit_intent_dismissed');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('exit_intent_submitted', { email });
    setSubmitted(true);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && handleDismiss()}
    >
      <div className="relative bg-cream max-w-lg w-full border border-cream-border shadow-2xl">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-1.5 text-text-muted hover:text-charcoal transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="p-8 lg:p-10">
          {submitted ? (
            <div className="text-center py-4">
              <CheckCircle2 size={36} className="text-gold mx-auto mb-4" />
              <h3 className="font-serif text-2xl text-charcoal mb-2">You're on the list.</h3>
              <p className="font-sans text-sm text-text-muted">
                Check your inbox for your free Relationship Revenue Audit Checklist.
              </p>
              <button
                onClick={handleDismiss}
                className="btn-primary text-sm mt-6 px-6 py-3"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-divider" />
                <span className="section-label">Before You Go</span>
              </div>

              <h3 className="font-serif text-2xl lg:text-3xl text-charcoal mb-3 leading-tight">
                Get the Free Relationship Revenue Audit Checklist
              </h3>

              <p className="font-sans text-sm text-text-muted leading-relaxed mb-6">
                The exact 12-point checklist our team uses to identify hidden revenue in every client relationship audit. Download free — no obligation.
              </p>

              <ul className="space-y-2 mb-7">
                {[
                  'Identify your referral leak sources',
                  'Score your top 20 client relationships',
                  'Map gifting ROI opportunities',
                  'Build a 90-day relationship action plan',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-gold rounded-full flex-shrink-0" />
                    <span className="font-sans text-xs text-charcoal-soft">{item}</span>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your best email"
                  className="flex-1 border border-cream-border px-4 py-3 font-sans text-sm text-charcoal bg-white focus:outline-none focus:border-gold transition-colors"
                />
                <button
                  type="submit"
                  className="btn-primary text-sm flex items-center justify-center gap-2 whitespace-nowrap py-3 px-6"
                >
                  Send It
                  <ArrowRight size={14} />
                </button>
              </form>

              <p className="font-sans text-xs text-text-muted mt-3 text-center">
                No spam. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
