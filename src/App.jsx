import React, { useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechnicalSkills from './components/TechnicalSkills'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorParticles from './components/CursorParticles'
import SocialDock from './components/SocialDock'

function App() {
  const [heroVideoLoaded, setHeroVideoLoaded] = useState(false);

  return (
    <div className="bg-[#050508] min-h-screen text-white relative font-sans selection:bg-cyan-500 selection:text-black">
      <CursorParticles />
      <SocialDock />
      <Preloader isHeroVideoLoaded={heroVideoLoaded} />
      <Navbar />
      <Hero onVideoLoaded={() => setHeroVideoLoaded(true)} />
      <About />
      <TechnicalSkills />
      <Services />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
