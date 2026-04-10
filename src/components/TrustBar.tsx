export default function TrustBar() {
  const logos = [
    { name: 'Forbes', style: 'text-[22px] font-bold tracking-tight' },
    { name: 'Harvard Business Review', style: 'text-[13px] font-semibold tracking-wide uppercase' },
    { name: 'Fox News', style: 'text-[20px] font-extrabold tracking-tight' },
    { name: 'Inc.', style: 'text-[26px] font-black italic' },
    { name: 'Fast Company', style: 'text-[15px] font-bold tracking-widest uppercase' },
    { name: 'The New York Times', style: 'text-[16px] font-serif font-bold' },
  ];

  return (
    <section className="bg-white border-y border-cream-border py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="text-center font-sans text-xs text-text-muted tracking-widest2 uppercase mb-8">
          Trusted by elite leaders and world-class organizations
        </p>

        <div className="overflow-hidden relative">
          <div className="flex items-center gap-12 animate-ticker whitespace-nowrap">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center min-w-[120px]"
              >
                <span className={`${logo.style} text-charcoal/40 hover:text-charcoal/70 transition-colors`}>
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
