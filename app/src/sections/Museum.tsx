import { useState, useEffect, useRef } from 'react';
import { History, Award, BookOpen, Cpu, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { museumConfig } from '../config';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  History, Award, BookOpen,
};

export function Museum() {
  // Null check: if config is empty, render nothing
  if (!museumConfig.mainTitle) return null;

  const [activeTab, setActiveTab] = useState(museumConfig.tabs[0]?.id || '');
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

  const activeTabData = museumConfig.tabs.find(tab => tab.id === activeTab);

  return (
    <section
      id="eyfs"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#5c707a]"
    >
      {/* Background Accent */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-[#c98b2c]/5 to-transparent" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div>
            {/* Section Header */}
            <div className="slide-in-left mb-10">
              <span className="text-[#c98b2c] text-xs uppercase tracking-[0.2em] mb-4 block">
                {museumConfig.subtitle}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#f7f2eb] has-bar">
                {museumConfig.mainTitle}
              </h2>
            </div>

            {/* Introduction */}
            {museumConfig.introText && (
              <p className="fade-up text-[#f7f2eb]/75 leading-relaxed mb-10" style={{ transitionDelay: '0.1s' }}>
                {museumConfig.introText}
              </p>
            )}

            {/* Tabs */}
            {museumConfig.tabs.length > 0 && (
              <div className="fade-up flex flex-wrap gap-2 mb-8" style={{ transitionDelay: '0.15s' }}>
                {museumConfig.tabs.map((tab) => {
                  const IconComponent = iconMap[tab.icon];
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      aria-pressed={activeTab === tab.id}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-sm text-sm transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-[#c98b2c] text-[#f7f2eb]'
                          : 'bg-[#f7f2eb]/5 text-[#f7f2eb]/70 hover:bg-[#f7f2eb]/10 border border-[#f7f2eb]/10'
                      }`}
                    >
                      {IconComponent && <IconComponent className="w-4 h-4" />}
                      {tab.name}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Tab Content */}
            <div className="fade-up" style={{ transitionDelay: '0.2s' }}>
              {activeTabData && (
                <div className="p-6 bg-[#3f4d51]/60 rounded-sm border border-[#f7f2eb]/10 transition-all duration-300">
                  <h3 className="font-serif text-xl text-[#f7f2eb] mb-4">
                    {activeTabData.content.title}
                  </h3>
                  <p className="text-[#f7f2eb]/75 leading-relaxed mb-4">
                    {activeTabData.content.description}
                  </p>
                  <div className="flex items-center gap-3 text-[#c98b2c]">
                    <div className="w-8 h-px bg-[#c98b2c]" />
                    <span className="text-sm font-medium">
                      {activeTabData.content.highlight}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Horizontal Timeline */}
            {museumConfig.timeline.length > 0 && (
              <div className="fade-up mt-8" style={{ transitionDelay: '0.25s' }}>
                <div className="relative">
                  {/* Horizontal line */}
                  <div className="absolute top-3 left-0 right-0 h-px bg-[#c98b2c]/30" />
                  {/* Timeline points */}
                  <div className="flex justify-between overflow-x-auto gap-2">
                    {museumConfig.timeline.map((event) => (
                      <div key={event.year} className="relative flex flex-col items-center flex-shrink-0 min-w-[70px]">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#5c707a] border-2 border-[#c98b2c] z-10" />
                        <span className="font-serif text-sm text-[#c98b2c] mt-2">{event.year}</span>
                        <span className="text-[11px] text-[#f7f2eb]/60 mt-0.5 text-center whitespace-nowrap">{event.event}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Founder Photo & Quote */}
            {museumConfig.quote.text && (
              <div className="fade-up mt-8 flex items-center gap-6" style={{ transitionDelay: '0.3s' }}>
                {museumConfig.founderPhoto && (
                  <div className="w-24 h-24 rounded-sm overflow-hidden border-2 border-[#c98b2c]/30 shadow-lg flex-shrink-0">
                    <img
                      src={museumConfig.founderPhoto}
                      alt={museumConfig.founderPhotoAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-[#f7f2eb]/70 text-sm italic">
                    "{museumConfig.quote.text}"
                  </p>
                  {museumConfig.quote.attribution && (
                    <p className="text-[#c98b2c] text-xs mt-2">
                      — {museumConfig.quote.attribution}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Adaptive Learning Engine Visual */}
          <div className="slide-in-right relative" style={{ transitionDelay: '0.15s' }}>
            {/* AI Engine Flow Diagram */}
            <div className="dashboard-card mb-6">
              <h4 className="text-[#f7f2eb] font-medium mb-6 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#c98b2c]" />
                Adaptive Learning Engine
              </h4>
              
              {/* Flow Diagram */}
              <div className="space-y-4">
                {/* Input */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-sm bg-[#c98b2c]/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-[#c98b2c]" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[#f7f2eb] text-sm font-medium">Input</span>
                    <p className="text-[#f7f2eb]/60 text-xs">Child interactions & assessment data</p>
                  </div>
                </div>
                
                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="w-px h-6 bg-[#f7f2eb]/20" />
                </div>
                
                {/* Processing */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-sm bg-[#bf5f49]/20 flex items-center justify-center flex-shrink-0">
                    <Cpu className="w-5 h-5 text-[#bf5f49]" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[#f7f2eb] text-sm font-medium">Processing</span>
                    <p className="text-[#f7f2eb]/60 text-xs">AI analyzes patterns & learning style</p>
                  </div>
                </div>
                
                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="w-px h-6 bg-[#f7f2eb]/20" />
                </div>
                
                {/* Output */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-sm bg-[#5c707a] border border-[#c98b2c]/30 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-[#c98b2c]" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[#f7f2eb] text-sm font-medium">Output</span>
                    <p className="text-[#f7f2eb]/60 text-xs">Personalized curriculum adjustment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Real-time Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="dashboard-card text-center">
                <div className="text-3xl font-serif text-[#c98b2c] mb-1">Real-time</div>
                <div className="text-xs text-[#f7f2eb]/60 uppercase tracking-wider">Curriculum Adjustment</div>
              </div>
              <div className="dashboard-card text-center">
                <div className="text-3xl font-serif text-[#c98b2c] mb-1">AI-Driven</div>
                <div className="text-xs text-[#f7f2eb]/60 uppercase tracking-wider">Personalization</div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary inline-flex items-center gap-2 group"
              >
                {museumConfig.ctaButtonText || 'Learn More'}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
