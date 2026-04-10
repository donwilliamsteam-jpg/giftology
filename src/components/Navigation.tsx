import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const pages = [
  { label: 'Our Story', path: '/our-story' },
  { label: 'Team', path: '/team' },
  { label: 'Speaking', path: '/speaking' },
];

const homeSections = [
  { label: 'The Method', hash: '#method' },
  { label: 'Case Studies', hash: '#case-studies' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleSectionLink = (hash: string) => {
    setMenuOpen(false);
    if (isHome) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/' + hash);
    }
  };

  const handleCTA = () => {
    trackEvent('cta_click_nav');
    setMenuOpen(false);
    navigate('/contact');
  };

  const linkClass = scrolled
    ? 'font-sans text-sm text-charcoal-soft hover:text-gold transition-colors tracking-wide'
    : 'font-sans text-sm text-white/80 hover:text-white transition-colors tracking-wide';

  const logoTextClass = scrolled ? 'text-charcoal' : 'text-white';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-sm shadow-sm border-b border-cream-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-gold flex items-center justify-center">
              <span className="text-white font-serif font-bold text-sm">G</span>
            </div>
            <span className={`font-serif font-semibold text-lg tracking-wide transition-colors ${logoTextClass}`}>
              GIFTOLOGY
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {homeSections.map((s) => (
              <button
                key={s.hash}
                onClick={() => handleSectionLink(s.hash)}
                className={linkClass}
              >
                {s.label}
              </button>
            ))}
            {pages.map((p) => (
              <Link
                key={p.path}
                to={p.path}
                className={`${linkClass} ${location.pathname === p.path ? '!text-gold' : ''}`}
              >
                {p.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <button onClick={handleCTA} className="btn-primary text-sm py-3 px-6">
              Book a Relationship Revenue Audit
            </button>
          </div>

          <button
            className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-charcoal' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-cream border-t border-cream-border">
          <div className="px-6 py-6 flex flex-col gap-4">
            {homeSections.map((s) => (
              <button
                key={s.hash}
                onClick={() => handleSectionLink(s.hash)}
                className="font-sans text-sm text-charcoal-soft hover:text-gold transition-colors tracking-wide text-left"
              >
                {s.label}
              </button>
            ))}
            {pages.map((p) => (
              <Link
                key={p.path}
                to={p.path}
                className={`font-sans text-sm hover:text-gold transition-colors tracking-wide ${
                  location.pathname === p.path ? 'text-gold' : 'text-charcoal-soft'
                }`}
              >
                {p.label}
              </Link>
            ))}
            <button onClick={handleCTA} className="btn-primary text-sm text-center mt-2">
              Book a Relationship Revenue Audit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
