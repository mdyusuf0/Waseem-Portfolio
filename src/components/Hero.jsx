import React, { useRef, useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import heroVideo from '../assets/hero/waseem-video.mp4';
import heroPoster from '../assets/hero/waseem-poster.png';
import { heroContent } from '../data/portfolioData';

const Hero = ({ onVideoLoaded }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  const handleVideoLoad = () => {
    if (!isVideoReady) {
      setIsVideoReady(true);
      if (onVideoLoaded) {
        onVideoLoaded();
      }
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      if (video.readyState >= 2) {
        handleVideoLoad();
      }
    }
  }, []);

  const toggleVideo = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.muted = false;
        setIsMuted(false);
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.warn("Autoplay or play was blocked:", err);
        });
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black font-sans">
      {/* Background Poster — Full Original Brightness */}
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center z-0 transition-opacity duration-1000"
        style={{ 
          backgroundImage: `url(${heroPoster})`,
          backgroundPosition: '50% 20%'
        }}
      />

      {/* Background Video — Full Original Brightness */}
      <video
        ref={videoRef}
        loop
        muted={isMuted}
        playsInline
        onLoadedData={handleVideoLoad}
        onCanPlay={handleVideoLoad}
        className={`absolute top-0 left-0 w-full h-full object-cover z-0 transition-opacity duration-1000 ${
          isVideoReady ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ objectPosition: '50% 20%' }}
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Hero Content Container — Placed comfortably down below header */}
      <div className="absolute inset-0 z-20 px-6 pt-36 md:pt-44 pb-12 md:px-16 max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start text-left w-full pointer-events-none">
        
        {/* Left Side: Tag, Headline & Action Buttons */}
        <div className="flex flex-col items-start text-left max-w-xl w-full z-20 mb-8 md:mb-0 pointer-events-auto">

          {/* Student & Full-Stack Tag */}
          <div 
            data-aos="fade-down"
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E50914] border border-red-500 text-white text-[11px] font-mono font-semibold mb-4 backdrop-blur-md shadow-[0_4px_16px_rgba(229,9,20,0.4)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            Computer Science Student & Developer
          </div>

          {/* Solid Pure White Headline */}
          <h1 
            data-aos="fade-up"
            className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 tracking-tight leading-[1.2] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <span className="text-white font-extrabold block mb-1">
              {heroContent.greeting},
            </span> 
            <span className="text-white font-extrabold block">
              {heroContent.titleHighlight}
            </span>
          </h1>

          {/* CTA Buttons */}
          <div 
            data-aos="fade-up"
            data-aos-delay="200"
            className="flex flex-row flex-wrap items-center justify-start gap-3 w-full"
          >
            {/* Primary Button */}
            <a 
              href={heroContent.ctaPrimary.href}
              className="px-5 py-3 text-xs md:text-sm rounded-full bg-white text-black font-extrabold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
            >
              {heroContent.ctaPrimary.text}
            </a>
            
            {/* Secondary Button */}
            <a 
              href={heroContent.ctaSecondary.href}
              className="px-5 py-3 text-xs md:text-sm rounded-full bg-black/60 border border-white/60 text-white font-bold hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
            >
              {heroContent.ctaSecondary.text}
            </a>
          </div>
        </div>

        {/* Right Side: Play Reel Button with Audio Control */}
        <div 
          data-aos="zoom-in"
          data-aos-delay="400"
          className="flex flex-row md:flex-col items-center md:items-end gap-3 cursor-pointer group self-start md:self-auto z-20 pointer-events-auto"
          onClick={toggleVideo}
        >
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/50 bg-black/40 backdrop-blur-md flex justify-center items-center group-hover:scale-110 group-hover:bg-[#E50914] transition-all duration-500 shadow-[0_4px_25px_rgba(0,0,0,0.6)] group-hover:shadow-[0_0_35px_rgba(229,9,20,0.8)]">
            {!isPlaying ? (
              // Play Icon
              <svg className="w-5 h-5 md:w-7 md:h-7 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              // Pause Icon
              <svg className="w-5 h-5 md:w-7 md:h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            )}
          </div>
          <div className="flex flex-col items-start md:items-end">
            <span className="text-white text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {!isPlaying ? "Play Reel with Sound" : "Pause Reel"}
            </span>
            {isPlaying && (
              <span className="text-red-500 text-[9px] font-mono font-bold tracking-wider animate-pulse drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                🔊 Sound Active
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div 
        data-aos="fade-up"
        data-aos-delay="600"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="animate-bounce flex flex-col items-center gap-1 opacity-80">
          <span className="text-[10px] font-mono tracking-widest text-white/70 uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">Scroll</span>
          <svg 
            className="w-5 h-5 text-[#E50914] drop-shadow-[0_0_8px_rgba(229,9,20,0.8)]" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2.5" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
