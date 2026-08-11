import React, { useState, useEffect } from 'react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const CONNECT_MESSAGE = "Hi Waseem, I saw your developer portfolio and would like to connect regarding a web development project / opportunity.";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Ecosystem', href: '#expertise' },
    { name: 'Process', href: '#process' },
    { name: 'Builds', href: '#work' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' }
  ];

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const handleConnect = async (e) => {
    e.preventDefault();
    if (socialLinks.email) {
      window.location.href = `mailto:${socialLinks.email}?subject=Web Development Inquiry&body=${encodeURIComponent(CONNECT_MESSAGE)}`;
      showToast('Opening email client…');
    }
  };

  return (
    <>
      {/* Toast Notification */}
      <div
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-[99999] px-6 py-3 rounded-full bg-[#FA2A55] text-white text-sm font-bold shadow-[0_8px_30px_rgba(250,42,85,0.4)] transition-all duration-500 pointer-events-none whitespace-nowrap ${
          toastVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        {toastMessage}
      </div>

      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isOpen
            ? 'bg-[#FA2A55] py-4'
            : isScrolled
              ? 'bg-[#0a0a0c]/80 backdrop-blur-md border-b border-white/5 py-4 shadow-xl'
              : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">

          {/* Brand Logo */}
          <div className="flex items-center">
            <a href="#" className="text-white text-2xl font-black tracking-tight whitespace-nowrap group">
              {personalInfo.brandName}<span className="text-[#FA2A55] group-hover:text-white transition-colors">.</span>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/80 hover:text-white font-medium text-sm tracking-wide relative group transition-colors duration-300"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FA2A55] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right Action Button */}
          <div className="hidden md:block">
            <button
              onClick={handleConnect}
              className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 hover:shadow-[0_0_15px_rgba(250,42,85,0.2)] transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              Collaborate
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none p-2"
              aria-label="Toggle Navigation Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Menu */}
        <div
          className={`md:hidden absolute top-full left-0 w-full transition-all duration-300 overflow-hidden ${
            isOpen ? 'max-h-96 py-4 opacity-100 bg-[#FA2A55] shadow-2xl' : 'max-h-0 opacity-0 bg-transparent'
          }`}
        >
          <div className="flex flex-col px-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-black font-bold text-lg border-b border-white/20 pb-2 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 pb-2">
              <button
                onClick={(e) => { setIsOpen(false); handleConnect(e); }}
                className="inline-block px-6 py-3 rounded-full bg-white text-[#FA2A55] font-black hover:bg-black hover:text-white transition-colors w-full text-center shadow-lg cursor-pointer"
              >
                Collaborate
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
