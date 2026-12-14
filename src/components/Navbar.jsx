import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  IoHome,
  IoBriefcaseOutline,
  IoRocketOutline,
  IoSparklesOutline,
  IoMailOutline,
  IoHelpCircleOutline,
  IoSearchOutline,
  IoSunnyOutline,
  IoMoonOutline,
  IoPauseOutline,
  IoPlayOutline,
  IoCloseOutline,
} from 'react-icons/io5';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: IoHome },
  { id: 'services', label: 'Services', icon: IoBriefcaseOutline },
  { id: 'projects', label: 'Products', icon: IoRocketOutline },
  { id: 'about-ai', label: 'Studio', icon: IoSparklesOutline },
  { id: 'contact', label: 'Contact', icon: IoMailOutline },
];

/**
 * Floating Bottom Glassmorphic Fly Navbar (desktop & mobile)
 */
export const FloatingBottomNav = ({ activeSection, onNavigate, onOpenAssistant }) => {
  return (
    <div className="fixed bottom-4 sm:bottom-6 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <motion.nav
        aria-label="Primary"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-2.5 py-2 rounded-full bg-white/65 dark:bg-[#171433]/75 backdrop-blur-2xl border border-white/80 dark:border-white/15 shadow-[0_18px_45px_rgba(28,25,56,0.22)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative px-3.5 sm:px-5 py-2.5 rounded-full flex items-center gap-2 text-xs font-bold transition-colors cursor-pointer ${
                isActive
                  ? 'text-white dark:text-[#1c1938]'
                  : 'text-slate-700 dark:text-slate-200 hover:text-[#1c1938] dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-fly-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#1c1938] via-[#4338ca] to-studioViolet dark:from-white dark:via-cyan-200 dark:to-primeCyan shadow-[0_8px_20px_rgba(79,70,229,0.35)]"
                />
              )}
              <Icon className="relative z-10 text-base shrink-0" />
              <span className="relative z-10 hidden sm:inline whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}

        <div aria-hidden="true" className="w-px h-6 bg-slate-300/70 dark:bg-white/15 mx-1" />

        <button
          type="button"
          onClick={onOpenAssistant}
          aria-label="Ask Infinexa AI Assistant"
          title="Ask Infinexa AI"
          className="px-3 sm:px-4 py-2.5 rounded-full bg-white/70 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 border border-white/80 dark:border-white/15 text-[#1c1938] dark:text-primeCyan text-xs font-extrabold flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
        >
          <IoHelpCircleOutline className="text-base" />
          <span className="hidden md:inline">Ask AI</span>
        </button>
      </motion.nav>
    </div>
  );
};

const Navbar = ({ searchQuery, setSearchQuery, motionPaused, toggleMotionPaused, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [searchFocused, setSearchFocused] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onNavigate('projects');
  };

  return (
    <header className="relative z-30 px-5 sm:px-10 pt-5 pb-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/40 dark:border-white/10">
      {/* Brand Logo + Wordmark */}
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('home');
        }}
        className="flex items-center gap-3 group"
      >
        <div className="w-11 h-11 rounded-2xl overflow-hidden border border-white/80 dark:border-white/20 bg-black shrink-0 shadow-md group-hover:scale-105 transition-transform">
          <img
            src="/infinexa_studio.jpg"
            alt="Infinexa Studio"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#1c1938] dark:text-white leading-none">
            INFINEXA <span className="font-semibold text-studioViolet dark:text-primeCyan">STUDIO</span>
          </span>
          <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-slate-500 dark:text-slate-400 mt-1">
            AI Solutions · Apps · Hardware
          </span>
        </div>
      </a>

      {/* Glass Search Pill */}
      <search className="order-3 md:order-2 w-full md:w-auto flex-1 max-w-sm">
        <form
          onSubmit={handleSearchSubmit}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
            searchFocused
              ? 'bg-white/95 dark:bg-white/15 ring-2 ring-studioViolet/50 shadow-md'
              : 'bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/15'
          } border border-white/80 dark:border-white/15`}
        >
          <label htmlFor="studio-app-search" className="visually-hidden">
            Search apps, features, or tech stack
          </label>
          <input
            id="studio-app-search"
            type="search"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search apps, ESP32, RememberX..."
            autocorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="w-full bg-transparent text-sm text-[#1c1938] dark:text-white placeholder-slate-500 dark:placeholder-slate-400 outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="text-slate-500 hover:text-[#1c1938] dark:text-slate-300 dark:hover:text-white cursor-pointer p-0.5"
            >
              <IoCloseOutline className="text-lg" />
            </button>
          ) : null}
          <button
            type="submit"
            aria-label="Search apps"
            className="text-[#1c1938] dark:text-white hover:text-studioViolet dark:hover:text-primeCyan transition-colors cursor-pointer p-0.5"
          >
            <IoSearchOutline className="text-base" />
          </button>
        </form>
      </search>

      {/* Top Right Controls */}
      <div className="order-2 md:order-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleMotionPaused}
          aria-label={motionPaused ? 'Play ambient animations' : 'Pause ambient animations'}
          title={motionPaused ? 'Resume ambient animations' : 'Pause ambient animations'}
          className="w-9 h-9 rounded-full bg-white/70 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-white/80 dark:border-white/15 text-[#1c1938] dark:text-white flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer"
        >
          {motionPaused ? <IoPlayOutline className="text-base" /> : <IoPauseOutline className="text-base" />}
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="w-9 h-9 rounded-full bg-white/70 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-white/80 dark:border-white/15 text-[#1c1938] dark:text-amber-300 flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer"
        >
          {theme === 'dark' ? <IoSunnyOutline className="text-base" /> : <IoMoonOutline className="text-base" />}
        </button>

        <button
          type="button"
          onClick={() => onNavigate('services')}
          className="px-4 sm:px-5 py-2 rounded-full bg-[#1c1938] hover:bg-[#2a2554] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#1c1938] text-xs font-bold tracking-wider uppercase shadow-[0_8px_20px_rgba(28,25,56,0.22)] transition-transform hover:scale-[1.03] cursor-pointer"
        >
          Services
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="hidden sm:inline-flex px-4 sm:px-5 py-2 rounded-full bg-white/65 hover:bg-white dark:bg-white/15 dark:hover:bg-white/25 border border-white/80 dark:border-white/20 text-[#1c1938] dark:text-white text-xs font-bold tracking-wider uppercase transition-transform hover:scale-[1.03] cursor-pointer"
        >
          Start Project
        </button>
      </div>
    </header>
  );
};

export default Navbar;
