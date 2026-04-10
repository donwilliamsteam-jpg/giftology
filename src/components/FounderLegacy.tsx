import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { BookOpen, Star } from 'lucide-react';

export default function FounderLegacy() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="founder" className="py-24 lg:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div ref={ref} className={`animate-on-scroll ${visible ? 'visible' : ''}`}>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=900&fm=webp"
                alt="Founder speaking"
                className="w-full h-[560px] object-cover object-top"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold-pale border border-cream-border p-6 hidden lg:flex flex-col justify-center items-center text-center">
                <BookOpen size={24} className="text-gold mb-2" />
                <p className="font-serif text-charcoal text-sm leading-tight italic">
                  "Giving is the greatest business strategy of all time."
                </p>
                <span className="font-sans text-xs text-text-muted mt-2">— John Ruhlin</span>
              </div>
            </div>
          </div>

          <div className={`animate-on-scroll stagger-1 ${visible ? 'visible' : ''}`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider" />
              <span className="section-label">The Legacy Continues</span>
            </div>

            <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
              A movement built on the belief that generosity changes everything
            </h2>

            <div className="w-full h-px bg-cream-border mb-8" />

            <div className="space-y-5 text-charcoal-soft font-sans text-base leading-relaxed">
              <p>
                John Ruhlin spent decades proving that strategic generosity — not price, product, or pitch — is the most powerful force in business. His philosophy, refined through thousands of engagements with world-class organizations, became the foundation of <em className="text-charcoal not-italic font-medium">Giftology</em>.
              </p>
              <p>
                John's passing left an unmistakable void in the business world. But his mission — to help leaders build relationships that matter, at scale — lives on with renewed purpose inside every engagement we take on today.
              </p>
              <p>
                We don't just send gifts. We help you become the kind of company people talk about, return to, and refer — because you made them feel valued in a way no one else did.
              </p>
            </div>

            <div className="mt-10 flex items-start gap-4 bg-gold-pale border-l-2 border-gold px-6 py-5">
              <Star size={18} className="text-gold mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-serif text-charcoal text-base italic leading-relaxed">
                  "After implementing Giftology's system, we went from almost zero referrals to our top growth channel in under six months."
                </p>
                <span className="font-sans text-xs text-text-muted mt-2 block">— Managing Director, PE Firm</span>
              </div>
            </div>

            <div className="mt-10 flex gap-8">
              <div>
                <div className="font-serif text-3xl text-charcoal font-semibold">WSJ</div>
                <div className="font-sans text-xs text-text-muted mt-1">Bestseller</div>
              </div>
              <div className="w-px h-12 bg-cream-border" />
              <div>
                <div className="font-serif text-3xl text-charcoal font-semibold">14+</div>
                <div className="font-sans text-xs text-text-muted mt-1">Years in Practice</div>
              </div>
              <div className="w-px h-12 bg-cream-border" />
              <div>
                <div className="font-serif text-3xl text-charcoal font-semibold">500+</div>
                <div className="font-sans text-xs text-text-muted mt-1">Companies Served</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
