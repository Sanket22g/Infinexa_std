import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import {
  IoArrowForward,
  IoArrowBack,
  IoClose,
  IoOpenOutline,
  IoCheckmarkCircle,
} from 'react-icons/io5';
import { APPS_DATA, AppLogoAvatar } from '../data/appsData';

/**
 * Single card inside the Sticky Stacked / Circular-Arc Scroll Deck.
 * Only animates GPU-composited transform & opacity for silky 60fps performance.
 */
const StackedProjectCard = ({
  app,
  idx,
  total,
  scrollYProgress,
  isCurrent,
  onOpenDetails,
}) => {
  const step = 1 / (total - 1);
  const center = idx * step;

  // Card lifecycle relative to scrollYProgress:
  // [farBehind -> nextInStack -> activeFront -> arcExit]
  const farStart = Math.max(0, center - step * 2);
  const behindStart = Math.max(0, center - step);
  const exitEnd = Math.min(1, center + step * 0.9);

  // Build strictly increasing keyframe stops
  let inputRange;
  let scaleRange;
  let yRange;
  let xRange;
  let rotateRange;
  let opacityRange;

  if (idx === 0) {
    inputRange = [0, step * 0.15, exitEnd];
    scaleRange = [1, 1, 0.92];
    yRange = [0, 0, -48];
    xRange = [0, 0, -140];
    rotateRange = [0, 0, -7];
    opacityRange = [1, 1, 0];
  } else if (idx === total - 1) {
    inputRange = [farStart, behindStart, center];
    scaleRange = [0.88, 0.94, 1];
    yRange = [42, 20, 0];
    xRange = [36, 16, 0];
    rotateRange = [4, 2, 0];
    opacityRange = [0.45, 0.85, 1];
  } else {
    inputRange =
      farStart < behindStart
        ? [farStart, behindStart, center, exitEnd]
        : [0, center, exitEnd];
    scaleRange =
      farStart < behindStart ? [0.88, 0.94, 1, 0.92] : [0.94, 1, 0.92];
    yRange = farStart < behindStart ? [42, 20, 0, -48] : [20, 0, -48];
    xRange = farStart < behindStart ? [36, 16, 0, -140] : [16, 0, -140];
    rotateRange = farStart < behindStart ? [4, 2, 0, -7] : [2, 0, -7];
    opacityRange =
      farStart < behindStart ? [0.45, 0.85, 1, 0] : [0.85, 1, 0];
  }

  const scale = useTransform(scrollYProgress, inputRange, scaleRange);
  const y = useTransform(scrollYProgress, inputRange, yRange);
  const x = useTransform(scrollYProgress, inputRange, xRange);
  const rotate = useTransform(scrollYProgress, inputRange, rotateRange);
  const opacity = useTransform(scrollYProgress, inputRange, opacityRange);

  return (
    <motion.div
      style={{
        scale,
        y,
        x,
        rotate,
        opacity,
        zIndex: total - idx,
        pointerEvents: isCurrent ? 'auto' : 'none',
      }}
      className="absolute inset-0 will-change-transform"
    >
      <div className="h-full w-full rounded-[32px] bg-white dark:bg-[#12141c] border border-black/10 dark:border-white/15 shadow-[0_24px_60px_-15px_rgba(11,13,18,0.16)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] p-6 sm:p-10 flex flex-col justify-between">
        {/* Top Row: Logo + Index + Status */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <AppLogoAvatar app={app} sizeClass="w-16 h-16 sm:w-20 sm:h-20" />
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block mb-1">
                0{idx + 1} / 0{total} · {app.tag}
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#0b0d12] dark:text-white leading-none">
                {app.title}
              </h3>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {app.status}
          </span>
        </div>

        {/* Middle: Crisp Summary & Core Tech */}
        <div className="my-auto py-5">
          <p className="text-base sm:text-xl font-medium text-[#0b0d12] dark:text-slate-100 leading-relaxed max-w-2xl mb-5">
            {app.shortInfo}
          </p>

          <div className="flex flex-wrap gap-2">
            {app.stack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-semibold text-[#0b0d12] dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom: Clean Actions */}
        <div className="pt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onOpenDetails(app)}
            className="px-6 py-3 rounded-2xl bg-studioPink hover:bg-pink-600 text-white text-xs sm:text-sm font-bold shadow-[0_10px_24px_rgba(236,72,153,0.32)] transition-transform hover:scale-[1.02] cursor-pointer inline-flex items-center gap-2"
          >
            <span>View Full Specs</span>
            <IoArrowForward />
          </button>

          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {idx < total - 1
              ? 'Scroll down for next app ↓'
              : 'All 6 working products explored ✓'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = ({ motionPaused }) => {
  const prefersReducedMotion = useReducedMotion();
  const useDeckScroll = !prefersReducedMotion && !motionPaused;

  const trackRef = useRef(null);
  const dialogRef = useRef(null);
  const [modalApp, setModalApp] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIdx = Math.min(
      APPS_DATA.length - 1,
      Math.max(0, Math.round(latest * (APPS_DATA.length - 1)))
    );
    if (nextIdx !== activeIdx) {
      setActiveIdx(nextIdx);
    }
  });

  const scrollToCard = (idx) => {
    const clamped = Math.max(0, Math.min(APPS_DATA.length - 1, idx));
    setActiveIdx(clamped);

    if (useDeckScroll && trackRef.current) {
      const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, trackRef.current.offsetHeight - window.innerHeight);
      const fraction = APPS_DATA.length > 1 ? clamped / (APPS_DATA.length - 1) : 0;
      window.scrollTo({
        top: top + scrollable * fraction,
        behavior: 'smooth',
      });
    }
  };

  const openDetails = (app) => {
    setModalApp(app);
    dialogRef.current?.showModal();
  };

  const closeDetails = () => {
    dialogRef.current?.close();
    setModalApp(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setModalApp(null);
    dialog.addEventListener('close', handleClose);

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', handleClose);
    }

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) closeDetails();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <section id="projects" className="relative z-20 py-20 sm:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2">
              (03) // Working Projects
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.025em] text-[#0b0d12] dark:text-white leading-none">
              Shipped Products
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md">
            Scroll through the deck—each app rises forward one by one as the previous card arcs away.
          </p>
        </div>

        {/* Famous Sticky Stacked / Circular-Arc Card Deck on Scroll */}
        {useDeckScroll ? (
          <div
            ref={trackRef}
            className="relative"
            style={{ height: `${APPS_DATA.length * 58}vh` }}
          >
            <div className="sticky top-20 sm:top-24 flex flex-col gap-6">
              {/* Top App Logo Selector Pills + Prev/Next */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Working projects deck"
                  className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
                >
                  {APPS_DATA.map((app, idx) => {
                    const isCur = idx === activeIdx;
                    return (
                      <button
                        key={app.id}
                        role="tab"
                        aria-selected={isCur}
                        type="button"
                        onClick={() => scrollToCard(idx)}
                        className={`shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          isCur
                            ? 'bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12] shadow-md scale-[1.03]'
                            : 'studio-card text-[#0b0d12] dark:text-slate-300 hover:border-emerald-500'
                        }`}
                      >
                        <AppLogoAvatar app={app} sizeClass="w-6 h-6 rounded-lg" />
                        <span>{app.title}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollToCard(activeIdx - 1)}
                    disabled={activeIdx <= 0}
                    aria-label="Previous project"
                    className="w-9 h-9 rounded-full studio-card flex items-center justify-center disabled:opacity-35 hover:border-studioPink transition-colors cursor-pointer"
                  >
                    <IoArrowBack />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToCard(activeIdx + 1)}
                    disabled={activeIdx >= APPS_DATA.length - 1}
                    aria-label="Next project"
                    className="w-9 h-9 rounded-full studio-card flex items-center justify-center disabled:opacity-35 hover:border-studioPink transition-colors cursor-pointer"
                  >
                    <IoArrowForward />
                  </button>
                </div>
              </div>

              {/* Deck Stage (Front card + upcoming cards stacked from behind) */}
              <div className="relative w-full max-w-4xl mx-auto h-[420px] sm:h-[400px]">
                {APPS_DATA.map((app, idx) => (
                  <StackedProjectCard
                    key={app.id}
                    app={app}
                    idx={idx}
                    total={APPS_DATA.length}
                    scrollYProgress={scrollYProgress}
                    isCurrent={idx === activeIdx}
                    onOpenDetails={openDetails}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Reduced-Motion / Paused Fallback: Single Active Card + Selector */
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {APPS_DATA.map((app, idx) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12]'
                      : 'studio-card text-[#0b0d12] dark:text-slate-300'
                  }`}
                >
                  <AppLogoAvatar app={app} sizeClass="w-6 h-6 rounded-lg" />
                  <span>{app.title}</span>
                </button>
              ))}
            </div>

            {(() => {
              const app = APPS_DATA[activeIdx];
              return (
                <div className="max-w-4xl mx-auto studio-card rounded-[32px] p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <AppLogoAvatar app={app} sizeClass="w-16 h-16 sm:w-20 sm:h-20" />
                      <div>
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block mb-1">
                          0{activeIdx + 1} / 0{APPS_DATA.length} · {app.tag}
                        </span>
                        <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#0b0d12] dark:text-white">
                          {app.title}
                        </h3>
                      </div>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                      {app.status}
                    </span>
                  </div>
                  <p className="text-base sm:text-xl font-medium text-[#0b0d12] dark:text-slate-100 leading-relaxed">
                    {app.shortInfo}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {app.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openDetails(app)}
                      className="px-6 py-3 rounded-2xl bg-studioPink text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>View Full Specs</span>
                      <IoArrowForward />
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Native <dialog> Clean Specs Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="project-spec-title"
        className="rounded-3xl shadow-2xl w-full max-w-2xl"
      >
        {modalApp && (
          <div className="bg-white dark:bg-[#12141c] text-[#0b0d12] dark:text-white rounded-3xl border border-black/10 dark:border-white/15 p-6 sm:p-8 max-h-[85dvh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <AppLogoAvatar app={modalApp} sizeClass="w-16 h-16" />
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {modalApp.tag} · {modalApp.status}
                  </span>
                  <h1
                    id="project-spec-title"
                    className="font-display text-2xl sm:text-3xl font-bold mt-0.5"
                  >
                    {modalApp.title}
                  </h1>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDetails}
                autoFocus
                aria-label="Close project specifications"
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 flex items-center justify-center cursor-pointer transition-colors"
              >
                <IoClose className="text-xl" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {modalApp.overview}
            </p>

            <div className="mb-6">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Core Highlights
              </h2>
              <ul className="space-y-2.5">
                {modalApp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm">
                    <IoCheckmarkCircle className="text-emerald-500 text-lg shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {modalApp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>

            {modalApp.link && (
              <a
                href={modalApp.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-studioPink hover:bg-pink-600 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Open Repository</span>
                <IoOpenOutline />
              </a>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Projects;
