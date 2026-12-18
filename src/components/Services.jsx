import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  IoSparklesOutline,
  IoPhonePortraitOutline,
  IoHardwareChipOutline,
  IoCloudDoneOutline,
  IoArrowForward,
} from 'react-icons/io5';

const SERVICES = [
  {
    num: '01',
    icon: IoSparklesOutline,
    title: 'Agentic AI & LLM Systems',
    desc: 'Multi-agent automation, local SQLite RAG pipelines, and domain-tuned AI copilots built for low latency and high accuracy.',
    tags: ['Agent Orchestration', 'Local RAG', 'Whisper & Voice AI'],
  },
  {
    num: '02',
    icon: IoPhonePortraitOutline,
    title: 'Mobile & Cross-Device Software',
    desc: 'Production Kotlin & Jetpack Compose Android applications paired with Windows desktop companions and high-speed LAN sync.',
    tags: ['Kotlin & Compose', 'On-Device OCR', 'Desktop Bridges'],
  },
  {
    num: '03',
    icon: IoHardwareChipOutline,
    title: 'BLE Mesh & On-Device Edge AI',
    desc: 'Zero-internet peer-to-peer BLE mesh networking paired with quantized offline LLMs and real-time edge inference.',
    tags: ['BLE Mesh', 'Offline LLMs', 'Edge Inference'],
  },
  {
    num: '04',
    icon: IoCloudDoneOutline,
    title: 'Full-Stack Web & Cloud Platforms',
    desc: 'Scalable React web products, automated data aggregation feeds, and clean enterprise interfaces designed for conversion.',
    tags: ['React & Vite', 'API Architecture', 'UI/UX Systems'],
  },
];

const DELIVERY_PROCESS = [
  { step: '01', title: 'Discovery & Architecture', desc: 'System scoping, stack selection, and security modeling.' },
  { step: '02', title: 'Prototype & Validation', desc: 'Interactive UI and working AI/hardware proof-of-concepts.' },
  { step: '03', title: 'Full-Stack Engineering', desc: 'Production code across cloud, mobile, and embedded targets.' },
  { step: '04', title: 'Deployment & Support', desc: 'Release automation, monitoring, and continuous model tuning.' },
];

const Services = ({ onNavigate, motionPaused }) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  return (
    <section id="services" className="relative z-20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={animateMotion ? { opacity: 0, y: 24 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-black/10 dark:border-white/10"
        >
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2">
              (02) // Capabilities &amp; Solutions
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.025em] text-[#0b0d12] dark:text-white leading-none">
              What We Engineer
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="self-start md:self-auto px-6 py-3 rounded-xl bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12] text-xs font-bold uppercase tracking-wider hover:bg-studioPink dark:hover:bg-emerald-400 hover:text-white dark:hover:text-[#0b0d12] transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <span>Book Technical Call</span>
            <IoArrowForward />
          </button>
        </motion.div>

        {/* 4 Service Cards — One-by-One Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.num}
                initial={animateMotion ? { opacity: 0, y: 38, scale: 0.96 } : false}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 2) * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="studio-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-studioPink/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12] flex items-center justify-center text-2xl">
                      <Icon />
                    </div>
                    <span className="font-mono text-sm font-bold text-slate-400">
                      /{svc.num}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#0b0d12] dark:text-white mb-2.5">
                    {svc.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-black/10 dark:border-white/10">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-xs font-semibold text-[#0b0d12] dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Enterprise Delivery Pipeline — Steps Appear One-by-One */}
        <motion.div
          initial={animateMotion ? { opacity: 0, y: 28 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="studio-card rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b0d12] dark:text-white">
              Delivery Lifecycle
            </h3>
            <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
              DISCOVERY → PRODUCTION
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_PROCESS.map((p, idx) => (
              <motion.div
                key={p.step}
                initial={animateMotion ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-black/5 dark:border-white/10"
              >
                <span className="font-mono text-xs font-bold text-studioPink block mb-1.5">
                  STEP {p.step}
                </span>
                <h4 className="font-display text-base font-bold text-[#0b0d12] dark:text-white mb-1">
                  {p.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
