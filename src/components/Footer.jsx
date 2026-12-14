import React from 'react';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';
import { APPS_DATA } from '../data/appsData';

const Footer = ({ onNavigate, onFlyToApp }) => {
  return (
    <footer className="px-5 sm:px-10 pt-10 pb-28 border-t border-white/45 dark:border-white/10 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="text-xl font-extrabold text-[#1c1938] dark:text-white tracking-tight mb-3">
            INFIN<span className="text-studioViolet dark:text-primeCyan">EXA</span> Studio
          </div>
          <p className="text-slate-600 dark:text-slate-300 max-w-sm mb-5 leading-relaxed text-xs sm:text-sm">
            Building software, local-first AI apps, assistive hardware, and AI solutions to create super marketing stories. Our mission is to empower creators and students globally.
          </p>
          <div className="flex gap-3">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Infinexa Studio Twitter"
              className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-[#1c1938] dark:text-white hover:bg-[#1c1938] hover:text-white dark:hover:bg-primeCyan dark:hover:text-[#1c1938] transition-all"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.linkedin.com/company/infinexa-studio/?viewAsMember=true"
              target="_blank"
              rel="noreferrer"
              aria-label="Infinexa Studio LinkedIn"
              className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-[#1c1938] dark:text-white hover:bg-[#1c1938] hover:text-white dark:hover:bg-primeCyan dark:hover:text-[#1c1938] transition-all"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/sanketghadge/InfinexaStudio"
              target="_blank"
              rel="noreferrer"
              aria-label="Infinexa Studio GitHub"
              className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-[#1c1938] dark:text-white hover:bg-[#1c1938] hover:text-white dark:hover:bg-primeCyan dark:hover:text-[#1c1938] transition-all"
            >
              <FaGithub />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[#1c1938] dark:text-white font-extrabold mb-4 text-xs uppercase tracking-widest">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services & Process' },
              { id: 'projects', label: 'Flagship Products' },
              { id: 'ai-news', label: 'MyAiUpdate Feed' },
              { id: 'about-ai', label: 'About Studio' },
              { id: 'contact', label: 'Contact Us' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="hover:text-studioViolet dark:hover:text-primeCyan transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[#1c1938] dark:text-white font-extrabold mb-4 text-xs uppercase tracking-widest">
            Our Products
          </h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
            {APPS_DATA.map((app) => (
              <li key={app.id}>
                <button
                  type="button"
                  onClick={() => onFlyToApp(app.id)}
                  className="hover:text-studioViolet dark:hover:text-primeCyan transition-colors cursor-pointer text-left"
                >
                  {app.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/45 dark:border-white/10 text-center text-slate-600 dark:text-slate-400 text-xs">
        <p>&copy; {new Date().getFullYear()} Infinexa Studio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
