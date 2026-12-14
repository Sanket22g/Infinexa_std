import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  IoSparklesOutline,
  IoPhonePortraitOutline,
  IoHardwareChipOutline,
  IoGlobeOutline,
  IoArrowForward,
} from 'react-icons/io5';

const SERVICES = [
  {
    icon: IoSparklesOutline,
    tag: 'Agentic AI & RAG',
    title: 'Autonomous AI Systems',
    desc: 'Multi-agent orchestration, local SQLite RAG, and Whisper voice-to-action pipelines.',
    deliverables: ['Multi-Agent Flows', 'Local RAG', 'Voice AI'],
    accent: 'from-violet-600 to-indigo-600',
    sampleAppId: 'infinexastudio',
  },
  {
    icon: IoPhonePortraitOutline,
    tag: 'Mobile & Desktop',
    title: 'Android & Cross-Device Apps',
    desc: 'Local-first Kotlin & Jetpack Compose apps with ML Kit OCR and high-speed LAN PC sync.',
    deliverables: ['Jetpack Compose', 'ML Kit OCR', 'Desktop Sync'],
    accent: 'from-sky-500 to-cyan-500',
    sampleAppId: 'rememberx',
  },
  {
    icon: IoHardwareChipOutline,
    tag: 'Embedded + Edge ML',
    title: 'Smart Hardware & Sensor AI',
    desc: 'ESP32 wearables, flex sensors, and MPU6050 IMUs with custom multi-language gesture AI.',
    deliverables: ['ESP32 Telemetry', 'Custom ML', 'Multi-Language'],
    accent: 'from-fuchsia-500 to-purple-600',
    sampleAppId: 'signvoice-gloves',
  },
  {
    icon: IoGlobeOutline,
    tag: 'Web Platforms',
    title: 'AI & EdTech Products',
    desc: 'High-craft React web apps, real-time AI news feeds, prompt ops, and predictive analytics.',
    deliverables: ['React UI/UX', 'Live Feeds', 'Analytics'],
    accent: 'from-emerald-500 to-teal-500',
    sampleAppId: 'meritmap',
  },
];

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    text: 'Align on product scope, data flows, and target platforms.',
  },
  {
    step: '02',
    title: 'Rapid AI Prototyping',
    text: 'Ship interactive UI and working AI/hardware PoCs early.',
  },
  {
    step: '03',
    title: 'Production Engineering',
    text: 'Build clean, offline-ready Android, Web, Python & ESP32 code.',
  },
  {
    step: '04',
    title: 'Launch & Scale',
    text: 'Deploy to Play Store, Web, and Desktop with ongoing tuning.',
  },
];

const Services = ({ motionPaused, onFlyToApp, onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  return (
    <section
      id="services"
      className="px-5 sm:px-10 py-16 sm:py-24 border-t border-white/45 dark:border-white/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-studioViolet dark:text-primeCyan mb-3 block">
            What We Do · Engineering Practices
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#1c1938] dark:text-white leading-[1.08] tracking-[-0.02em]">
            Enterprise{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan dark:from-white dark:via-primeCyan dark:to-studioViolet">
              Capabilities &amp; Services
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mt-3 max-w-2xl leading-relaxed">
            End-to-end engineering across autonomous AI, native mobile, smart hardware, and modern web platforms.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="self-start lg:self-auto px-6 py-3.5 rounded-full bg-[#1c1938] dark:bg-white text-white dark:text-[#1c1938] text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-md hover:scale-[1.03] transition-transform cursor-pointer flex items-center gap-2 shrink-0"
        >
          <span>Request Consultation</span>
          <IoArrowForward />
        </button>
      </div>

      {/* 4 Service Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {SERVICES.map((svc, idx) => {
          const Icon = svc.icon;
          return (
            <motion.div
              key={svc.title}
              initial={animateMotion ? { opacity: 0, y: 16 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="glass-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br ${svc.accent} text-white flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="text-2xl" />
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200/80 dark:border-white/15 text-xs font-bold text-studioViolet dark:text-primeCyan">
                    {svc.tag}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#1c1938] dark:text-white mb-2.5">
                  {svc.title}
                </h3>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {svc.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {svc.deliverables.map((d) => (
                    <span
                      key={d}
                      className="px-3 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-[#1c1938] dark:text-slate-200"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onFlyToApp(svc.sampleAppId)}
                  className="text-xs sm:text-sm font-extrabold text-studioViolet dark:text-primeCyan hover:underline cursor-pointer flex items-center gap-1 shrink-0"
                >
                  <span>See Proof</span>
                  <IoArrowForward />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 4-Step Company Delivery Process */}
      <div className="rounded-[28px] bg-gradient-to-r from-[#1c1938] via-[#262152] to-[#162d4c] text-white p-7 sm:p-9 border border-white/15 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-primeCyan">
              How We Work
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
              From Idea to Shipped Product
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-300">
            4-STAGE ENGINEERING PIPELINE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DELIVERY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white/[0.07] border border-white/10 p-5 flex flex-col gap-2"
            >
              <span className="text-xs font-mono font-extrabold text-primeCyan">
                STEP {item.step}
              </span>
              <h4 className="text-base sm:text-lg font-extrabold text-white">{item.title}</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
