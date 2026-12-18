import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Scene3DFly from './components/Scene3DFly';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [motionPaused, setMotionPaused] = useState(false);

  const navigateToSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'projects', 'about-ai', 'contact'];
    const handleScroll = () => {
      const scrollCenter = window.scrollY + window.innerHeight * 0.35;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollCenter) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ThemeProvider>
      <div
        className={`relative min-h-screen w-full bg-[#f3f4f6] dark:bg-[#090a0f] text-[#0b0d12] dark:text-white font-sans transition-colors duration-300 ${
          motionPaused ? 'is-paused' : ''
        }`}
      >
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-50 px-4 py-2 rounded-full bg-[#0b0d12] text-white font-bold shadow-lg"
        >
          Skip to main content
        </a>

        {/* Real-Time Three.js 3D Mascot, Spaceship & Fly-Camera on Scroll */}
        <Scene3DFly motionPaused={motionPaused} />

        {/* Editorial Top Navigation */}
        <Navbar
          activeSection={activeSection}
          onNavigate={navigateToSection}
          motionPaused={motionPaused}
          toggleMotionPaused={() => setMotionPaused((p) => !p)}
        />

        {/* Main Content Sections */}
        <main id="main-content" tabIndex={-1} className="relative outline-none">
          <Hero onNavigate={navigateToSection} />
          <Services onNavigate={navigateToSection} motionPaused={motionPaused} />
          <Projects motionPaused={motionPaused} />
          <About motionPaused={motionPaused} />
          <Contact />
        </main>

        <div className="relative z-20">
          <Footer onNavigate={navigateToSection} />
        </div>
        <AIChatBot />
      </div>
    </ThemeProvider>
  );
}

export default App;
