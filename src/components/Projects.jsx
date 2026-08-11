import React from 'react';
import { projects, socialLinks } from '../data/portfolioData';

// Conceptual Visual 1: Full-Stack Web Dashboard Browser Frame
const FullStackVisualizer = () => (
  <div className="w-full rounded-2xl bg-zinc-950 border border-white/10 overflow-hidden shadow-2xl font-mono text-xs select-none">
    {/* Browser Bar */}
    <div className="bg-zinc-900 px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
        <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
        <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
      </div>
      <div className="px-3 py-1 bg-black/60 rounded-full border border-white/10 text-zinc-400 text-[10px] flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        https://localhost:3000/app/dashboard
      </div>
      <div className="text-zinc-500 text-[10px]">React + Express</div>
    </div>
    
    {/* Dashboard Conceptual Interface */}
    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="bg-zinc-900/90 border border-[#FA2A55]/30 p-3 rounded-xl col-span-2">
        <div className="flex justify-between items-center mb-2">
          <span className="text-rose-400 font-bold text-[11px]">API Metrics & Dynamic State</span>
          <span className="text-emerald-400 text-[10px]">HTTP 200 OK</span>
        </div>
        <div className="h-16 flex items-end gap-1.5 pt-2">
          {[40, 65, 30, 85, 95, 60, 75, 90, 100].map((h, i) => (
            <div key={i} className="flex-1 bg-[#FA2A55]/30 rounded-t border-t border-[#FA2A55]" style={{ height: `${h}%` }}></div>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900/90 border border-white/10 p-3 rounded-xl flex flex-col justify-between">
        <div>
          <span className="text-zinc-400 text-[10px] block mb-1">Database Sync</span>
          <div className="text-white font-bold text-sm">MongoDB Connected</div>
        </div>
        <div className="text-[10px] text-zinc-500">Mongoose Schema Active</div>
      </div>
    </div>
  </div>
);

// Conceptual Visual 2: Next.js & TypeScript Component Architecture
const NextTSVisualizer = () => (
  <div className="w-full rounded-2xl bg-zinc-950 border border-white/10 overflow-hidden shadow-2xl font-mono text-xs select-none p-5">
    <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-3">
      <span className="text-rose-400 font-bold text-[11px]">App Router Architecture</span>
      <span className="text-zinc-400 text-[10px]">Strict TypeScript Interface</span>
    </div>
    
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
      <div className="p-3 bg-rose-950/30 border border-[#FA2A55]/30 rounded-xl">
        <span className="text-rose-300 font-bold block mb-1 text-[11px]">Server Component</span>
        <span className="text-zinc-400 text-[10px]">Async Data Fetching</span>
      </div>
      <div className="p-3 bg-zinc-900 border border-white/10 rounded-xl">
        <span className="text-white font-bold block mb-1 text-[11px]">Client Hydration</span>
        <span className="text-zinc-400 text-[10px]">Interactive UI State</span>
      </div>
      <div className="p-3 bg-rose-950/30 border border-[#FA2A55]/30 rounded-xl">
        <span className="text-rose-300 font-bold block mb-1 text-[11px]">PostgreSQL ORM</span>
        <span className="text-zinc-400 text-[10px]">Typed Queries</span>
      </div>
    </div>
  </div>
);

// Conceptual Visual 3: REST API Architecture Diagram
const APIVisualizer = () => (
  <div className="w-full rounded-2xl bg-zinc-950 border border-white/10 overflow-hidden shadow-2xl font-mono text-xs select-none p-5">
    <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-3">
      <span className="text-rose-400 font-bold text-[11px]">REST API Endpoint Controller</span>
      <span className="text-zinc-400 text-[10px]">Node.js / Express Engine</span>
    </div>
    
    <div className="flex items-center justify-between gap-2 text-center text-[10px]">
      <div className="p-2.5 bg-zinc-900 border border-emerald-500/30 rounded-lg text-emerald-400 font-bold flex-1">
        Client Req
      </div>
      <span className="text-zinc-600">→</span>
      <div className="p-2.5 bg-zinc-900 border border-[#FA2A55]/30 rounded-lg text-rose-400 font-bold flex-1">
        Express Router
      </div>
      <span className="text-zinc-600">→</span>
      <div className="p-2.5 bg-zinc-900 border border-purple-500/30 rounded-lg text-purple-400 font-bold flex-1">
        Middleware
      </div>
      <span className="text-zinc-600">→</span>
      <div className="p-2.5 bg-zinc-900 border border-rose-500/30 rounded-lg text-rose-300 font-bold flex-1">
        JSON Res
      </div>
    </div>
  </div>
);

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const ProjectCard = ({ project, aosDelay }) => (
  <div 
    data-aos="fade-up"
    data-aos-delay={aosDelay}
    className={`relative rounded-3xl p-[1px] group transition-all duration-500 ${
      project.isFlagship 
        ? 'bg-gradient-to-br from-[#FA2A55]/50 via-white/10 to-rose-500/30 hover:from-[#FA2A55] hover:via-rose-500/30 hover:to-rose-500/60' 
        : 'bg-white/10 hover:bg-white/20'
    }`}
  >
    <div className={`rounded-3xl p-6 md:p-10 h-full backdrop-blur-md transition-all duration-500 flex flex-col justify-between ${
      project.isFlagship 
        ? 'bg-[#0f0f0f]/95 group-hover:bg-[#0f0f0f]/90' 
        : 'bg-[#111111]/90 group-hover:bg-[#111111]/80'
    }`}>
      
      <div>
        {/* Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-rose-400 bg-rose-500/10 px-3.5 py-1 rounded-full border border-rose-500/20">
            {project.badge}
          </span>
          <span className="text-xs font-mono text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            {project.projectType}
          </span>
        </div>

        {/* Project Title & Number */}
        <div className="flex items-baseline gap-4 mb-4">
          <span className="text-5xl font-black text-white/10 font-serif italic">{project.number}</span>
          <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{project.title}</h3>
        </div>

        {/* Project Description */}
        <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6 font-medium">
          {project.description}
        </p>

        {/* Conceptual Visualizer Display */}
        <div className="mb-6">
          {project.conceptualType === 'dashboard' && <FullStackVisualizer />}
          {project.conceptualType === 'analytics' && <NextTSVisualizer />}
          {project.conceptualType === 'api' && <APIVisualizer />}
        </div>

        {/* Key Features List */}
        <div className="mb-6 bg-black/40 border border-white/10 p-4 rounded-2xl">
          <span className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider block mb-2">Key Implementation Highlights:</span>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.features.map((feat, i) => (
              <li key={i} className="flex items-center gap-2 text-white/80 text-xs font-medium">
                <span className="text-rose-400">⚡</span> {feat}
              </li>
            ))}
          </ul>
        </div>

        {/* Key Learnings */}
        <div className="mb-6 text-xs text-white/50 font-mono italic">
          💡 <span className="text-white/80">Learning Outcome:</span> {project.learnings}
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.techTags.map((tag) => (
            <span 
              key={tag}
              className="px-3 py-1 text-xs font-bold text-white/70 bg-white/5 rounded-full border border-white/10 hover:bg-rose-500/20 hover:border-rose-500/30 hover:text-rose-300 transition-all duration-300 cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
        {project.links.github && (
          <a 
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FA2A55] text-white text-xs font-bold hover:bg-rose-600 hover:shadow-[0_0_20px_rgba(250,42,85,0.4)] transition-all duration-300"
          >
            <GitHubIcon />
            View Repository / Code
          </a>
        )}

        {project.links.demo && (
          <a 
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold hover:bg-white/20 transition-all duration-300"
          >
            <ExternalLinkIcon />
            Live Demo
          </a>
        )}
      </div>

    </div>
  </div>
);

const Projects = () => {
  return (
    <section id="work" className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-8 shadow-sm bg-white/5 backdrop-blur-sm">
            Selected Builds
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            Personal & Academic <br className="hidden md:block" />Web Development Builds
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-lg font-medium leading-relaxed">
            Hands-on applications built to explore full-stack architecture, REST APIs, database schemas, and modern frontend design patterns.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              aosDelay={String((index + 1) * 100)}
            />
          ))}
        </div>

        {/* GitHub Repository CTA */}
        <div data-aos="fade-up" data-aos-delay="400" className="mt-16 flex justify-center">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-all duration-500 group"
          >
            <GitHubIcon />
            Explore Full GitHub Profile
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
