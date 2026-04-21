import { useEffect, useRef } from 'react';

export function AdaptiveIntelligence() {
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

    const elements = sectionRef.current?.querySelectorAll('.fade-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="adaptive-intelligence"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#5c707a]"
    >
      {/* Subtle radial glow behind product */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none">
        <div className="absolute inset-0 bg-[#c98b2c]/8 rounded-full blur-[120px]" />
        <div className="absolute inset-8 bg-[#bf5f49]/5 rounded-full blur-[80px]" />
      </div>

      <div className="container-custom relative">
        {/* TOP: Label */}
        <div className="fade-up text-center mb-20">
          <span className="text-[#c98b2c] text-[10px] uppercase tracking-[0.3em] mb-4 block">
            Built on Adaptive Intelligence
          </span>
          <h3 className="font-serif text-3xl md:text-4xl text-[#f7f2eb] mb-3 max-w-xl mx-auto leading-tight">
            Intelligence That Adapts
          </h3>
          <p className="text-[#f7f2eb]/40 text-sm max-w-md mx-auto">
            Powered by adaptive intelligence. Designed for every stage of childhood.
          </p>
        </div>

        {/* CENTER: Product with Left/Right — Asymmetrical Layout */}
        <div className="fade-up relative mb-20" style={{ transitionDelay: '0.15s' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[480px]">

            {/* LEFT: Interaction Intelligence */}
            <div className="lg:col-span-3 lg:pr-6 order-2 lg:order-1">
              <div className="lg:text-right">
                <span className="text-[#c98b2c] text-[10px] uppercase tracking-[0.2em] mb-3 block lg:text-right">
                  Intelligence Layer
                </span>
                <h4 className="font-serif text-xl text-[#f7f2eb] mb-5 lg:text-right">
                  Interaction Intelligence
                </h4>
                <ul className="space-y-3">
                  {[
                    'Real-time AI conversation (3–8 adaptive)',
                    'Voice, vision, touch integration',
                    'Low-latency response system',
                  ].map((item, i) => (
                    <li key={i} className="text-[#f7f2eb]/55 text-sm leading-relaxed lg:text-right">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CENTER: Product Image with Glow */}
            <div className="lg:col-span-6 flex justify-center items-center relative order-1 lg:order-2">
              {/* Connection lines — left */}
              <div className="absolute left-0 top-1/2 w-1/4 h-px bg-gradient-to-r from-transparent to-[#c98b2c]/20 hidden lg:block" style={{ transform: 'translateY(-50%)' }} />
              {/* Connection lines — right */}
              <div className="absolute right-0 top-1/2 w-1/4 h-px bg-gradient-to-l from-transparent to-[#bf5f49]/20 hidden lg:block" style={{ transform: 'translateY(-50%)' }} />

              {/* Product */}
              <img
                src="/images/curi-product-1.png"
                alt="CURI AI Learning Companion"
                className="relative z-10 w-56 md:w-72 object-contain drop-shadow-2xl"
              />
            </div>

            {/* RIGHT: Physical + Emotional Interface */}
            <div className="lg:col-span-3 lg:pl-6 order-3">
              <span className="text-[#bf5f49] text-[10px] uppercase tracking-[0.2em] mb-3 block">
                Interface Layer
              </span>
              <h4 className="font-serif text-xl text-[#f7f2eb] mb-5">
                Physical + Emotional Interface
              </h4>
              <ul className="space-y-3">
                {[
                  'Expressive LED emotional system',
                  'Touch-responsive interaction',
                  'Designed for engagement',
                ].map((item, i) => (
                  <li key={i} className="text-[#f7f2eb]/55 text-sm leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM: Safety & Architecture */}
        <div className="fade-up text-center" style={{ transitionDelay: '0.3s' }}>
          <div className="max-w-2xl mx-auto">
            <span className="text-[#f7f2eb]/30 text-[10px] uppercase tracking-[0.2em] mb-3 block">
              Foundation
            </span>
            <h4 className="font-serif text-xl text-[#f7f2eb] mb-6">
              Safety & Architecture
            </h4>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {[
                'Privacy-first AI design',
                'Child-safe framework',
                'Secure data handling',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c98b2c]/40" />
                  <span className="text-[#f7f2eb]/45 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
