import { Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-charcoal border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-gold flex items-center justify-center">
                <span className="text-white font-serif font-bold text-sm">G</span>
              </div>
              <span className="font-serif font-semibold text-white text-lg tracking-wide">GIFTOLOGY</span>
            </Link>
            <p className="font-sans text-sm text-white/50 leading-relaxed max-w-xs">
              Helping growth-focused companies build relationship systems that create loyalty, referrals, and long-term revenue.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold transition-colors" aria-label="LinkedIn">
                <Linkedin size={15} />
              </a>
              <a href="#" className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 hover:border-gold hover:text-gold transition-colors" aria-label="Twitter">
                <Twitter size={15} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold text-white tracking-widest2 uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/our-story" className="font-sans text-sm text-white/50 hover:text-gold transition-colors">Our Story</Link></li>
              <li><Link to="/team" className="font-sans text-sm text-white/50 hover:text-gold transition-colors">The Team</Link></li>
              <li><Link to="/speaking" className="font-sans text-sm text-white/50 hover:text-gold transition-colors">Speaking</Link></li>
              <li><a href="/#faq" className="font-sans text-sm text-white/50 hover:text-gold transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-semibold text-white tracking-widest2 uppercase mb-5">Get Started</h4>
            <ul className="space-y-3">
              {[
                { label: 'Book a Relationship Revenue Audit', to: '/contact' },
                { label: 'Enterprise Gifting', to: '/contact' },
                { label: 'Team Training', to: '/contact' },
                { label: 'Speaker Booking', to: '/speaking' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-sans text-sm text-white/50 hover:text-gold transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/30">
            © {new Date().getFullYear()} Giftology Group. All rights reserved. In honor of John Ruhlin's legacy.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-sans text-xs text-white/30 hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="font-sans text-xs text-white/30 hover:text-white/60 transition-colors">Terms of Use</a>
            <button onClick={scrollTop} className="font-sans text-xs text-white/30 hover:text-gold transition-colors flex items-center gap-1">
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
