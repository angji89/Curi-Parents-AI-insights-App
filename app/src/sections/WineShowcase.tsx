import { useState, useEffect, useRef } from 'react';
import { Sparkles, Thermometer, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { wineShowcaseConfig } from '../config';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles, Thermometer, Clock,
};

export function WineShowcase() {
  // Null check: if config is empty, render nothing
  if (!wineShowcaseConfig.mainTitle || wineShowcaseConfig.wines.length === 0) return null;

  const [activeWine, setActiveWine] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const wines = wineShowcaseConfig.wines;
  const features = wineShowcaseConfig.features;
  const quote = wineShowcaseConfig.quote;
  const wine = wines[activeWine];

  const nextWine = () => setActiveWine((prev) => (prev + 1) % wines.length);
  const prevWine = () => setActiveWine((prev) => (prev - 1 + wines.length) % wines.length);

  return (
    <section
      id="product"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#5c707a]"
    >
      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #c98b2c 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-custom relative">
        {/* Section Title */}
        <div className="fade-up text-center mb-16">
          <span className="text-[#c98b2c] text-xs uppercase tracking-[0.2em] mb-4 block">
            {wineShowcaseConfig.subtitle}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#f7f2eb]">{wineShowcaseConfig.mainTitle}</h2>
        </div>

        {/* Wine Tabs */}
        <div className="fade-up flex justify-center gap-2 mb-16" style={{ transitionDelay: '0.1s' }}>
          {wines.map((w, i) => (
            <button
              key={w.id}
              onClick={() => setActiveWine(i)}
              className={`px-6 py-3 rounded-sm text-sm transition-all duration-300 ${
                i === activeWine
                  ? 'bg-[#c98b2c] text-[#f7f2eb]'
                  : 'bg-[#f7f2eb]/5 text-[#f7f2eb]/70 hover:bg-[#f7f2eb]/10 border border-[#f7f2eb]/10'
              }`}
            >
              {w.name}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left: Wine Info */}
          <div className="slide-in-left lg:col-span-2 order-2 lg:order-1">
            {/* Year + Name */}
            <div className="mb-8">
              <div className="flex items-baseline gap-4 mb-3">
                <span className="font-serif text-6xl lg:text-7xl text-[#c98b2c]/30 leading-none">{wine.year}</span>
                <div>
                  <h2 className="font-serif text-2xl text-[#f7f2eb] leading-tight">{wine.name}</h2>
                  <span className="text-lg text-[#c98b2c]">{wine.subtitle}</span>
                </div>
              </div>
              <div className="w-16 h-px bg-[#c98b2c] mt-4" />
            </div>

            {/* Description - split by newlines into paragraphs */}
            <div className="mb-4">
              {wine.description.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-[#f7f2eb]/85 leading-relaxed mb-3">{paragraph}</p>
              ))}
            </div>
            <p className="text-[#f7f2eb]/65 leading-relaxed text-sm mb-8">{wine.tastingNotes}</p>

            {/* Feature Labels */}
            <div className="flex gap-6 mb-8">
              <div>
                <div className="font-serif text-lg text-[#c98b2c]">{wine.alcohol}</div>
                <div className="text-[11px] text-[#f7f2eb]/50 uppercase tracking-wider mt-1">Interaction</div>
              </div>
              <div className="w-px bg-[#f7f2eb]/10" />
              <div>
                <div className="font-serif text-lg text-[#c98b2c]">{wine.temperature}</div>
                <div className="text-[11px] text-[#f7f2eb]/50 uppercase tracking-wider mt-1">Approach</div>
              </div>
              <div className="w-px bg-[#f7f2eb]/10" />
              <div>
                <div className="font-serif text-lg text-[#c98b2c]">{wine.aging}</div>
                <div className="text-[11px] text-[#f7f2eb]/50 uppercase tracking-wider mt-1">Method</div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary flex items-center gap-2 group"
              aria-label={wineShowcaseConfig.mainTitle}
            >
              Pre-Order Now
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Center: Wine Bottle */}
          <div className="lg:col-span-1 order-1 lg:order-2 flex justify-center">
            <div className="relative" style={{ width: '220px', height: '520px' }}>
              {/* Glow */}
              <div className={`absolute inset-0 flex items-center justify-center pointer-events-none`}>
                <div className={`w-48 h-48 ${wine.glowColor} rounded-full blur-3xl transition-colors duration-700`} />
              </div>

              {/* Bottles */}
              {wines.map((w, i) => (
                <img
                  key={w.id}
                  src={w.image}
                  alt={`${w.name} - ${w.subtitle} ${w.year}`}
                  loading={i === 0 ? undefined : 'lazy'}
                  style={w.filter ? { filter: w.filter } : undefined}
                  className={`absolute inset-0 w-full h-full object-contain z-10 drop-shadow-2xl transition-all duration-700 ${
                    i === activeWine
                      ? 'opacity-100 scale-100 translate-y-0'
                      : i < activeWine
                        ? 'opacity-0 scale-90 -translate-y-6 pointer-events-none'
                        : 'opacity-0 scale-90 translate-y-6 pointer-events-none'
                  }`}
                />
              ))}

              {/* Switcher Arrows */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
                <button
                  onClick={prevWine}
                  className="w-9 h-9 rounded-full bg-[#f7f2eb]/10 border border-[#f7f2eb]/20 flex items-center justify-center text-[#f7f2eb] hover:bg-[#c98b2c] hover:border-[#c98b2c] transition-all duration-300"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm text-[#f7f2eb]/50 font-serif tabular-nums whitespace-nowrap">
                  {activeWine + 1} / {wines.length}
                </span>
                <button
                  onClick={nextWine}
                  className="w-9 h-9 rounded-full bg-[#f7f2eb]/10 border border-[#f7f2eb]/20 flex items-center justify-center text-[#f7f2eb] hover:bg-[#c98b2c] hover:border-[#c98b2c] transition-all duration-300"
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Features + Quote */}
          <div className="slide-in-right lg:col-span-2 order-3">
            <div className="space-y-6">
              {features.map((feature) => {
                const IconComponent = iconMap[feature.icon] || Sparkles;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-sm bg-[#f7f2eb]/5 border border-[#f7f2eb]/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#c98b2c]/30 transition-colors">
                      <IconComponent className="w-5 h-5 text-[#c98b2c]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg text-[#f7f2eb] mb-1">{feature.title}</h3>
                      <p className="text-sm text-[#f7f2eb]/65 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quote */}
            {quote.text && (
              <div className="mt-10 p-6 bg-[#f7f2eb]/[0.03] rounded-sm border-l-2 border-[#c98b2c]/50">
                <p className="text-[#f7f2eb]/70 text-sm italic leading-relaxed">
                  "{quote.text}"
                </p>
                {quote.attribution && <p className="text-[#c98b2c] text-xs mt-3">— {quote.attribution}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
