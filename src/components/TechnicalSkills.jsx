import React, { useState } from 'react';
import { technicalSkills } from '../data/portfolioData';

const SkillBadge = ({ name }) => (
  <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm font-semibold tracking-wide hover:bg-[#FA2A55]/20 hover:border-[#FA2A55]/50 hover:text-rose-300 hover:scale-[1.05] hover:shadow-[0_0_15px_rgba(250,42,85,0.3)] transition-all duration-300 cursor-default select-none">
    {name}
  </div>
);

const SkillCard = ({ category, index }) => (
  <div 
    data-aos="fade-up"
    data-aos-delay={index * 100}
    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:scale-[1.02] hover:border-[#FA2A55]/30 hover:shadow-[0_20px_50px_rgba(250,42,85,0.08)] transition-all duration-500 relative overflow-hidden group"
  >
    {/* Inner gradient glow */}
    <div className="absolute -right-8 -top-8 w-24 h-24 bg-[#FA2A55]/10 rounded-full blur-2xl group-hover:bg-[#FA2A55]/20 transition-colors duration-500" />
    
    <h3 className="text-white text-xl font-black tracking-tight mb-6 pb-3 border-b border-white/10 uppercase flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-[#FA2A55]"></span>
      {category.title}
    </h3>
    <div className="flex flex-wrap gap-3">
      {category.skills.map((skill) => (
        <SkillBadge key={skill} name={skill} />
      ))}
    </div>
  </div>
);

const TechnicalSkills = () => {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <section id="expertise" className="bg-[#0a0a0a] pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FA2A55]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#FA2A55]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-6 shadow-sm bg-white/5 backdrop-blur-sm">
            Technical Ecosystem
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase">
            Full-Stack Skill Architecture
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            A structured look at my frontend components, backend frameworks, database engines, and development tools.
          </p>
        </div>

        {/* Visual Developer Ecosystem Graph */}
        <div data-aos="fade-up" className="mb-16 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-6 md:p-10 relative overflow-hidden">
          <div className="text-center mb-8">
            <span className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest block mb-1">Interactive System Graph</span>
            <p className="text-white text-sm font-semibold">Hover over nodes to explore tech stack connections</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {/* Frontend Node */}
            <div 
              onMouseEnter={() => setActiveNode('frontend')}
              onMouseLeave={() => setActiveNode(null)}
              className={`p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
                activeNode === 'frontend' 
                  ? 'bg-[#FA2A55]/20 border-rose-400 shadow-[0_0_30px_rgba(250,42,85,0.3)] scale-105' 
                  : 'bg-black/40 border-white/10 hover:border-[#FA2A55]/40'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#FA2A55]/20 border border-[#FA2A55]/40 flex items-center justify-center text-rose-400 text-xl font-bold">🎨</div>
                <h4 className="text-white font-black text-lg">FRONTEND</h4>
              </div>
              <p className="text-white/60 text-xs leading-relaxed mb-3">Responsive user interfaces, state management, and component architecture.</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">React</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">Next.js</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">TypeScript</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">Tailwind</span>
              </div>
            </div>

            {/* Backend Node */}
            <div 
              onMouseEnter={() => setActiveNode('backend')}
              onMouseLeave={() => setActiveNode(null)}
              className={`p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
                activeNode === 'backend' 
                  ? 'bg-[#FA2A55]/20 border-rose-400 shadow-[0_0_30px_rgba(250,42,85,0.3)] scale-105' 
                  : 'bg-black/40 border-white/10 hover:border-[#FA2A55]/40'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#FA2A55]/20 border border-[#FA2A55]/40 flex items-center justify-center text-rose-400 text-xl font-bold">⚙️</div>
                <h4 className="text-white font-black text-lg">BACKEND</h4>
              </div>
              <p className="text-white/60 text-xs leading-relaxed mb-3">REST APIs, request routing, middleware, authentication, and logic.</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">Node.js</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">Express.js</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">REST APIs</span>
              </div>
            </div>

            {/* Database Node */}
            <div 
              onMouseEnter={() => setActiveNode('database')}
              onMouseLeave={() => setActiveNode(null)}
              className={`p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
                activeNode === 'database' 
                  ? 'bg-[#FA2A55]/20 border-rose-400 shadow-[0_0_30px_rgba(250,42,85,0.3)] scale-105' 
                  : 'bg-black/40 border-white/10 hover:border-[#FA2A55]/40'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#FA2A55]/20 border border-[#FA2A55]/40 flex items-center justify-center text-rose-400 text-xl font-bold">🗄️</div>
                <h4 className="text-white font-black text-lg">DATABASE</h4>
              </div>
              <p className="text-white/60 text-xs leading-relaxed mb-3">Structured & Document data persistence and query optimization.</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">MongoDB</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">PostgreSQL</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-[#FA2A55]/20 text-rose-300 rounded border border-[#FA2A55]/30">MySQL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {technicalSkills.categories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechnicalSkills;
