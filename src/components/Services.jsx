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
    title: 'Autonomous AI Systems & Workflows',
    desc: 'Custom multi-agent orchestration, SQL-pushdown local RAG over SQLite/Room, Whisper voice pipelines, and tool-use LLM engines built for speed and token efficiency.',
    deliverables: ['Multi-Agent Orchestration', 'Local & Cloud RAG', 'Voice-to-Action AI'],
    accent: 'from-violet-600 to-indigo-600',
    sampleAppId: 'infinexastudio',
  },
  {
    icon: IoPhonePortraitOutline,
    tag: 'Mobile & Desktop',
    title: 'Native Android & Cross-Device Software',
    desc: 'Local-first Kotlin & Jetpack Compose apps, on-device ML Kit OCR, alarm-backed trackers, and custom zero-dependency LAN TCP/UDP sync paired with Windows desktop companions.',
    deliverables: ['Kotlin & Jetpack Compose', 'On-Device ML Kit OCR', 'Desktop Companion Sync'],
    accent: 'from-sky-500 to-cyan-500',
    sampleAppId: 'rememberx',
  },
  {
    icon: IoHardwareChipOutline,
    tag: 'Embedded & Edge ML',
    title: 'Smart Hardware & Sensor AI Integration',
    desc: 'End-to-end wearable prototyping with ESP32, flex sensors, and MPU6050 IMUs paired with custom-trained gesture ML models and real-time multi-language AI output.',
    deliverables: ['ESP32 & Sensor Fusion', 'Gesture ML Training', 'Multi-Language Output'],
    accent: 'from-fuchsia-500 to-purple-600',
    sampleAppId: 'signvoice-gloves',
  },
  {
    icon: IoGlobeOutline,
    tag: 'Web & Product Platforms',
    title: 'Full-Stack AI & EdTech Platforms',
    desc: 'Modern, responsive React web platforms, real-time agent-crowdsourced news feeds, prompt engineering hubs, and predictive analytics products built to scale.',
    deliverables: ['React & Vite UI/UX', 'Real-Time Data Feeds', 'Predictive Analytics'],
    accent: 'from-emerald-500 to-teal-500',
    sampleAppId: 'meritmap',
  },
];

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Architecture & Discovery',
    text: 'We scope product requirements, data flows, hardware/model constraints, and target platforms.',
  },
  {
    step: '02',
    title: 'Rapid AI & UX Prototyping',
    text: 'Interactive prototypes and working AI/hardware proof-of-concepts delivered early for fast validation.',
  },
  {
    step: '03',
    title: 'Production Engineering',
    text: 'Clean, maintainable code across Android, Python, React, and embedded C++/ESP32 with offline-first reliability.',
  },
  {
    step: '04',
    title: 'Launch & Continuous Evolution',
    text: 'Play Store / Web / Desktop deployment, telemetry tuning, and custom model iteration as usage grows.',
  },
];

const Services = ({ motionPaused, onFlyToApp, onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  return (
    <section
      id="services"
      className="px-5 sm:px-10 py-14 sm:py-18 border-t border-white/45 dark:border-white/10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-studioViolet dark:text-primeCyan mb-2 block">
            What We Do · Engineering Practices
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1c1938] dark:text-white leading-tight">
            Enterprise-Grade{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan dark:from-white dark:via-primeCyan dark:to-studioViolet">
              Capabilities &amp; Services
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            From autonomous multi-agent backends to native mobile apps and embedded ESP32 hardware, Infinexa Studio builds complete products ready for real users.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="self-start lg:self-auto px-5 py-2.5 rounded-full bg-[#1c1938] dark:bg-white text-white dark:text-[#1c1938] text-xs font-extrabold uppercase tracking-wider shadow-md hover:scale-[1.03] transition-transform cursor-pointer flex items-center gap-2 shrink-0"
        >
          <span>Request Consultation</span>
          <IoArrowForward />
        </button>
      </div>

      {/* 4 Service Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {SERVICES.map((svc, idx) => {
          const Icon = svc.icon;
          return (
            <motion.div
              key={svc.title}
              initial={animateMotion ? { opacity: 0, y: 16 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="glass-card rounded-[28px] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${svc.accent} text-white flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="text-2xl" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200/80 dark:border-white/15 text-[11px] font-bold text-studioViolet dark:text-primeCyan">
                    {svc.tag}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#1c1938] dark:text-white mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {svc.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {svc.deliverables.map((d) => (
                    <span
                      key={d}
                      className="px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-[11px] font-semibold text-[#1c1938] dark:text-slate-200"
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onFlyToApp(svc.sampleAppId)}
                  className="text-xs font-extrabold text-studioViolet dark:text-primeCyan hover:underline cursor-pointer flex items-center gap-1 shrink-0"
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
      <div className="rounded-[28px] bg-gradient-to-r from-[#1c1938] via-[#262152] to-[#162d4c] text-white p-6 sm:p-8 border border-white/15 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primeCyan">
              How We Work
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold mt-0.5">
              From Idea to Shipped Product
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-300">
            4-STAGE ENGINEERING PIPELINE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DELIVERY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white/[0.07] border border-white/10 p-4 flex flex-col gap-2"
            >
              <span className="text-xs font-mono font-extrabold text-primeCyan">
                STEP {item.step}
              </span>
              <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
