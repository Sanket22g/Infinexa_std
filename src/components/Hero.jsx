import React from 'react';
import { IoArrowForward, IoCubeOutline } from 'react-icons/io5';

const Hero = ({ onNavigate }) => {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-5.5rem)] flex flex-col justify-between pt-4 pb-10 overflow-hidden"
    >
      {/* Top Row: (01) + Clear Company Display Headline Left + Metrics Right */}
      <div className="max-w-[1380px] w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-20">
        <div className="lg:col-span-8">
          <span className="inline-block font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            (01)
          </span>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[82px] font-bold uppercase tracking-[-0.03em] leading-[0.94] text-[#0b0d12] dark:text-white">
            <span className="inline-block bg-[#22c55e] text-[#0b0d12] px-2 -mx-1">
              NEXT-GEN
            </span>{' '}
            APPS
            <br />
            BUILT FOR SCALE
          </h1>
        </div>

        <div className="lg:col-span-4 flex flex-col lg:items-end text-left lg:text-right gap-5 pt-2">
          <div>
            <div className="flex lg:justify-end items-center gap-2 mb-1">
              <div className="flex -space-x-2">
                <img
                  src="/infinexa_studio.jpg"
                  alt="Infinexa Studio"
                  className="w-7 h-7 rounded-full object-cover border-2 border-white dark:border-[#090a0f]"
                />
                <img
                  src="/iomess-logo.jpg"
                  alt="IOMess"
                  className="w-7 h-7 rounded-full object-cover border-2 border-white dark:border-[#090a0f]"
                />
                <img
                  src="/meritmap.jpg"
                  alt="MeritMap"
                  className="w-7 h-7 rounded-full object-cover border-2 border-white dark:border-[#090a0f]"
                />
              </div>
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#0b0d12] dark:text-white">
                06
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              working software &amp; AI products
            </p>
          </div>

          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#0b0d12] dark:text-white">
              4 Core
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              AI · Android · BLE Mesh · Cloud engineering
            </p>
          </div>
        </div>
      </div>

      {/* Center Stage: Horizontal Ticker sits BEHIND the 3D Mascot (z-[5] < canvas z-10) */}
      <div className="relative w-full my-auto py-8 sm:py-12 flex items-center justify-center">
        <div
          aria-hidden="true"
          className="relative z-[5] w-full bg-white/85 dark:bg-white/[0.06] border-y border-black/10 dark:border-white/10 py-3.5 overflow-hidden"
        >
          <div className="ticker-track flex whitespace-nowrap gap-10 font-mono text-xs sm:text-sm font-semibold tracking-wider text-slate-500 dark:text-slate-300">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 shrink-0">
                <span>
                  WORKING PROJECTS <strong className="text-[#0b0d12] dark:text-white">06</strong>
                </span>
                <span className="text-emerald-500">//</span>
                <span>
                  OFFLINE BLE MESH <strong className="text-[#0b0d12] dark:text-white">IOMESS</strong>
                </span>
                <span className="text-studioPink">//</span>
                <span>
                  AI SECOND BRAIN <strong className="text-[#0b0d12] dark:text-white">REMEMBERX</strong>
                </span>
                <span className="text-emerald-500">//</span>
                <span>
                  REAL-TIME AI <strong className="text-[#0b0d12] dark:text-white">MYAIUPDATE</strong>
                </span>
                <span className="text-studioPink">//</span>
                <span>
                  SCROLL TO FLY <strong className="text-[#0b0d12] dark:text-white">3D CAMERA</strong>
                </span>
                <span className="text-emerald-500">//</span>
              </div>
            ))}
          </div>
        </div>

        {/* Open pocket for the 3D Mascot */}
        <div className="h-[195px] sm:h-[235px] w-full pointer-events-none" />
      </div>

      {/* Bottom Row: Company Pitch + CTA Left, Bold Display Headline Right */}
      <div className="max-w-[1380px] w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end relative z-20">
        <div className="lg:col-span-5">
          <p className="text-base sm:text-lg font-medium text-[#0b0d12] dark:text-slate-200 leading-snug mb-5 max-w-md">
            We design and engineer mobile apps, offline mesh AI, and scalable software platforms.
            <span className="block text-slate-500 dark:text-slate-400 text-sm mt-1">
              Built for reliability, speed, and modern UX.
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group pl-6 pr-2 py-2 rounded-2xl bg-studioPink hover:bg-pink-600 text-white text-sm font-bold shadow-[0_12px_28px_rgba(236,72,153,0.38)] transition-all hover:scale-[1.02] cursor-pointer inline-flex items-center gap-4"
            >
              <span>Start a project</span>
              <span className="w-9 h-9 rounded-xl bg-white text-[#0b0d12] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <IoArrowForward />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="px-5 py-3 rounded-2xl studio-card text-xs sm:text-sm font-bold text-[#0b0d12] dark:text-white hover:border-emerald-500 transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <IoCubeOutline className="text-emerald-500 text-base" />
              <span>Working Projects</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 text-left lg:text-right">
          <div className="font-display text-5xl sm:text-7xl lg:text-[82px] font-bold uppercase tracking-[-0.03em] leading-[0.94] text-[#0b0d12] dark:text-white">
            AI &amp; SOFTWARE
            <br />
            STUDIO
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
