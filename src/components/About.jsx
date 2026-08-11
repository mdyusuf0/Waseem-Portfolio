import React from 'react';
import waseemAvatar from '../assets/hero/waseem-poster.png';
import { aboutContent } from '../data/portfolioData';

// Inline SVG Tech Logos for Waseem
const ReactIcon = () => (
  <div className="flex flex-col items-center gap-2 group">
    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-black/40 border border-white/20 flex items-center justify-center p-3 group-hover:scale-110 group-hover:bg-black transition-all duration-300 shadow-lg">
      <svg className="w-full h-full text-white animate-[spin_12s_linear_infinite]" viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="50" rx="42" ry="16" stroke="currentColor" strokeWidth="4" transform="rotate(0 50 50)" />
        <ellipse cx="50" cy="50" rx="42" ry="16" stroke="currentColor" strokeWidth="4" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="50" rx="42" ry="16" stroke="currentColor" strokeWidth="4" transform="rotate(120 50 50)" />
        <circle cx="50" cy="50" r="7" fill="currentColor" />
      </svg>
    </div>
    <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">React.js</span>
  </div>
);

const NodeIcon = () => (
  <div className="flex flex-col items-center gap-2 group">
    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-black/40 border border-white/20 flex items-center justify-center p-3 group-hover:scale-110 group-hover:bg-black transition-all duration-300 shadow-lg">
      <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zm0 2.31l7.5 4.12v7.14L12 19.69l-7.5-4.12V8.43L12 4.31z"/>
      </svg>
    </div>
    <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Node.js</span>
  </div>
);

const NextIcon = () => (
  <div className="flex flex-col items-center gap-2 group">
    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-black/40 border border-white/20 flex items-center justify-center p-3 group-hover:scale-110 group-hover:bg-black transition-all duration-300 shadow-lg">
      <svg className="w-full h-full text-white" viewBox="0 0 128 128" fill="currentColor">
        <path d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64 64-28.7 64-64S99.3 0 64 0zm27.8 95.8L47 38.3v48.6H36.3V29.8h11.2l44.3 56.6v-56.6h10.7v66z"/>
      </svg>
    </div>
    <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">Next.js</span>
  </div>
);

const MongoIcon = () => (
  <div className="flex flex-col items-center gap-2 group">
    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-black/40 border border-white/20 flex items-center justify-center p-3 group-hover:scale-110 group-hover:bg-black transition-all duration-300 shadow-lg">
      <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C11.5 6 8 10 8 14c0 3.3 2.7 6 6 6s6-2.7 6-6c0-4-3.5-8-8-12zm0 16c-2.2 0-4-1.8-4-4 0-2.4 2-5.4 4-8.2 2 2.8 4 5.8 4 8.2 0 2.2-1.8 4-4 4z"/>
      </svg>
    </div>
    <span className="text-[11px] font-mono font-bold text-white uppercase tracking-wider">MongoDB</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#E50914] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start relative z-20">
        
        {/* Left Side: ID Lanyard Badge */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)] flex items-center justify-center">
              <div className="w-2 h-4 bg-gray-600 rounded-sm"></div>
            </div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>

              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent relative">
                <img 
                  src={waseemAvatar} 
                  alt="Waseem Avatar" 
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 text-center">
                  <p className="text-white text-base font-black tracking-wide">WASEEM</p>
                  <p className="text-red-400 text-[10px] font-mono font-bold uppercase tracking-widest">Full-Stack Dev</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Bio & Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-10 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Key Developer Focus Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="bg-black/25 border border-white/20 rounded-2xl p-5 backdrop-blur-md">
              <span className="text-white text-xl mb-1 block">⚡</span>
              <h3 className="text-white font-black text-sm mb-1 uppercase tracking-wide">Full-Stack Engineering</h3>
              <p className="text-red-100 text-xs font-medium leading-relaxed">Designing clean client UIs backed by RESTful API controllers and structured database models.</p>
            </div>
            <div className="bg-black/25 border border-white/20 rounded-2xl p-5 backdrop-blur-md">
              <span className="text-white text-xl mb-1 block">🌱</span>
              <h3 className="text-white font-black text-sm mb-1 uppercase tracking-wide">Continuous Exploration</h3>
              <p className="text-red-100 text-xs font-medium leading-relaxed">Continuously adopting modern frameworks, TypeScript architecture, and cloud tooling.</p>
            </div>
          </div>

          {/* Technology Icons Row */}
          <div>
            <h4 className="text-xs font-mono font-bold text-red-950 uppercase tracking-widest mb-4">Core Technology Ecosystem:</h4>
            <div className="flex items-center gap-6 md:gap-8 flex-wrap">
              <ReactIcon />
              <NextIcon />
              <NodeIcon />
              <MongoIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
