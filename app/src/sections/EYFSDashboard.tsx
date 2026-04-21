import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Heart, Activity, BookOpen, Calculator, Globe, Palette, ArrowRight } from 'lucide-react';

// EYFS 7 Areas of Learning
const eyfsDomains = [
  {
    id: 'communication',
    name: 'Communication & Language',
    shortName: 'Communication',
    icon: MessageCircle,
    description: 'Expanding vocabulary through engaging stories, active listening exercises, and meaningful conversations that build language foundations.',
    color: '#c98b2c',
  },
  {
    id: 'personal',
    name: 'Personal, Social & Emotional',
    shortName: 'Personal & Social',
    icon: Heart,
    description: 'Building empathy, confidence, and emotional regulation through collaborative play and social skill development activities.',
    color: '#bf5f49',
  },
  {
    id: 'physical',
    name: 'Physical Development',
    shortName: 'Physical',
    icon: Activity,
    description: 'Encouraging gross and fine motor skills through guided movement activities, spatial awareness games, and coordination exercises.',
    color: '#5c707a',
  },
  {
    id: 'literacy',
    name: 'Literacy',
    shortName: 'Literacy',
    icon: BookOpen,
    description: 'Fostering early reading readiness through phonological awareness, immersive storytelling, and phonics-based learning experiences.',
    color: '#c98b2c',
  },
  {
    id: 'math',
    name: 'Mathematics',
    shortName: 'Mathematics',
    icon: Calculator,
    description: 'Introducing number sense, pattern recognition, and logical thinking through hands-on exploration and play-based activities.',
    color: '#bf5f49',
  },
  {
    id: 'world',
    name: 'Understanding the World',
    shortName: 'Understanding',
    icon: Globe,
    description: 'Sparking scientific thinking and curiosity about nature, environment, and how the world works through discovery-based inquiry.',
    color: '#5c707a',
  },
  {
    id: 'arts',
    name: 'Expressive Arts & Design',
    shortName: 'Expressive Arts',
    icon: Palette,
    description: 'Inspiring creativity, self-expression, and artistic development through music, art, and imaginative play experiences.',
    color: '#c98b2c',
  },
];

export function EYFSDashboard() {
  const [activeDomain, setActiveDomain] = useState(eyfsDomains[0].id);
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

  return (
    <section
      id="learning"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#5c707a]"
    >
      <div className="container-custom relative">
        {/* Section Header */}
        <div className="fade-up text-center mb-12">
          <span className="text-[#c98b2c] text-xs uppercase tracking-[0.2em] mb-4 block">
            EYFS Framework
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#f7f2eb] mb-4">
            7 Areas of Learning
          </h2>
          <p className="text-[#f7f2eb]/70 max-w-2xl mx-auto">
            CURI's curriculum is built on the Early Years Foundation Stage framework, 
            ensuring comprehensive developmental support across all key areas.
          </p>
        </div>

        {/* Horizontal Tab Navigation */}
        <div className="fade-up mb-8" style={{ transitionDelay: '0.1s' }}>
          <div className="flex overflow-x-auto pb-4 gap-2 md:gap-4 scrollbar-hide">
            {eyfsDomains.map((domain) => {
              const DomainIcon = domain.icon;
              const isActive = activeDomain === domain.id;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveDomain(domain.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-sm whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? 'bg-[#c98b2c] text-[#f7f2eb]'
                      : 'bg-[#3f4d51]/60 text-[#f7f2eb]/70 hover:bg-[#3f4d51] hover:text-[#f7f2eb]'
                  }`}
                >
                  <DomainIcon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm font-medium hidden md:inline">{domain.name}</span>
                  <span className="text-sm font-medium md:hidden">{domain.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* APPLE-STYLE PRODUCT-CENTER LAYOUT                            */}
        {/* ============================================================ */}

        {/* TOP: Label + Title */}
        <div className="fade-up text-center mb-20" style={{ transitionDelay: '0.2s' }}>
          <span className="text-[#c98b2c] text-[10px] uppercase tracking-[0.3em] mb-4 block">
            Built on Adaptive Intelligence
          </span>
          <h3 className="font-serif text-3xl md:text-4xl text-[#f7f2eb] mb-4 max-w-xl mx-auto leading-tight">
            A Structured Learning System for Holistic Development
          </h3>
          <p className="text-[#f7f2eb]/50 text-sm max-w-md mx-auto">
            Powered by adaptive intelligence. Designed for every stage of childhood.
          </p>
        </div>

        {/* CENTER: Product with Left/Right Text — Asymmetrical Layout */}
        <div className="fade-up relative mb-20" style={{ transitionDelay: '0.3s' }}>
          {/* Three-column asymmetrical layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[500px]">

            {/* LEFT: Interaction Intelligence */}
            <div className="lg:col-span-3 text-right lg:pr-8 order-2 lg:order-1">
              <span className="text-[#c98b2c] text-[10px] uppercase tracking-[0.2em] mb-3 block lg:text-right">Intelligence Layer</span>
              <h4 className="font-serif text-xl text-[#f7f2eb] mb-4 lg:text-right">Interaction Intelligence</h4>
              <ul className="space-y-3">
                {[
                  'Real-time AI conversation (3–8 adaptive)',
                  'Voice, vision, touch integration',
                  'Low-latency response system',
                ].map((item, i) => (
                  <li key={i} className="text-[#f7f2eb]/60 text-sm leading-relaxed lg:text-right">{item}</li>
                ))}
              </ul>
            </div>

            {/* CENTER: Product Image with Glow */}
            <div className="lg:col-span-6 flex justify-center items-center relative order-1 lg:order-2">
              {/* Glow effect */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-72 h-72 bg-[#c98b2c]/10 rounded-full blur-3xl" />
                <div className="absolute w-48 h-48 bg-[#bf5f49]/8 rounded-full blur-2xl translate-x-8 translate-y-8" />
              </div>
              {/* Connection lines */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none hidden lg:block">
                <div className="absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#c98b2c]/10 to-transparent" />
                <div className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#c98b2c]/10 to-transparent" />
              </div>
              {/* Product */}
              <img
                src="/images/curi-product-1.png"
                alt="CURI AI Learning Companion"
                className="relative z-10 w-64 md:w-80 object-contain drop-shadow-2xl"
              />
            </div>

            {/* RIGHT: Physical + Emotional Interface */}
            <div className="lg:col-span-3 lg:pl-8 order-3">
              <span className="text-[#bf5f49] text-[10px] uppercase tracking-[0.2em] mb-3 block">Interface Layer</span>
              <h4 className="font-serif text-xl text-[#f7f2eb] mb-4">Physical + Emotional Interface</h4>
              <ul className="space-y-3">
                {[
                  'Expressive LED emotional system',
                  'Touch-responsive interaction',
                  'Designed for engagement',
                ].map((item, i) => (
                  <li key={i} className="text-[#f7f2eb]/60 text-sm leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM: Safety & Architecture */}
        <div className="fade-up text-center" style={{ transitionDelay: '0.4s' }}>
          <div className="max-w-2xl mx-auto">
            <span className="text-[#5c707a] text-[10px] uppercase tracking-[0.2em] mb-3 block">Foundation</span>
            <h4 className="font-serif text-xl text-[#f7f2eb] mb-5">Safety & Architecture</h4>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {[
                { label: 'Privacy-first AI design' },
                { label: 'Child-safe framework' },
                { label: 'Secure data handling' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c98b2c]/40" />
                  <span className="text-[#f7f2eb]/50 text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="fade-up mt-20 text-center" style={{ transitionDelay: '0.5s' }}>
          <button
            onClick={() => {
              const element = document.querySelector('#eyfs');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-outline inline-flex items-center gap-2 group"
          >
            Learn More About EYFS
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
