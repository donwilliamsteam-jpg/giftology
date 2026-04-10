import { useEffect } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import ExitIntent from './ExitIntent';
import StickyBar from './StickyBar';
import { initScrollTracking } from '../utils/analytics';

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export default function PageLayout({ children, title, description }: PageLayoutProps) {
  useEffect(() => {
    if (title) document.title = `${title} | Giftology Group`;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
    window.scrollTo({ top: 0 });
    const cleanup = initScrollTracking();
    return cleanup;
  }, [title, description]);

  return (
    <div className="min-h-screen bg-cream font-sans">
      <Navigation />
      <main>{children}</main>
      <Footer />
      <ExitIntent />
      <StickyBar />
    </div>
  );
}
