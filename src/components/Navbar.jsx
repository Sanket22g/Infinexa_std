import React from 'react';
import { motion } from 'framer-motion';
import {
  IoSunnyOutline,
  IoMoonOutline,
  IoPauseOutline,
  IoPlayOutline,
  IoArrowForward,
} from 'react-icons/io5';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about-ai', label: 'Architecture' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ activeSection, onNavigate, motionPaused, toggleMotionPaused }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40">
      {/* Signature Top Electric Mint Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
        {/* Left: Brand Logo + Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-black border border-black/10 dark:border-white/20 shadow-sm group-hover:scale-105 transition-transform">
            <img
              src="/infinexa_studio.jpg"
              alt="Infinexa Studio"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0b0d12] dark:text-white">
            Infinexa<span className="text-studioPink">.</span>Studio
          </span>
        </a>

        {/* Center: Clean Pill Navigation (matches Reply.Bot header pill) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full studio-nav-pill"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-emerald-950 dark:text-emerald-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0b0d12] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="top-nav-mint-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-emerald-400/35 dark:bg-emerald-400"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Utility Toggles + Magenta CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleMotionPaused}
            aria-label={motionPaused ? 'Resume 3D animations' : 'Pause 3D animations'}
            title={motionPaused ? 'Resume 3D animations' : 'Pause 3D animations'}
            className="w-9 h-9 rounded-full studio-nav-pill flex items-center justify-center text-[#0b0d12] dark:text-white hover:scale-105 transition-transform cursor-pointer"
          >
            {motionPaused ? <IoPlayOutline /> : <IoPauseOutline />}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-9 h-9 rounded-full studio-nav-pill flex items-center justify-center text-[#0b0d12] dark:text-amber-300 hover:scale-105 transition-transform cursor-pointer"
          >
            {theme === 'dark' ? <IoSunnyOutline /> : <IoMoonOutline />}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="hidden sm:inline-flex px-4 py-2 rounded-full text-xs font-semibold text-[#0b0d12] dark:text-white hover:text-studioPink transition-colors cursor-pointer"
          >
            Apps
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-4 sm:px-5 py-2.5 rounded-xl bg-studioPink hover:bg-pink-600 text-white text-xs font-bold shadow-[0_8px_22px_rgba(236,72,153,0.35)] transition-all hover:scale-[1.03] cursor-pointer inline-flex items-center gap-1.5"
          >
            <span>Start Project</span>
            <IoArrowForward className="hidden sm:inline" />
          </button>
        </div>
      </div>

      {/* Mobile Compact Pill Nav */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden mx-4 mb-2 px-2 py-1 rounded-full studio-nav-pill flex items-center justify-around overflow-x-auto no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                isActive
                  ? 'bg-emerald-400/35 dark:bg-emerald-400 text-emerald-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
