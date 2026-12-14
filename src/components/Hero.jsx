import React, { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring } from 'framer-motion';
import {
  IoPlay,
  IoRocketOutline,
  IoClose,
  IoSparkles,
  IoArrowForward,
  IoShieldCheckmarkOutline,
  IoLayersOutline,
  IoHardwareChipOutline,
} from 'react-icons/io5';
import { FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { APPS_DATA, AppLogoAvatar } from '../data/appsData';

/**
 * Pure-code 3D Clay VR Builder illustration
 */
const ClayVRCharacter = () => (
  <svg
    viewBox="0 0 360 340"
    className="w-64 sm:w-80 h-auto drop-shadow-[0_24px_38px_rgba(28,25,56,0.28)] select-none pointer-events-none"
    role="img"
    aria-label="Infinexa Studio 3D AI product engineering illustration"
  >
    <defs>
      <radialGradient id="claySweater" cx="35%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#6366f1" />
        <stop offset="55%" stopColor="#4338ca" />
        <stop offset="100%" stopColor="#1e1b4b" />
      </radialGradient>
      <radialGradient id="claySkin" cx="35%" cy="25%" r="70%">
        <stop offset="0%" stopColor="#fed7aa" />
        <stop offset="70%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </radialGradient>
      <linearGradient id="vrVisor" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="50%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
      <radialGradient id="ctrlPink" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#f9a8d4" />
        <stop offset="65%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#9d174d" />
      </radialGradient>
      <radialGradient id="ctrlBlue" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#7dd3fc" />
        <stop offset="65%" stopColor="#0ea5e9" />
        <stop offset="100%" stopColor="#0369a1" />
      </radialGradient>
    </defs>

    <path
      d="M115 215 C84 215 62 195 58 158 C56 144 74 140 80 152 C85 174 96 184 118 184 Z"
      fill="url(#claySweater)"
    />
    <ellipse cx="64" cy="144" rx="16" ry="18" fill="url(#claySkin)" />
    <rect x="46" y="102" width="16" height="44" rx="8" transform="rotate(-18 54 124)" fill="#1e1b4b" />
    <circle cx="48" cy="100" r="16" fill="url(#ctrlPink)" />
    <circle cx="43" cy="94" r="5" fill="rgba(255,255,255,0.45)" />

    <path
      d="M245 215 C276 215 298 195 302 158 C304 144 286 140 280 152 C275 174 264 184 242 184 Z"
      fill="url(#claySweater)"
    />
    <ellipse cx="296" cy="144" rx="16" ry="18" fill="url(#claySkin)" />
    <rect x="298" y="102" width="16" height="44" rx="8" transform="rotate(18 306 124)" fill="#1e1b4b" />
    <circle cx="312" cy="100" r="16" fill="url(#ctrlBlue)" />
    <circle cx="307" cy="94" r="5" fill="rgba(255,255,255,0.45)" />

    <path
      d="M110 315 C110 218 134 176 180 176 C226 176 250 218 250 315 Z"
      fill="url(#claySweater)"
    />
    <ellipse cx="180" cy="182" rx="28" ry="12" fill="#312e81" />

    <rect x="166" y="142" width="28" height="42" rx="14" fill="url(#claySkin)" />
    <ellipse cx="180" cy="112" rx="34" ry="38" fill="url(#claySkin)" />

    <circle cx="144" cy="112" r="8" fill="#f59e0b" />
    <circle cx="216" cy="112" r="8" fill="#f59e0b" />
    <path d="M148 95 C150 65 210 65 212 95 C198 84 162 84 148 95 Z" fill="#f59e0b" />

    <rect x="142" y="86" width="76" height="38" rx="16" fill="#ffffff" />
    <rect x="149" y="92" width="62" height="24" rx="11" fill="url(#vrVisor)" />
    <path
      d="M158 98 Q180 94 200 100"
      stroke="rgba(255,255,255,0.7)"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="180" cy="133" r="4.5" fill="#1e293b" />
  </svg>
);

const Hero = ({ motionPaused, onFlyToApp, onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 120, damping: 18 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 120, damping: 18 });

  const dialogRef = useRef(null);
  const [isReelOpen, setIsReelOpen] = useState(false);

  const openReelModal = () => {
    setIsReelOpen(true);
    dialogRef.current?.showModal();
  };

  const closeReelModal = () => {
    dialogRef.current?.close();
    setIsReelOpen(false);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setIsReelOpen(false);
    dialog.addEventListener('close', handleClose);

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', handleClose);
    }

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && outside(e)) closeReelModal();
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!animateMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(nx * 14);
    tiltY.set(ny * -14);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative px-5 sm:px-10 pt-8 pb-12 lg:py-12 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left Column — Company Value Proposition & Executive Actions */}
        <motion.div
          initial={animateMotion ? { opacity: 0, y: 18 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-6 relative z-10 flex flex-col items-start text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/75 dark:bg-white/10 border border-white/85 dark:border-white/15 text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#1c1938] dark:text-primeCyan mb-4 shadow-sm">
            <IoSparkles className="text-studioViolet dark:text-primeCyan" />
            <span>Infinexa Studio · AI &amp; Software Engineering</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#1c1938] dark:text-white leading-[1.08] tracking-tight mb-5">
            Empowering the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan dark:from-white dark:via-primeCyan dark:to-studioViolet">
              Future with AI
            </span>
            <br />
            &amp; Software Solutions
          </h1>

          {/* Executive Company Statement */}
          <div className="glass-card rounded-2xl p-4 sm:p-5 mb-6 max-w-xl">
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              Infinexa Studio partners with founders, creators, and teams to engineer autonomous Agentic AI architectures, local-first Android &amp; Windows software, assistive ESP32 smart hardware, and high-craft web platforms.
            </p>
          </div>

          {/* Primary Company CTAs */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 rounded-full bg-[#1c1938] hover:bg-[#2a2554] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#1c1938] text-xs font-extrabold tracking-widest uppercase shadow-[0_12px_25px_rgba(28,25,56,0.28)] transition-transform hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              <span>Start a Project</span>
              <IoArrowForward />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="px-6 py-3.5 rounded-full bg-white/80 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 border border-white/85 dark:border-white/20 text-[#1c1938] dark:text-white text-xs font-bold tracking-wider uppercase shadow-sm transition-transform hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              <IoRocketOutline className="text-studioViolet dark:text-primeCyan text-sm" />
              <span>Explore Our Apps</span>
            </button>

            <button
              type="button"
              onClick={openReelModal}
              aria-label="Watch Brand Motion Reel"
              className="w-11 h-11 rounded-full bg-white/80 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 border border-white/85 dark:border-white/20 text-studioViolet dark:text-primeCyan flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer"
              title="Watch Brand Motion Reel"
            >
              <IoPlay />
            </button>
          </div>

          {/* Company Capability Trust Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full max-w-xl mb-6">
            {[
              { icon: IoLayersOutline, title: '6 Shipped Products', sub: 'Mobile, Desktop & Web' },
              { icon: IoHardwareChipOutline, title: 'Edge & Hardware AI', sub: 'ESP32 · ML Kit · RAG' },
              { icon: IoShieldCheckmarkOutline, title: 'End-to-End Studio', sub: 'Design to Production' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
                  <Icon className="text-lg text-studioViolet dark:text-primeCyan shrink-0" />
                  <div>
                    <div className="text-xs font-extrabold text-[#1c1938] dark:text-white leading-tight">
                      {item.title}
                    </div>
                    <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {item.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Official Studio Channels */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Official Channels:
            </span>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Infinexa Studio on X / Twitter"
              className="w-9 h-9 rounded-full bg-sky-500 text-white flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform"
            >
              <FaTwitter className="text-sm" />
            </a>
            <a
              href="https://www.linkedin.com/company/infinexa-studio/?viewAsMember=true"
              target="_blank"
              rel="noreferrer"
              aria-label="Infinexa Studio on LinkedIn"
              className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-500 to-violet-600 text-white flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform"
            >
              <FaLinkedinIn className="text-sm" />
            </a>
            <a
              href="https://github.com/sanketghadge/InfinexaStudio"
              target="_blank"
              rel="noreferrer"
              aria-label="Infinexa Studio on GitHub"
              className="w-9 h-9 rounded-full bg-[#1c1938] dark:bg-white/20 text-white flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform"
            >
              <FaGithub className="text-sm" />
            </a>
          </div>
        </motion.div>

        {/* Right Column — Pure-Code 3D Clay VR Builder + Floating 3D App Logos */}
        <div className="lg:col-span-6 relative min-h-[400px] sm:min-h-[450px] flex items-center justify-center [perspective:1100px]">
          <motion.div
            style={
              animateMotion
                ? { rotateY: smoothTiltX, rotateX: smoothTiltY }
                : undefined
            }
            className="relative w-full max-w-[520px] h-[400px] sm:h-[440px] flex items-end justify-center [transform-style:preserve-3d]"
          >
            <motion.div
              aria-hidden="true"
              animate={animateMotion ? { y: [0, -10, 0], rotate: [-4, -1, -4] } : undefined}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-6 left-6 sm:left-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-[0_18px_35px_rgba(14,165,233,0.4)] border border-white/40 flex items-center justify-center"
            >
              <div className="relative">
                <div className="w-6 h-6 rounded-full bg-amber-300 shadow-sm -mb-3 ml-3" />
                <div className="w-9 h-5 rounded-full bg-white shadow-md" />
              </div>
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={animateMotion ? { y: [0, 8, 0], rotate: [8, 4, 8] } : undefined}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-24 right-2 sm:right-6 z-20 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#1e1b4b]/90 border border-white shadow-[0_14px_30px_rgba(28,25,56,0.18)] flex items-center gap-2"
            >
              {['bg-sky-400', 'bg-emerald-400', 'bg-violet-500', 'bg-pink-500', 'bg-amber-400'].map(
                (c, i) => (
                  <span key={i} className={`w-3.5 h-3.5 rounded-full ${c} shadow-inner`} />
                )
              )}
            </motion.div>

            <motion.div
              animate={animateMotion ? { y: [0, -8, 0] } : undefined}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex flex-col items-center"
            >
              <ClayVRCharacter />
            </motion.div>

            {APPS_DATA.slice(0, 6).map((app, idx) => {
              const positions = [
                'top-0 right-16 sm:right-24',
                'top-12 right-2 sm:right-4',
                'top-[34%] left-0 sm:left-2',
                'top-[46%] right-0 sm:right-1',
                'bottom-3 left-2 sm:left-6',
                'bottom-3 right-4 sm:right-10',
              ];
              return (
                <motion.button
                  key={app.id}
                  type="button"
                  onClick={() => onFlyToApp(app.id)}
                  animate={
                    animateMotion
                      ? {
                          y: [0, idx % 2 === 0 ? -12 : 10, 0],
                          rotate: [0, idx % 2 === 0 ? 2 : -2, 0],
                        }
                      : undefined
                  }
                  transition={{
                    duration: 4 + idx * 0.55,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.2,
                  }}
                  whileHover={{ scale: 1.12, zIndex: 40 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label={`Explore ${app.title} — ${app.shortLabel}`}
                  className={`absolute ${positions[idx]} z-30 glass-card rounded-2xl p-2 sm:p-2.5 flex items-center gap-2.5 shadow-[0_18px_35px_rgba(28,25,56,0.2)] hover:ring-2 hover:ring-studioViolet dark:hover:ring-primeCyan transition-shadow cursor-pointer text-left`}
                >
                  <AppLogoAvatar app={app} sizeClass="w-10 h-10 sm:w-11 sm:h-11" />
                  <div className="hidden sm:block pr-1.5">
                    <div className="text-xs font-extrabold text-[#1c1938] dark:text-white leading-tight">
                      {app.title}
                    </div>
                    <div className="text-[10px] font-semibold text-studioViolet dark:text-primeCyan">
                      {app.shortLabel}
                    </div>
                  </div>
                </motion.button>
              );
            })}

            <span
              aria-hidden="true"
              className="absolute top-[24%] left-[30%] text-studioViolet/80 dark:text-primeCyan/80 text-xl font-bold select-none pointer-events-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-[36%] left-[22%] text-indigo-700/70 dark:text-indigo-300/70 text-lg font-bold select-none pointer-events-none"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute top-[28%] right-[24%] text-pink-500/80 text-lg font-bold select-none pointer-events-none"
            >
              +
            </span>
          </motion.div>
        </div>
      </div>

      {/* Native <dialog> Modal for Optional Logo Reel */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="logo-reel-title"
        className="rounded-3xl shadow-2xl w-full max-w-4xl"
      >
        <div className="relative bg-[#0d0c1d] rounded-3xl overflow-hidden border border-white/20 p-2 sm:p-3">
          <div className="flex items-center justify-between px-3 py-2">
            <h1 id="logo-reel-title" className="text-sm font-bold text-white tracking-wide">
              Infinexa Studio — Brand Motion Reel
            </h1>
            <button
              type="button"
              onClick={closeReelModal}
              autoFocus
              aria-label="Close video modal"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <IoClose className="text-lg" />
            </button>
          </div>
          {isReelOpen && (
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
              <video
                src="/logo_animation.mp4"
                autoPlay
                controls
                loop
                className="w-full h-full object-contain"
              />
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
};

export default Hero;
