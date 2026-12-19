import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  IoShieldCheckmarkOutline,
  IoSpeedometerOutline,
  IoLayersOutline,
  IoCodeSlashOutline,
} from 'react-icons/io5';

const STANDARDS = [
  {
    icon: IoShieldCheckmarkOutline,
    title: 'Security & Privacy First',
    desc: 'Built with encrypted local storage, secure authentication, and strict data isolation to protect every user and business workflow.',
  },
  {
    icon: IoSpeedometerOutline,
    title: 'High-Performance Engineering',
    desc: 'Optimized data pipelines, smooth GPU-accelerated interfaces, and fast AI inference deliver responsive experiences at scale.',
  },
  {
    icon: IoLayersOutline,
    title: 'Cross-Platform Architecture',
    desc: 'Modular systems designed to work seamlessly across Android, web browsers, desktop software, and cloud infrastructure.',
  },
  {
    icon: IoCodeSlashOutline,
    title: 'Production-Ready Code',
    desc: 'Clean, maintainable architecture, automated testing, and reliable CI/CD pipelines built for long-term product growth.',
  },
];

const TECH_ECOSYSTEM = [
  'Android & Mobile Apps',
  'Modern Web Frameworks',
  'Cloud & REST APIs',
  'RAG & Vector Search',
  'Multi-Agent AI Systems',
  'On-Device & Edge AI',
  'Relational & NoSQL Databases',
  'Interactive 3D & UI/UX',
  'DevOps & Containerization',
];

const About = ({ motionPaused }) => {
  const prefersReducedMotion = useReducedMotion();
  const animateMotion = !prefersReducedMotion && !motionPaused;

  return (
    <section id="about-ai" className="relative z-20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2">
              (04) // Engineering Standards
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.025em] text-[#0b0d12] dark:text-white leading-none">
              Built For Scale
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md">
            Infinexa Studio combines thoughtful product design with dependable mobile, web, and AI engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {STANDARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={animateMotion ? { opacity: 0, y: 30, scale: 0.96 } : false}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="studio-card rounded-3xl p-6 flex flex-col gap-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl">
                  <Icon />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0b0d12] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Technology & Capability Matrix */}
        <div className="studio-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-studioPink block mb-1">
              Technology Domains
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b0d12] dark:text-white">
              Flexible Stack Tailored to Every Project
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end max-w-2xl">
            {TECH_ECOSYSTEM.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 border border-black/5 dark:border-white/10 text-xs font-semibold text-[#0b0d12] dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
