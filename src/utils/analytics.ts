export type AnalyticsEvent =
  | 'cta_click_hero'
  | 'cta_click_nav'
  | 'cta_click_audit'
  | 'cta_click_final'
  | 'cta_click_sticky'
  | 'cta_click_problem'
  | 'scroll_depth_50'
  | 'scroll_depth_75'
  | 'scroll_depth_100'
  | 'exit_intent_shown'
  | 'exit_intent_submitted'
  | 'exit_intent_dismissed';

export function trackEvent(event: AnalyticsEvent, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;

  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', event, properties);
  }

  if (typeof (window as any).analytics === 'object') {
    (window as any).analytics.track(event, properties);
  }

  if (import.meta.env.DEV) {
    console.log('[Analytics]', event, properties);
  }
}

let scrollDepths = { 50: false, 75: false, 100: false };

export function initScrollTracking() {
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    if (!scrollDepths[50] && scrollPercent >= 50) {
      scrollDepths[50] = true;
      trackEvent('scroll_depth_50');
    }
    if (!scrollDepths[75] && scrollPercent >= 75) {
      scrollDepths[75] = true;
      trackEvent('scroll_depth_75');
    }
    if (!scrollDepths[100] && scrollPercent >= 99) {
      scrollDepths[100] = true;
      trackEvent('scroll_depth_100');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}
