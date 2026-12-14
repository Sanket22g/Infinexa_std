import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { IoClose } from 'react-icons/io5';

const Loader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 4;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(onLoadingComplete, 350);
      }
      setProgress(current);
    }, 45);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  const handleVideoEnded = () => {
    setProgress(100);
    setTimeout(onLoadingComplete, 300);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#d8d3f2] dark:bg-[#090814] text-[#1c1938] dark:text-white px-4 overflow-hidden transition-colors duration-300"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
    >
      {/* Floating Vibrant Gradient Spheres */}
      <div className="absolute -top-24 -right-16 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-500 opacity-70 blur-[2px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-16 w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-pink-500 via-rose-500 to-orange-400 opacity-65 blur-[2px] pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[240px] h-[240px] rounded-full bg-gradient-to-tr from-teal-400 to-cyan-300 opacity-60 pointer-events-none" />

      {/* Skip Button */}
      <motion.button
        type="button"
        onClick={onLoadingComplete}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="absolute top-6 right-6 z-20 px-4 py-2 rounded-full glass-card text-xs font-bold text-[#1c1938] dark:text-white hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer"
      >
        <span>Skip Intro</span>
        <IoClose className="text-sm" />
      </motion.button>

      {/* Center Frosted Glass Card */}
      <div className="relative z-10 glass-shell rounded-[32px] p-6 sm:p-8 flex flex-col items-center max-w-lg w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/60 dark:border-white/20 bg-black shadow-2xl"
        >
          <video
            ref={videoRef}
            src="/logo_animation.mp4"
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnded}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 text-center"
        >
          <div className="text-2xl sm:text-3xl font-extrabold tracking-[0.2em] uppercase text-[#1c1938] dark:text-white">
            INFINEXA STUDIO
          </div>
          <div className="text-xs font-semibold tracking-widest text-studioViolet dark:text-primeCyan uppercase mt-1">
            Agentic AI · Mobile OS · Smart Hardware
          </div>
        </motion.div>

        <div className="w-full max-w-xs mt-6">
          <div
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Loading Infinexa Studio"
            className="relative h-2 bg-white/50 dark:bg-white/10 rounded-full overflow-hidden border border-white/70 dark:border-white/15"
          >
            <div
              className="h-full bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan rounded-full transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-2 px-1">
            <span>INITIALIZING STUDIO</span>
            <span className="font-bold text-[#1c1938] dark:text-primeCyan">{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
