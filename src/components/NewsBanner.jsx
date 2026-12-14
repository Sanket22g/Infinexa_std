import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IoArrowForward, IoRadioOutline, IoSparkles, IoTimeOutline } from 'react-icons/io5';

const NewsBanner = ({ motionPaused, onFlyToApp }) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  return (
    <section
      id="ai-news"
      aria-labelledby="ai-news-heading"
      className="px-5 sm:px-10 py-12 sm:py-16 border-t border-white/45 dark:border-white/10"
    >
      <motion.div
        initial={animateMotion ? { opacity: 0, y: 18 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
        className="glass-card rounded-[32px] p-5 sm:p-8 border border-white/85 dark:border-white/15 shadow-[0_20px_50px_rgba(28,25,56,0.12)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Info & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <img
                src="/myaiupdate-logo.jpg"
                alt="MyAiUpdate Logo"
                className="w-11 h-11 rounded-2xl object-cover shadow-md border border-white/80"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live AI News Feed
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                <IoTimeOutline />
                Daily 9:00 AM IST
              </span>
            </div>

            <h2
              id="ai-news-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#1c1938] dark:text-white leading-tight mb-3"
            >
              MyAiUpdate —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan dark:from-primeCyan dark:to-white">
                Real-Time AI News &amp; Research
              </span>
            </h2>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
              Stay ahead of every model launch, research paper, and developer release. Powered by autonomous AI agent crowdsourcing, MyAiUpdate delivers crisp synthesized reports on Android (Play Store) in both dark and light modes.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {[
                'AI Agent Crowdsourcing',
                'Synthesized Reports',
                'Research · Releases · Tools',
                'Play Store App',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 border border-slate-200/80 dark:border-white/15 text-xs font-semibold text-[#1c1938] dark:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onFlyToApp('myaiupdate')}
                className="px-5 py-2.5 rounded-full bg-[#1c1938] hover:bg-[#2a2554] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#1c1938] text-xs font-extrabold uppercase tracking-wider shadow-md transition-transform hover:scale-[1.03] cursor-pointer flex items-center gap-2"
              >
                <IoRadioOutline className="text-sm" />
                <span>Explore MyAiUpdate</span>
                <IoArrowForward />
              </button>

              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-studioViolet dark:text-primeCyan">
                <IoSparkles />
                <span>Real-time updates banner</span>
              </span>
            </div>
          </div>

          {/* Right: Full Showcase Banner */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/70 dark:border-white/15 shadow-lg bg-slate-950">
              <img
                src="/myaiupdate-banner.jpg"
                alt="MyAiUpdate Play Store Banner showing dark and light AI news feed screens"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default NewsBanner;
