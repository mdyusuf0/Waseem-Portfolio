import React from 'react';
import { developerJourney, currentlyExploring } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="journey" className="bg-[#FA2A55] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight uppercase">
            Developer Journey
          </h2>
          <p className="text-rose-950 text-base md:text-lg font-bold max-w-lg mx-auto">
            Honest presentation of computer science coursework, self-directed full-stack development, and technologies currently being explored.
          </p>
        </div>

        {/* Section 1: Currently Exploring Floating Tech Cards */}
        <div data-aos="fade-up" className="mb-16">
          <h3 className="text-xl font-black text-black tracking-tight mb-8 text-center uppercase flex items-center justify-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-black animate-ping"></span>
            Currently Exploring & Expanding
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentlyExploring.map((tech, idx) => (
              <div 
                key={tech.title}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:bg-black/35 hover:scale-[1.02] transition-all duration-300 flex justify-between items-center group"
              >
                <div>
                  <span className="text-[10px] font-mono text-rose-300 uppercase tracking-widest block mb-1">{tech.category}</span>
                  <h4 className="text-white font-bold text-base group-hover:text-rose-200 transition-colors">{tech.title}</h4>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-rose-500/25 border border-rose-500/30 text-white font-bold">
                  {tech.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Developer Journey Timeline */}
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
          <h3 className="text-xl font-black text-black tracking-tight mb-4 text-center uppercase">
            Development & Academic Progression
          </h3>

          {developerJourney.map((item, idx) => (
            <div 
              key={item.phase}
              data-aos="fade-up"
              data-aos-delay={idx * 150}
              className="bg-black/25 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-8 hover:bg-black/35 hover:shadow-[0_20px_50px_rgba(250,42,85,0.15)] hover:border-rose-500/20 transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
                <div>
                  <span className="text-rose-300 text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                    {item.phase}
                  </span>
                  <h4 className="text-white text-2xl font-black tracking-tight">{item.role}</h4>
                  <p className="text-rose-200 text-sm font-bold">{item.organization}</p>
                </div>
                <span className="text-xs font-mono font-bold text-white/80 bg-white/10 px-3 py-1.5 rounded-full border border-white/10 self-start md:self-auto">
                  🗓️ {item.duration}
                </span>
              </div>

              <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 font-medium">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.tech.map((t) => (
                  <span 
                    key={t}
                    className="px-3 py-1.5 text-xs font-mono font-bold text-white bg-white/5 rounded-full border border-white/10 hover:bg-rose-500/20 transition-all duration-300 cursor-default"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Decorative stars */}
      <div className="absolute bottom-10 left-10 text-black opacity-20 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default Experience;
