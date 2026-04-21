import { useEffect, useRef } from 'react';
import { Star, Quote, Eye, Shield, TrendingUp } from 'lucide-react';
import { newsConfig } from '../config';

// Parent empowerment benefits
const parentBenefits = [
  {
    icon: Eye,
    title: 'Complete Visibility',
    description: 'See exactly what your child learns and how they progress every day.',
  },
  {
    icon: Shield,
    title: 'Confidence & Peace of Mind',
    description: 'Know that your child is receiving evidence-based, age-appropriate education.',
  },
  {
    icon: TrendingUp,
    title: 'Partnership in Development',
    description: 'Work alongside AI to support your child\'s unique learning journey.',
  },
];

export function News() {
  // Null check: if config is empty, render nothing
  if (!newsConfig.mainTitle) return null;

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

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right, .scale-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#5c707a]"
    >
      {/* Decorative Elements */}
      <div className="absolute left-0 top-1/4 w-64 h-64 bg-[#c98b2c]/5 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-1/4 w-48 h-48 bg-[#c98b2c]/5 rounded-full blur-3xl" />

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="fade-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="text-[#c98b2c] text-xs uppercase tracking-[0.2em] mb-4 block">
              PARENT EMPOWERMENT
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#f7f2eb] has-bar">
              How CURI Empowers Parents
            </h2>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {parentBenefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="fade-up dashboard-card"
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-sm bg-[#c98b2c]/20 flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-[#c98b2c]" />
                </div>
                <h3 className="font-serif text-xl text-[#f7f2eb] mb-3">{benefit.title}</h3>
                <p className="text-[#f7f2eb]/70 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Testimonials Section */}
        {newsConfig.testimonials.length > 0 && (
          <div className="mt-16">
            <div className="fade-up text-center mb-12">
              <span className="text-[#c98b2c] text-xs uppercase tracking-[0.2em] mb-4 block">
                PARENT STORIES
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#f7f2eb]">
                What Families Are Saying
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {newsConfig.testimonials.map((t, index) => (
                <div
                  key={t.name}
                  className="scale-in p-8 bg-[#3f4d51]/60 rounded-sm border border-[#f7f2eb]/10 relative"
                  style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
                >
                  <Quote className="w-8 h-8 text-[#c98b2c]/30 absolute top-6 right-6" />
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#c98b2c] fill-[#c98b2c]" />
                    ))}
                  </div>
                  <p className="text-[#f7f2eb]/80 leading-relaxed mb-6 italic">
                    "{t.text}"
                  </p>
                  <div>
                    <p className="text-[#f7f2eb] font-medium text-sm">{t.name}</p>
                    <p className="text-[#f7f2eb]/50 text-xs">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Story Section */}
        {newsConfig.storyTitle && (
          <div id="story" className="fade-up mt-16 pt-16 border-t border-[#f7f2eb]/10" style={{ transitionDelay: '0.1s' }}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="slide-in-left">
                <span className="text-[#c98b2c] text-xs uppercase tracking-[0.2em] mb-4 block">
                  {newsConfig.storySubtitle}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#f7f2eb] mb-6">
                  {newsConfig.storyTitle}
                </h2>
                <div className="space-y-4 text-[#f7f2eb]/75 leading-relaxed">
                  {newsConfig.storyParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {/* Timeline Highlights */}
                {newsConfig.storyTimeline.length > 0 && (
                  <div className="mt-8 grid grid-cols-4 gap-4">
                    {newsConfig.storyTimeline.map((item, index) => (
                      <div key={index} className="text-center p-4 bg-[#3f4d51]/60 rounded-sm border border-[#f7f2eb]/10">
                        <div className="font-serif text-xl text-[#c98b2c] mb-1">{item.value}</div>
                        <div className="text-xs text-[#f7f2eb]/60">{item.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Image */}
              <div className="slide-in-right relative">
                <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                  {newsConfig.storyImage && (
                    <>
                      <img
                        src={newsConfig.storyImage}
                        alt={newsConfig.storyImageCaption}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </>
                  )}
                </div>

                {/* Quote Overlay */}
                {newsConfig.storyQuote.text && (
                  <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#3f4d51]/90 backdrop-blur-sm rounded-sm border border-[#f7f2eb]/10">
                    <p className="text-[#f7f2eb] italic text-sm leading-relaxed mb-2">
                      "{newsConfig.storyQuote.text}"
                    </p>
                    {newsConfig.storyQuote.attribution && (
                      <p className="text-[#c98b2c] text-xs">— {newsConfig.storyQuote.attribution}</p>
                    )}
                  </div>
                )}

                {/* Decorative Frame */}
                <div className="absolute -top-4 -right-4 w-full h-full border border-[#c98b2c]/20 rounded-sm -z-10" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
