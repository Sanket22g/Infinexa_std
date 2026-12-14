import React, { useState, useEffect, useCallback } from 'react';
import Navbar, { FloatingBottomNav } from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import NewsBanner from './components/NewsBanner';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppId, setSelectedAppId] = useState('rememberx');
  const [motionPaused, setMotionPaused] = useState(false);
  const [chatOpenSignal, setChatOpenSignal] = useState(0);

  const navigateToSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleFlyToApp = useCallback((appId) => {
    setSelectedAppId(appId);
    navigateToSection('projects');
  }, [navigateToSection]);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'projects', 'ai-news', 'about-ai', 'contact'];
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
      <AIChatBot openSignal={chatOpenSignal} />

      <div
        className={`relative min-h-screen w-full overflow-x-clip bg-gradient-to-br from-[#cfc8f5] via-[#ded8f8] to-[#c7d7f9] dark:from-[#090814] dark:via-[#110f29] dark:to-[#0c1324] text-[#1c1938] dark:text-white font-sans transition-colors duration-300 py-4 sm:py-8 px-3 sm:px-6 lg:px-10 ${
          motionPaused ? 'is-paused' : ''
        }`}
      >
        {/* Skip link for keyboard navigation */}
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-50 px-4 py-2 rounded-full bg-[#1c1938] text-white font-bold shadow-lg"
        >
          Skip to main content
        </a>

        {/* Ambient 3D Gradient Spheres positioned behind the Glass OS Frame */}
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="orb-drift-1 absolute -top-24 -right-12 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#a855f7,#6d28d9_60%,#3b0764)] opacity-90 dark:opacity-55 shadow-[0_30px_90px_rgba(109,40,217,0.45)]" />
          <div className="orb-drift-2 absolute top-[26%] -right-20 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#5eead4,#0d9488_65%,#115e59)] opacity-85 dark:opacity-45" />
          <div className="orb-drift-3 absolute top-[32%] -left-24 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#f472b6,#db2777_60%,#831843)] opacity-85 dark:opacity-45" />
          <div className="orb-drift-1 absolute -bottom-28 right-[4%] w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#fde047,#f97316_55%,#dc2626)] opacity-85 dark:opacity-40" />
          <div className="orb-drift-2 absolute -bottom-24 left-[12%] w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#93c5fd,#6366f1_60%,#312e81)] opacity-55 dark:opacity-35" />
        </div>

        {/* Main Frosted Glass Dashboard Container (full width, no left rail) */}
        <div className="relative z-10 max-w-[1360px] mx-auto glass-shell rounded-[32px] flex flex-col overflow-x-clip min-h-[calc(100vh-4rem)]">
          <Navbar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            motionPaused={motionPaused}
            toggleMotionPaused={() => setMotionPaused((p) => !p)}
            onNavigate={navigateToSection}
          />

          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <Hero
              motionPaused={motionPaused}
              onFlyToApp={handleFlyToApp}
              onNavigate={navigateToSection}
            />
            <Services
              motionPaused={motionPaused}
              onFlyToApp={handleFlyToApp}
              onNavigate={navigateToSection}
            />
            <Projects
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedAppId={selectedAppId}
              setSelectedAppId={setSelectedAppId}
              motionPaused={motionPaused}
              onFlyToApp={handleFlyToApp}
            />
            <NewsBanner motionPaused={motionPaused} onFlyToApp={handleFlyToApp} />
            <About motionPaused={motionPaused} />
            <Contact />
          </main>

          <Footer onNavigate={navigateToSection} onFlyToApp={handleFlyToApp} />
        </div>

        {/* Floating Bottom Glassmorphic Fly Navbar */}
        <FloatingBottomNav
          activeSection={activeSection}
          onNavigate={navigateToSection}
          onOpenAssistant={() => setChatOpenSignal((n) => n + 1)}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
