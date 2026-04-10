import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

export default function StickyBar() {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight * 0.7;
      setVisible(window.scrollY > heroHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    trackEvent('cta_click_sticky');
    if (location.pathname === '/') {
      document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden animate-fade-up">
      <div className="bg-charcoal border-t border-white/10 px-4 py-4">
        <button
          onClick={handleClick}
          className="w-full btn-primary flex items-center justify-center gap-2 text-sm py-3.5"
        >
          Book a Relationship Revenue Audit
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
