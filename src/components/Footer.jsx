import React from 'react';
import { FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 border-t border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#0b0d14]/90 py-10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-black border border-black/10 dark:border-white/20">
            <img src="/infinexa_studio.jpg" alt="Infinexa Studio" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-[#0b0d12] dark:text-white">
              Infinexa<span className="text-studioPink">.</span>Studio
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              &copy; {new Date().getFullYear()} Infinexa Studio. All rights reserved.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-300">
          {[
            { id: 'home', label: 'Home' },
            { id: 'services', label: 'Services' },
            { id: 'projects', label: 'Working Projects' },
            { id: 'about-ai', label: 'Standards' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="hover:text-studioPink transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="https://x.com/we_InfinexaS"
            target="_blank"
            rel="noreferrer"
            aria-label="Infinexa Studio on X (Twitter)"
            className="w-9 h-9 rounded-full studio-card flex items-center justify-center text-[#0b0d12] dark:text-white hover:text-studioPink transition-colors"
          >
            <FaTwitter className="text-sm" />
          </a>
          <a
            href="https://www.linkedin.com/company/infinexa-studio/?viewAsMember=true"
            target="_blank"
            rel="noreferrer"
            aria-label="Infinexa Studio LinkedIn"
            className="w-9 h-9 rounded-full studio-card flex items-center justify-center text-[#0b0d12] dark:text-white hover:text-studioPink transition-colors"
          >
            <FaLinkedin className="text-sm" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
