import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  IoArrowForward,
  IoArrowBack,
  IoRocketOutline,
  IoClose,
  IoOpenOutline,
  IoDocumentTextOutline,
  IoCheckmarkCircle,
  IoSparkles,
  IoHardwareChipOutline,
  IoLanguageOutline,
  IoAddCircleOutline,
} from 'react-icons/io5';
import { APPS_DATA, AppLogoAvatar } from '../data/appsData';

const GLOVE_PRESETS = [
  {
    id: 'greet',
    gesture: 'Wave + Open Palm',
    flex: [12, 14, 15, 16, 18],
    mpu: { pitch: '+18°', roll: '-6°', yaw: '+42°' },
    tokens: ['HELLO', 'NICE', 'MEET', 'YOU'],
    translations: {
      English: 'Hello, it is really nice to meet you today!',
      Hindi: 'नमस्ते, आज आपसे मिलकर बहुत अच्छा लगा!',
      Spanish: '¡Hola, es un placer conocerte hoy!',
      Japanese: 'こんにちは、今日お会いできて嬉しいです！',
    },
  },
  {
    id: 'water',
    gesture: 'Three-Finger Tap + Tilt',
    flex: [78, 15, 14, 16, 82],
    mpu: { pitch: '-24°', roll: '+12°', yaw: '-8°' },
    tokens: ['NEED', 'WATER', 'PLEASE'],
    translations: {
      English: 'Could I please have a glass of water?',
      Hindi: 'क्या मुझे कृपया एक गिलास पानी मिल सकता है?',
      Spanish: '¿Me podrías dar un vaso de agua por favor?',
      Japanese: 'お水をいただけますか？',
    },
  },
  {
    id: 'help',
    gesture: 'Thumb-Up + Wrist Lift',
    flex: [10, 88, 90, 91, 89],
    mpu: { pitch: '+35°', roll: '+4°', yaw: '+10°' },
    tokens: ['ASSIST', 'NOW', 'URGENT'],
    translations: {
      English: 'I need quick assistance right now, thank you.',
      Hindi: 'मुझे अभी तुरंत सहायता चाहिए, धन्यवाद।',
      Spanish: 'Necesito ayuda rápida ahora mismo, gracias.',
      Japanese: '今すぐサポートが必要です。ありがとうございます。',
    },
  },
];

const SmartGlovesInteractiveStage = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [lang, setLang] = useState('English');
  const [customWord, setCustomWord] = useState('');
  const [trainedWords, setTrainedWords] = useState(['INFINEXA', 'COFFEE', 'CALL MOM']);
  const [justTrained, setJustTrained] = useState(false);

  const preset = GLOVE_PRESETS[presetIdx];

  const handleTrainWord = (e) => {
    e.preventDefault();
    const cleaned = customWord.trim().toUpperCase();
    if (!cleaned) return;
    if (!trainedWords.includes(cleaned)) {
      setTrainedWords((prev) => [cleaned, ...prev.slice(0, 4)]);
    }
    setCustomWord('');
    setJustTrained(true);
    setTimeout(() => setJustTrained(false), 2500);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#1c1938] via-[#2b2163] to-[#132f4c] text-white border border-white/20 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <IoHardwareChipOutline className="text-primeCyan text-lg" />
          <span className="text-[11px] font-extrabold tracking-wider uppercase text-primeCyan">
            ESP32 + Flex + MPU6050 Live Pipeline
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-mono">
          ● ML + AI ACTIVE
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {GLOVE_PRESETS.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setPresetIdx(i)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
              presetIdx === i
                ? 'bg-white text-[#1c1938] shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
            }`}
          >
            {g.gesture}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 bg-white/5 rounded-2xl p-3 border border-white/10">
        <div>
          <div className="text-[10px] font-mono uppercase text-slate-300 mb-1.5">
            5x Flex Sensors (Bend %)
          </div>
          <div className="flex items-end gap-1.5 h-12">
            {preset.flex.map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-0.5">
                <div className="w-full bg-white/10 rounded-full h-9 flex items-end overflow-hidden">
                  <div
                    className="w-full bg-gradient-to-t from-fuchsia-500 to-cyan-400 rounded-full transition-all duration-300"
                    style={{ height: `${val}%` }}
                  />
                </div>
                <span className="text-[9px] font-mono text-slate-300">F{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="text-[10px] font-mono uppercase text-slate-300">MPU6050 IMU</div>
          <div className="grid grid-cols-3 gap-1 text-center my-auto">
            {Object.entries(preset.mpu).map(([axis, deg]) => (
              <div key={axis} className="bg-white/10 rounded-lg py-1 px-0.5">
                <div className="text-[8px] uppercase text-slate-400">{axis}</div>
                <div className="text-[11px] font-mono font-bold text-primeCyan">{deg}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] font-mono text-fuchsia-300 truncate">
            {preset.tokens.join(' + ')}
          </div>
        </div>
      </div>

      <div className="bg-white/10 rounded-2xl p-3 border border-white/15">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-300">
            <IoLanguageOutline />
            AI Sentence Builder Output
          </span>
          <div className="flex gap-1">
            {Object.keys(preset.translations).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                  lang === l
                    ? 'bg-primeCyan text-[#1c1938]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs sm:text-sm font-bold text-white leading-snug">
          “{preset.translations[lang]}”
        </p>
      </div>

      <form onSubmit={handleTrainWord} className="flex items-center gap-2">
        <label htmlFor="glove-custom-word" className="visually-hidden">
          Train custom gesture word
        </label>
        <input
          id="glove-custom-word"
          type="text"
          value={customWord}
          onChange={(e) => setCustomWord(e.target.value)}
          placeholder="Add custom gesture word..."
          className="flex-1 min-w-0 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs text-white placeholder-slate-300 outline-none focus:border-primeCyan"
        />
        <button
          type="submit"
          className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-[#1c1938] text-[10px] font-extrabold uppercase tracking-wider cursor-pointer flex items-center gap-1 shrink-0"
        >
          <IoAddCircleOutline className="text-sm" />
          <span>{justTrained ? 'Trained!' : 'Train AI'}</span>
        </button>
      </form>

      <div className="flex flex-wrap gap-1">
        {trainedWords.map((w) => (
          <span
            key={w}
            className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-cyan-200"
          >
            #{w}
          </span>
        ))}
      </div>
    </div>
  );
};

const Projects = ({
  searchQuery,
  setSearchQuery,
  selectedAppId,
  setSelectedAppId,
  motionPaused,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  const [flyDir, setFlyDir] = useState(1);
  const [modalApp, setModalApp] = useState(null);
  const detailDialogRef = useRef(null);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return APPS_DATA;
    return APPS_DATA.filter((app) => {
      const haystack = [
        app.title,
        app.shortLabel,
        app.category,
        app.badge,
        app.headline,
        app.summary,
        app.overview,
        ...app.techStack,
        ...app.highlights.map((h) => `${h.title} ${h.desc}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery]);

  const activeIndex = useMemo(() => {
    const idx = filteredApps.findIndex((a) => a.id === selectedAppId);
    return idx >= 0 ? idx : 0;
  }, [filteredApps, selectedAppId]);

  const activeApp = filteredApps[activeIndex] || APPS_DATA[0];

  const switchApp = (nextIdx, dir) => {
    if (filteredApps.length === 0) return;
    const wrapped = (nextIdx + filteredApps.length) % filteredApps.length;
    setFlyDir(dir);
    setSelectedAppId(filteredApps[wrapped].id);
  };

  const handleSelectTab = (appId, idx) => {
    setFlyDir(idx >= activeIndex ? 1 : -1);
    setSelectedAppId(appId);
  };

  const openCaseStudy = (app) => {
    setModalApp(app);
    detailDialogRef.current?.showModal();
  };

  const closeCaseStudy = () => {
    detailDialogRef.current?.close();
    setModalApp(null);
  };

  useEffect(() => {
    const dialog = detailDialogRef.current;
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
      if (pressedOutside && outside(e)) closeCaseStudy();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  // Fast, compositor-only (transform + opacity) fly transition — zero lag
  const cardVariants = {
    enter: (dir) =>
      animateMotion
        ? { opacity: 0, x: dir > 0 ? 64 : -64, scale: 0.96 }
        : { opacity: 0 },
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) =>
      animateMotion
        ? { opacity: 0, x: dir > 0 ? -64 : 64, scale: 0.96, transition: { duration: 0.18 } }
        : { opacity: 0, transition: { duration: 0.12 } },
  };

  return (
    <section
      id="projects"
      className="px-5 sm:px-10 py-12 sm:py-16 border-t border-white/45 dark:border-white/10"
    >
      {/* Header + Prev / Bypass Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] uppercase text-studioViolet dark:text-primeCyan mb-2">
            <IoRocketOutline className="text-sm" />
            <span>Interactive App Dock &amp; Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1c1938] dark:text-white leading-tight">
            Flagship{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan dark:from-white dark:via-primeCyan dark:to-studioViolet">
              Apps &amp; Hardware AI
            </span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Click any app logo below to fly straight to its showcase, or use <strong>Bypass →</strong> to glide cleanly to the next product.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => switchApp(activeIndex - 1, -1)}
            disabled={filteredApps.length <= 1}
            className="px-4 py-2 rounded-full glass-card text-xs font-bold text-[#1c1938] dark:text-white hover:scale-105 disabled:opacity-40 transition-transform cursor-pointer flex items-center gap-1.5"
          >
            <IoArrowBack />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => switchApp(activeIndex + 1, 1)}
            disabled={filteredApps.length <= 1}
            className="px-5 py-2 rounded-full bg-[#1c1938] dark:bg-white text-white dark:text-[#1c1938] text-xs font-extrabold uppercase tracking-wider shadow-lg hover:scale-105 disabled:opacity-40 transition-transform cursor-pointer flex items-center gap-1.5"
          >
            <span>Bypass &amp; Fly Next</span>
            <IoArrowForward />
          </button>
        </div>
      </div>

      {filteredApps.length === 0 ? (
        <div className="glass-card rounded-3xl p-8 text-center mb-8">
          <p className="text-base font-bold text-[#1c1938] dark:text-white mb-2">
            No apps matched “{searchQuery}”
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="px-5 py-2 rounded-full bg-[#1c1938] dark:bg-primeCyan text-white dark:text-[#1c1938] text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <>
          {/* Sleek App Logo Runway */}
          <div
            role="tablist"
            aria-label="Infinexa Studio Apps"
            className="flex gap-2.5 overflow-x-auto pb-2 mb-6 no-scrollbar"
          >
            {filteredApps.map((app, idx) => {
              const isSelected = app.id === activeApp.id;
              return (
                <button
                  key={app.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleSelectTab(app.id, idx)}
                  className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl transition-all duration-200 cursor-pointer text-left ${
                    isSelected
                      ? 'bg-[#1c1938] dark:bg-white text-white dark:text-[#1c1938] shadow-[0_10px_24px_rgba(28,25,56,0.24)] scale-[1.02]'
                      : 'glass-card text-[#1c1938] dark:text-white hover:bg-white dark:hover:bg-white/15'
                  }`}
                >
                  <AppLogoAvatar app={app} sizeClass="w-9 h-9 rounded-xl" />
                  <div>
                    <div className="text-xs font-extrabold leading-tight flex items-center gap-1.5">
                      <span>{app.title}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          isSelected
                            ? 'text-primeCyan dark:text-studioViolet'
                            : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <div
                      className={`text-[10px] font-medium ${
                        isSelected
                          ? 'text-slate-200 dark:text-slate-600'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {app.shortLabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Single Active Showcase Stage (Crisp, Zero-Overlap, 60fps Fly Transition) */}
          <div className="overflow-hidden mb-10">
            <AnimatePresence mode="wait" custom={flyDir}>
              <motion.article
                key={activeApp.id}
                custom={flyDir}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="glass-card rounded-[28px] p-5 sm:p-7 shadow-[0_20px_50px_rgba(28,25,56,0.14)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                  {/* Left Showcase Media / Interactive Gloves */}
                  <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <AppLogoAvatar app={activeApp} sizeClass="w-12 h-12 sm:w-14 sm:h-14" />
                        <div className="min-w-0">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-studioViolet/15 dark:bg-primeCyan/15 text-studioViolet dark:text-primeCyan text-[10px] font-extrabold uppercase tracking-wider">
                            {activeApp.badge}
                          </span>
                          <h3 className="text-2xl font-extrabold text-[#1c1938] dark:text-white leading-tight truncate mt-0.5">
                            {activeApp.title}
                          </h3>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 shrink-0">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(filteredApps.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] rounded-2xl overflow-hidden bg-slate-950 border border-white/40 dark:border-white/15 flex items-center justify-center">
                      {activeApp.interactiveGloves ? (
                        <SmartGlovesInteractiveStage />
                      ) : (
                        <img
                          src={activeApp.image}
                          alt={`${activeApp.title} showcase`}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeApp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 border border-slate-200/80 dark:border-white/15 text-[11px] font-semibold text-[#1c1938] dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Features & Engineering Write-Up */}
                  <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-studioViolet dark:text-primeCyan mb-1">
                        {activeApp.category}
                      </p>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[#1c1938] dark:text-white leading-snug mb-1.5">
                        {activeApp.headline}
                      </h4>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                        {activeApp.roleLine}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed mb-4">
                        {activeApp.summary}
                      </p>

                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#1c1938] dark:text-white flex items-center gap-1.5 mb-2.5">
                        <IoSparkles className="text-studioViolet dark:text-primeCyan" />
                        <span>Key Features &amp; Engineering Highlights</span>
                      </div>

                      <ul className="space-y-2.5">
                        {activeApp.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3"
                          >
                            <div className="flex items-start gap-2">
                              <IoCheckmarkCircle className="text-studioViolet dark:text-primeCyan text-base shrink-0 mt-0.5" />
                              <div>
                                <div className="text-xs font-extrabold text-[#1c1938] dark:text-white">
                                  {item.title}
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                                  {item.desc}
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => openCaseStudy(activeApp)}
                          className="px-5 py-2.5 rounded-full bg-[#1c1938] hover:bg-[#2a2554] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#1c1938] text-xs font-extrabold uppercase tracking-wider shadow-md transition-transform hover:scale-[1.03] cursor-pointer flex items-center gap-1.5"
                        >
                          <IoDocumentTextOutline className="text-sm" />
                          <span>Full Write-Up</span>
                        </button>

                        {activeApp.external && (
                          <a
                            href={activeApp.link}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-[#1c1938] dark:text-white text-xs font-bold uppercase tracking-wider hover:scale-[1.03] transition-transform flex items-center gap-1.5"
                          >
                            <span>GitHub</span>
                            <IoOpenOutline />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => switchApp(activeIndex + 1, 1)}
                        className="px-4 py-2.5 rounded-full bg-studioViolet/15 hover:bg-studioViolet/25 dark:bg-primeCyan/15 dark:hover:bg-primeCyan/25 text-studioViolet dark:text-primeCyan text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <span>Bypass to Next</span>
                        <IoArrowForward />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* All Apps Quick-Jump Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredApps.map((app, idx) => {
              const isCurrent = app.id === activeApp.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    handleSelectTab(app.id, idx);
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`glass-card rounded-3xl p-5 flex flex-col justify-between text-left transition-transform duration-200 cursor-pointer hover:-translate-y-1 ${
                    isCurrent
                      ? 'ring-2 ring-studioViolet dark:ring-primeCyan'
                      : ''
                  }`}
                >
                  <div className="w-full">
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <AppLogoAvatar app={app} sizeClass="w-12 h-12" />
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200/80 dark:border-white/15 text-[10px] font-bold text-studioViolet dark:text-primeCyan">
                        {app.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1c1938] dark:text-white">
                      {app.title}
                    </h3>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      {app.category}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4">
                      {app.overview}
                    </p>
                  </div>

                  <div className="w-full pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs font-extrabold text-[#1c1938] dark:text-primeCyan">
                    <span>{isCurrent ? 'Viewing Now' : 'Fly to Explore'}</span>
                    <IoArrowForward />
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Native <dialog> Full Portfolio Write-Up Modal */}
      <dialog
        ref={detailDialogRef}
        closedby="any"
        aria-labelledby="case-study-title"
        className="rounded-3xl shadow-2xl w-full max-w-3xl"
      >
        {modalApp && (
          <div className="glass-shell rounded-3xl p-6 sm:p-8 text-[#1c1938] dark:text-white max-h-[85dvh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <AppLogoAvatar app={modalApp} sizeClass="w-14 h-14" />
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-studioViolet dark:text-primeCyan">
                    {modalApp.badge}
                  </span>
                  <h1 id="case-study-title" className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    {modalApp.title}
                  </h1>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    {modalApp.roleLine}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCaseStudy}
                autoFocus
                aria-label="Close case study"
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shrink-0"
              >
                <IoClose className="text-xl" />
              </button>
            </div>

            {modalApp.image && !modalApp.interactiveGloves && (
              <div className="rounded-2xl overflow-hidden border border-white/60 dark:border-white/15 mb-5 bg-slate-950">
                <img
                  src={modalApp.image}
                  alt={`${modalApp.title} full showcase`}
                  className="w-full max-h-72 object-contain mx-auto"
                />
              </div>
            )}

            <div className="space-y-4">
              <div className="glass-card rounded-2xl p-4">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-studioViolet dark:text-primeCyan mb-1.5">
                  Overview
                </h2>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {modalApp.overview}
                </p>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 mt-2">
                  {modalApp.summary}
                </p>
              </div>

              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-studioViolet dark:text-primeCyan mb-2.5">
                  Key Features &amp; Engineering Highlights
                </h2>
                <div className="space-y-2.5">
                  {modalApp.highlights.map((h, i) => (
                    <div key={i} className="glass-card rounded-2xl p-4">
                      <h3 className="text-sm font-extrabold mb-1">{h.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {h.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-studioViolet dark:text-primeCyan mb-2">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {modalApp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full glass-card text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Projects;
