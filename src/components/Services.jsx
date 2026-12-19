import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { IoArrowForward, IoCheckmarkCircle } from 'react-icons/io5';

/* Clean Vector Service Icons */
const AndroidArt = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" role="img" aria-label="Android Development">
    <defs>
      <linearGradient id="andGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="108" height="108" rx="28" fill="url(#andGrad)" opacity="0.14" />
    <rect x="34" y="18" width="52" height="84" rx="12" fill="#0b0d12" />
    <rect x="39" y="27" width="42" height="60" rx="6" fill="url(#andGrad)" />
    <rect x="45" y="35" width="30" height="10" rx="4" fill="#ffffff" opacity="0.92" />
    <rect x="45" y="51" width="18" height="26" rx="4" fill="#047857" />
    <rect x="66" y="51" width="9" height="12" rx="3" fill="#ffffff" opacity="0.78" />
    <rect x="66" y="66" width="9" height="11" rx="3" fill="#ffffff" opacity="0.55" />
    <circle cx="60" cy="94" r="3" fill="#10b981" />
  </svg>
);

const WebArt = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" role="img" aria-label="Web Development">
    <defs>
      <linearGradient id="webGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#6366f1" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="108" height="108" rx="28" fill="url(#webGrad)" opacity="0.14" />
    <rect x="16" y="26" width="88" height="68" rx="12" fill="#0b0d12" />
    <rect x="16" y="26" width="88" height="16" rx="12" fill="#1e293b" />
    <circle cx="29" cy="34" r="3" fill="#ef4444" />
    <circle cx="39" cy="34" r="3" fill="#f59e0b" />
    <circle cx="49" cy="34" r="3" fill="#22c55e" />
    <rect x="26" y="52" width="34" height="30" rx="6" fill="url(#webGrad)" />
    <rect x="66" y="52" width="28" height="8" rx="4" fill="#e2e8f0" />
    <rect x="66" y="65" width="24" height="6" rx="3" fill="#94a3b8" />
    <rect x="66" y="75" width="18" height="6" rx="3" fill="#64748b" />
  </svg>
);

const RagArt = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" role="img" aria-label="RAG Development">
    <defs>
      <linearGradient id="ragGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="108" height="108" rx="28" fill="url(#ragGrad)" opacity="0.14" />
    <ellipse cx="44" cy="40" rx="20" ry="8" fill="#0b0d12" />
    <path d="M24 40 v36 c0 4.4 9 8 20 8 s20 -3.6 20 -8 v-36" fill="#1e1b4b" />
    <ellipse cx="44" cy="58" rx="20" ry="7" fill="none" stroke="#a855f7" strokeWidth="2.5" />
    <ellipse cx="44" cy="40" rx="20" ry="8" fill="url(#ragGrad)" />
    <circle cx="80" cy="64" r="18" fill="#0b0d12" stroke="#ec4899" strokeWidth="4" />
    <path d="M93 77 L104 88" stroke="#ec4899" strokeWidth="6" strokeLinecap="round" />
    <circle cx="75" cy="60" r="3" fill="#22c55e" />
    <circle cx="85" cy="60" r="3" fill="#38bdf8" />
    <path d="M74 69 q6 5 12 0" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
);

const AgenticArt = () => (
  <svg viewBox="0 0 120 120" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" role="img" aria-label="Agentic AI Development">
    <defs>
      <linearGradient id="agGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="108" height="108" rx="28" fill="url(#agGrad)" opacity="0.14" />
    <line x1="60" y1="60" x2="30" y2="34" stroke="#64748b" strokeWidth="3" strokeDasharray="4 4" />
    <line x1="60" y1="60" x2="90" y2="34" stroke="#64748b" strokeWidth="3" strokeDasharray="4 4" />
    <line x1="60" y1="60" x2="32" y2="88" stroke="#64748b" strokeWidth="3" strokeDasharray="4 4" />
    <line x1="60" y1="60" x2="88" y2="88" stroke="#64748b" strokeWidth="3" strokeDasharray="4 4" />
    <circle cx="60" cy="60" r="20" fill="#0b0d12" />
    <circle cx="53" cy="58" r="3.5" fill="#22c55e" />
    <circle cx="67" cy="58" r="3.5" fill="#22c55e" />
    <path d="M52 67 q8 5 16 0" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <circle cx="30" cy="34" r="9" fill="#3b82f6" />
    <circle cx="90" cy="34" r="9" fill="#ec4899" />
    <circle cx="32" cy="88" r="9" fill="#10b981" />
    <circle cx="88" cy="88" r="9" fill="#f59e0b" />
  </svg>
);

const SERVICES = [
  {
    num: '01',
    shortLabel: 'Android Dev',
    title: 'Android Development',
    subtitle: 'Custom Mobile Apps Built for Performance',
    desc: 'We design, build, and launch reliable Android applications tailored for startups and businesses—from polished UI and offline capabilities to seamless Play Store deployment.',
    points: [
      'End-to-end app design & engineering',
      'Smooth, modern user experience & speed',
      'Testing, deployment & ongoing support',
    ],
    tags: ['Native Android', 'Cross-Platform', 'UI/UX', 'Play Store'],
    Art: AndroidArt,
    accent: 'text-emerald-600 dark:text-emerald-400',
    pillBg: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
    glowRing: 'border-emerald-500/40',
    barColor: 'from-emerald-400 to-teal-500',
  },
  {
    num: '02',
    shortLabel: 'Web Dev',
    title: 'Web Development',
    subtitle: 'Scalable Websites, SaaS & Web Platforms',
    desc: 'We engineer fast, responsive websites, custom web applications, admin dashboards, and robust backend APIs that help companies grow and convert online.',
    points: [
      'Company websites, portfolios & SaaS apps',
      'Full-stack architecture & secure APIs',
      'Mobile-first, SEO-friendly performance',
    ],
    tags: ['Frontend', 'Full-Stack', 'APIs', 'Cloud Hosting'],
    Art: WebArt,
    accent: 'text-blue-600 dark:text-blue-400',
    pillBg: 'bg-blue-500/12 text-blue-700 dark:text-blue-300',
    glowRing: 'border-blue-500/40',
    barColor: 'from-blue-400 to-indigo-500',
  },
  {
    num: '03',
    shortLabel: 'RAG Dev',
    title: 'RAG Development',
    subtitle: 'AI Search & Knowledge Systems Over Your Data',
    desc: 'We build secure Retrieval-Augmented Generation systems that turn your documents, PDFs, and business databases into accurate, model-flexible AI assistants.',
    points: [
      'Chat with internal docs, PDFs & databases',
      'Model-agnostic AI & private deployments',
      'Grounded, source-cited answers at scale',
    ],
    tags: ['Knowledge AI', 'Semantic Search', 'Multi-Model', 'Data Pipelines'],
    Art: RagArt,
    accent: 'text-studioPink',
    pillBg: 'bg-pink-500/12 text-pink-700 dark:text-pink-300',
    glowRing: 'border-pink-500/40',
    barColor: 'from-pink-400 to-purple-500',
  },
  {
    num: '04',
    shortLabel: 'Agentic AI',
    title: 'Agentic AI Development',
    subtitle: 'Intelligent Automation & Multi-Agent Systems',
    desc: 'We develop autonomous AI agents that reason across steps, interact with your software tools, automate repetitive operations, and accelerate team productivity.',
    points: [
      'Custom workflow & operations automation',
      'Tool-connected AI agents & copilots',
      'Human-in-the-loop monitoring & safety',
    ],
    tags: ['AI Agents', 'Automation', 'LLM Integration', 'Workflow Ops'],
    Art: AgenticArt,
    accent: 'text-amber-600 dark:text-amber-400',
    pillBg: 'bg-amber-500/12 text-amber-700 dark:text-amber-300',
    glowRing: 'border-amber-500/40',
    barColor: 'from-amber-400 to-pink-500',
  },
];

const DELIVERY_PROCESS = [
  { step: '01', title: 'Discovery', desc: 'Goals, scope & technical planning.' },
  { step: '02', title: 'Design', desc: 'Wireframes, UI & interactive prototype.' },
  { step: '03', title: 'Development', desc: 'Clean engineering & thorough testing.' },
  { step: '04', title: 'Launch', desc: 'Deployment, monitoring & scaling.' },
];

const STATION_SPACING = 950;

/**
 * Individual Service Station positioned in true 3D Z-space along the camera path.
 * Uses only GPU-composited `transform` and `opacity` for silky 60fps scrolling.
 */
const Service3DStation = ({ svc, idx, total, scrollYProgress, onNavigate }) => {
  const { Art } = svc;
  const side = idx % 2 === 0 ? -1 : 1;

  const transform = useTransform(scrollYProgress, (p) => {
    const camZ = p * (total - 1) * STATION_SPACING;
    const relZ = -idx * STATION_SPACING + camZ; // 0 = centered right at the lens

    // Slight banking & lateral arc as cards sit ahead in the distance or fly past
    const norm = relZ / STATION_SPACING; // negative = far ahead, positive = passed
    const x =
      norm < 0
        ? side * Math.min(1, Math.abs(norm)) * 180
        : -side * Math.min(1.2, norm) * 240;
    const y = norm < 0 ? Math.min(1, Math.abs(norm)) * -26 : norm * 22;
    const rotY = Math.max(-24, Math.min(24, norm * -side * 15));
    const z = Math.max(-2800, Math.min(540, relZ));

    return `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`;
  });

  const opacity = useTransform(scrollYProgress, (p) => {
    const camZ = p * (total - 1) * STATION_SPACING;
    const relZ = -idx * STATION_SPACING + camZ;
    if (relZ > 360) return 0;
    if (relZ > 90) return Math.max(0, 1 - (relZ - 90) / 270);
    if (relZ < -2200) return 0;
    if (relZ < -520) return Math.max(0.14, 1 - (Math.abs(relZ) - 520) / 1680);
    return 1;
  });

  const pointerEvents = useTransform(scrollYProgress, (p) => {
    const camZ = p * (total - 1) * STATION_SPACING;
    const relZ = -idx * STATION_SPACING + camZ;
    return Math.abs(relZ) < 260 ? 'auto' : 'none';
  });

  return (
    <motion.div
      style={{
        transform,
        opacity,
        pointerEvents,
        zIndex: total - idx,
        transformStyle: 'preserve-3d',
      }}
      className="absolute left-1/2 top-1/2 w-[92vw] max-w-[820px] will-change-transform"
    >
      <div
        className={`rounded-[32px] bg-white dark:bg-[#12141c] border-2 ${svc.glowRing} shadow-[0_28px_70px_-18px_rgba(11,13,18,0.22)] dark:shadow-[0_28px_70px_-18px_rgba(0,0,0,0.72)] p-6 sm:p-9 overflow-hidden`}
      >
        {/* Top Accent Strip */}
        <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${svc.barColor} mb-6`} />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Identity */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <Art />
            <div>
              <span className={`inline-block px-3 py-1 rounded-full font-mono text-xs font-bold mb-2.5 ${svc.pillBg}`}>
                SERVICE /{svc.num}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0b0d12] dark:text-white leading-tight">
                {svc.title}
              </h3>
              <p className={`text-sm font-semibold mt-1 ${svc.accent}`}>
                {svc.subtitle}
              </p>
            </div>
          </div>

          {/* Right Capabilities */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {svc.desc}
            </p>

            <ul className="space-y-2">
              {svc.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#0b0d12] dark:text-slate-100"
                >
                  <IoCheckmarkCircle className="text-emerald-500 text-lg shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/10 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {svc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-semibold text-[#0b0d12] dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 rounded-xl bg-studioPink hover:bg-pink-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 transition-transform hover:scale-105"
              >
                <span>Inquire</span>
                <IoArrowForward />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Services = ({ onNavigate, motionPaused }) => {
  const prefersReducedMotion = useReducedMotion();
  const use3DWorld = !prefersReducedMotion && !motionPaused;

  const worldRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: worldRef,
    offset: ['start start', 'end end'],
  });

  // Animated 3D Horizon Grid moving continuously toward the viewer as you scroll
  const gridBgY = useTransform(scrollYProgress, [0, 1], ['0px', '360px']);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      SERVICES.length - 1,
      Math.max(0, Math.round(latest * (SERVICES.length - 1)))
    );
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const jumpToService = (idx) => {
    setActiveIdx(idx);
    if (use3DWorld && worldRef.current) {
      const top = worldRef.current.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, worldRef.current.offsetHeight - window.innerHeight);
      const frac = SERVICES.length > 1 ? idx / (SERVICES.length - 1) : 0;
      window.scrollTo({ top: top + scrollable * frac, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative z-20 py-20 sm:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2">
              (02) // Services We Provide
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.025em] text-[#0b0d12] dark:text-white leading-none">
              Our Services
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="self-start md:self-auto px-6 py-3 rounded-xl bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12] text-xs font-bold uppercase tracking-wider hover:bg-studioPink dark:hover:bg-emerald-400 hover:text-white dark:hover:text-[#0b0d12] transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <span>Start a Project</span>
            <IoArrowForward />
          </button>
        </div>
      </div>

      {/* Full-Width 3D World Scroll-Through Corridor */}
      {use3DWorld ? (
        <div
          ref={worldRef}
          className="relative mb-16"
          style={{ height: `${SERVICES.length * 82}vh` }}
        >
          <div className="sticky top-16 h-[calc(100vh-4.5rem)] min-h-[540px] max-h-[780px] w-full overflow-hidden flex flex-col justify-between bg-gradient-to-b from-[#eef0f5] via-[#f8fafc] to-[#e7ebf3] dark:from-[#07080d] dark:via-[#0d101b] dark:to-[#090b12] border-y border-black/10 dark:border-white/10">
            {/* Subtle Ambient Radial Glows */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_25%_30%,rgba(16,185,129,0.12),transparent_45%),radial-gradient(circle_at_75%_65%,rgba(236,72,153,0.12),transparent_45%)]"
            />

            {/* 3D Perspective Floor Grid (moves toward camera on scroll) */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[52%] overflow-hidden pointer-events-none [perspective:700px]"
            >
              <motion.div
                style={{
                  backgroundPositionY: gridBgY,
                  transformOrigin: 'top center',
                  rotateX: 74,
                }}
                className="w-[180%] -ml-[40%] h-[220%] bg-[linear-gradient(to_right,rgba(15,23,42,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.09)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(34,197,94,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,197,94,0.18)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_30%,black_100%)]"
              />
            </div>

            {/* 3D HUD Waypoints Bar */}
            <div className="relative z-30 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {SERVICES.map((svc, idx) => {
                    const isCur = idx === activeIdx;
                    return (
                      <button
                        key={svc.num}
                        type="button"
                        onClick={() => jumpToService(idx)}
                        className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          isCur
                            ? 'bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12] shadow-md'
                            : 'bg-white/85 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-black/10 dark:border-white/10'
                        }`}
                      >
                        <span className="font-mono mr-1.5 opacity-60">{svc.num}</span>
                        {svc.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                  3D WORLD · 0{activeIdx + 1} / 0{SERVICES.length}
                </span>
              </div>

              <div className="h-1 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-blue-500 to-studioPink"
                />
              </div>
            </div>

            {/* True 3D Depth Stage */}
            <div className="relative flex-1 w-full [perspective:1250px] [transform-style:preserve-3d]">
              {SERVICES.map((svc, idx) => (
                <Service3DStation
                  key={svc.num}
                  svc={svc}
                  idx={idx}
                  total={SERVICES.length}
                  scrollYProgress={scrollYProgress}
                  onNavigate={onNavigate}
                />
              ))}
            </div>

            {/* Bottom Scroll Cue */}
            <div className="relative z-30 pb-4 text-center">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {activeIdx < SERVICES.length - 1
                  ? '↓ Scroll to fly forward to next service'
                  : '✓ End of Services World — Continue Scrolling'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Reduced-Motion / Paused Fallback Grid */
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {SERVICES.map((svc) => {
            const { Art } = svc;
            return (
              <div key={svc.num} className="studio-card rounded-3xl p-7 flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <Art />
                  <span className={`px-3 py-1 rounded-full font-mono text-xs font-bold ${svc.pillBg}`}>
                    /{svc.num}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0b0d12] dark:text-white">
                    {svc.title}
                  </h3>
                  <p className={`text-sm font-semibold mt-0.5 mb-2 ${svc.accent}`}>{svc.subtitle}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{svc.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Compact 4-Step Delivery Lifecycle */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="studio-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b0d12] dark:text-white">
              How We Work
            </h3>
            <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
              DISCOVERY → LAUNCH
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DELIVERY_PROCESS.map((p) => (
              <div
                key={p.step}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-black/5 dark:border-white/10"
              >
                <span className="font-mono text-xs font-bold text-studioPink block mb-1">
                  STEP {p.step}
                </span>
                <h4 className="font-display text-base font-bold text-[#0b0d12] dark:text-white mb-0.5">
                  {p.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
