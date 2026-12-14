import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  IoLayersOutline,
  IoHardwareChipOutline,
  IoPhonePortraitOutline,
  IoSparklesOutline,
  IoGlobeOutline,
  IoCodeSlashOutline,
} from 'react-icons/io5';

const CAPABILITY_PILLARS = [
  {
    icon: IoPhonePortraitOutline,
    tag: 'Mobile & Desktop',
    title: 'Local-First Knowledge Systems',
    detail: 'Kotlin, Jetpack Compose, Room SQLite RAG, ML Kit OCR & raw-TCP LAN sync (RememberX).',
    gradient: 'from-indigo-500 to-cyan-500',
  },
  {
    icon: IoHardwareChipOutline,
    tag: 'Embedded + Edge ML',
    title: 'Wearable Sensor AI',
    detail: 'ESP32, flex sensors, MPU6050 IMU & custom-trained multi-language sentence AI (SignVoice).',
    gradient: 'from-fuchsia-500 to-violet-500',
  },
  {
    icon: IoGlobeOutline,
    tag: 'Agentic Crowdsourcing',
    title: 'Real-Time Intelligence Feeds',
    detail: 'Autonomous news synthesis, research tracking & daily 9:00 AM IST briefings (MyAiUpdate).',
    gradient: 'from-sky-500 to-emerald-500',
  },
  {
    icon: IoCodeSlashOutline,
    tag: 'Frameworks & Web',
    title: 'Multi-Agent & Creator Platforms',
    detail: 'Python agent orchestration (InfinexaStudio), prompt ops (YourPrompty) & EdTech (MeritMap).',
    gradient: 'from-amber-500 to-rose-500',
  },
];

const About = ({ motionPaused }) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  return (
    <section
      id="about-ai"
      className="px-5 sm:px-10 py-14 sm:py-20 border-t border-white/45 dark:border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Professional Studio Architecture Bento Card */}
        <motion.div
          initial={animateMotion ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <div className="rounded-[32px] bg-gradient-to-br from-[#1c1938] via-[#241f4d] to-[#132a46] text-white p-6 sm:p-8 shadow-[0_24px_60px_rgba(28,25,56,0.24)] border border-white/20">
            {/* Top Studio Header */}
            <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div className="flex items-center gap-3.5">
                <img
                  src="/infinexa_studio.jpg"
                  alt="Infinexa Studio Emblem"
                  className="w-12 h-12 rounded-2xl object-cover border border-white/25 shadow-md"
                />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-primeCyan">
                    Infinexa Engineering Stack
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">
                    Full-Spectrum Product Lab
                  </h3>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-slate-200">
                <IoLayersOutline className="text-primeCyan" />
                <span>6 Products</span>
              </span>
            </div>

            {/* 2x2 Architecture Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {CAPABILITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white/[0.07] hover:bg-white/[0.11] border border-white/10 p-4 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center text-white shadow-md`}
                      >
                        <Icon className="text-lg" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300">
                        {pillar.tag}
                      </span>
                    </div>
                    <h4 className="text-sm font-extrabold text-white mb-1">{pillar.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{pillar.detail}</p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Platform Strip */}
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <IoSparklesOutline className="text-primeCyan text-base" />
                <span>Android · Windows · Web · ESP32 Hardware</span>
              </div>
              <span className="font-mono text-[11px] font-bold text-primeCyan">
                LOCAL-FIRST + CLOUD AI
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: Preserved Infinexa Studio Narrative */}
        <motion.div
          initial={animateMotion ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-studioViolet dark:text-primeCyan mb-3 block">
            About Infinexa Studio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1c1938] dark:text-white mb-5 leading-tight">
            We Don&apos;t Just Build Software.
            <br />
            We Architect{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan dark:from-primeCyan dark:to-white">
              Experiences.
            </span>
          </h2>

          <p className="text-base text-slate-700 dark:text-slate-300 mb-7 leading-relaxed">
            As the parent company, Infinexa Studio drives innovation across multiple sectors. From AI solutions and local-first productivity apps to assistive smart hardware and educational platforms, our goal is to craft digital products that boast next-level UI/UX and unparalleled functionality. We exist to help people by building solutions that craft super marketing stories.
          </p>

          <ul className="space-y-3.5">
            {[
              {
                title: 'Software Engineering',
                text: 'Robust, scalable, and secure architecture across Android, Desktop, Cloud & ESP32.',
              },
              {
                title: 'Futuristic UI/UX',
                text: 'Micro-interactions, spatial motion, glassmorphism, and immersive product design.',
              },
              {
                title: 'AI Integration',
                text: 'Local-first RAG, Whisper voice intelligence, prompt hubs, and custom-trained gesture ML.',
              },
            ].map((item, idx) => (
              <li
                key={idx}
                className="glass-card rounded-2xl p-4 flex items-start gap-4 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#1c1938] dark:bg-primeCyan text-white dark:text-[#1c1938] flex items-center justify-center shrink-0 mt-0.5 font-bold text-sm shadow-sm">
                  ✓
                </div>
                <div>
                  <h3 className="text-[#1c1938] dark:text-white font-extrabold text-base mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
