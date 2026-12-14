import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  IoArrowForward,
  IoCalendarOutline,
  IoMailOutline,
  IoCheckmarkCircle,
  IoLocationOutline,
} from 'react-icons/io5';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

const PROJECT_TYPES = [
  'Agentic AI & RAG Systems',
  'Android & Desktop App',
  'Embedded ESP32 & Edge ML',
  'Full-Stack Web Platform',
];

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [brief, setBrief] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const subject = encodeURIComponent(`[Infinexa Studio Inquiry] ${projectType} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nFocus Area: ${projectType}\n\nProject Brief:\n${brief || 'Looking to discuss a new build with Infinexa Studio.'}`
    );
    window.location.href = `mailto:hello@infinexastudio.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section
      id="contact"
      className="px-5 sm:px-10 py-14 sm:py-20 border-t border-white/45 dark:border-white/10"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        {/* Left: Direct Company Contact Info */}
        <div className="lg:col-span-5 glass-card rounded-[32px] p-7 sm:p-9 flex flex-col justify-between gap-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-studioViolet/15 dark:bg-primeCyan/15 text-studioViolet dark:text-primeCyan text-xs font-extrabold uppercase tracking-widest mb-4">
              Partner With Infinexa Studio
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1c1938] dark:text-white mb-4 leading-tight">
              Let&apos;s Build the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c1938] via-studioViolet to-primeCyan dark:from-primeCyan dark:to-white">
                Future Together
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              Ready to craft your next super marketing story or deploy a custom AI, mobile, or smart-hardware product? Reach out directly to our engineering studio.
            </p>

            <div className="space-y-3">
              <a
                href="mailto:hello@infinexastudio.com"
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:border-studioViolet transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1c1938] dark:bg-primeCyan text-white dark:text-[#1c1938] flex items-center justify-center shrink-0">
                  <IoMailOutline className="text-lg" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Studio Email
                  </div>
                  <div className="text-sm font-extrabold text-[#1c1938] dark:text-white">
                    hello@infinexastudio.com
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
                <div className="w-10 h-10 rounded-xl bg-studioViolet text-white flex items-center justify-center shrink-0">
                  <IoLocationOutline className="text-lg" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Global Remote Studio
                  </div>
                  <div className="text-sm font-extrabold text-[#1c1938] dark:text-white">
                    India · Serving Clients Worldwide
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <a
              href="mailto:hello@infinexastudio.com?subject=Schedule%20a%20Discovery%20Call"
              className="text-xs font-extrabold uppercase tracking-wider text-studioViolet dark:text-primeCyan hover:underline inline-flex items-center gap-1.5"
            >
              <IoCalendarOutline className="text-base" />
              <span>Schedule a Discovery Call →</span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/company/infinexa-studio/?viewAsMember=true"
                target="_blank"
                rel="noreferrer"
                aria-label="Infinexa Studio LinkedIn"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-[#1c1938] dark:text-white flex items-center justify-center hover:bg-[#1c1938] hover:text-white transition-colors"
              >
                <FaLinkedinIn className="text-sm" />
              </a>
              <a
                href="https://github.com/sanketghadge/InfinexaStudio"
                target="_blank"
                rel="noreferrer"
                aria-label="Infinexa Studio GitHub"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 text-[#1c1938] dark:text-white flex items-center justify-center hover:bg-[#1c1938] hover:text-white transition-colors"
              >
                <FaGithub className="text-sm" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Interactive Project Inquiry Form */}
        <div className="lg:col-span-7 glass-card rounded-[32px] p-7 sm:p-9">
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1c1938] dark:text-white mb-1">
            Start a Project Inquiry
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
            Share what you&apos;re building and we&apos;ll prepare a technical roadmap and estimate.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-sm text-[#1c1938] dark:text-white placeholder-slate-400 outline-none focus:border-studioViolet dark:focus:border-primeCyan"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Work Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-sm text-[#1c1938] dark:text-white placeholder-slate-400 outline-none focus:border-studioViolet dark:focus:border-primeCyan"
                />
              </div>
            </div>

            <fieldset>
              <legend className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                Service / Focus Area
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PROJECT_TYPES.map((type) => {
                  const active = projectType === type;
                  return (
                    <label
                      key={type}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border text-xs font-bold cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#1c1938] dark:bg-white text-white dark:text-[#1c1938] border-transparent shadow-sm'
                          : 'bg-slate-100/80 dark:bg-white/5 text-[#1c1938] dark:text-slate-200 border-slate-200 dark:border-white/15 hover:bg-slate-200/70 dark:hover:bg-white/10'
                      }`}
                    >
                      <input
                        type="radio"
                        name="projectType"
                        value={type}
                        checked={active}
                        onChange={() => setProjectType(type)}
                        className="visually-hidden"
                      />
                      <span
                        className={`w-3 h-3 rounded-full border-2 shrink-0 ${
                          active
                            ? 'bg-primeCyan border-primeCyan dark:bg-studioViolet dark:border-studioViolet'
                            : 'border-slate-400'
                        }`}
                      />
                      <span>{type}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="contact-brief"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
              >
                Project Brief
              </label>
              <textarea
                id="contact-brief"
                name="brief"
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Tell us about your app, AI workflow, or hardware goals..."
                className="w-full px-4 py-3 rounded-2xl bg-slate-100/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-sm text-[#1c1938] dark:text-white placeholder-slate-400 outline-none focus:border-studioViolet dark:focus:border-primeCyan"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#1c1938] hover:bg-[#2a2554] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#1c1938] text-xs font-extrabold uppercase tracking-wider shadow-[0_12px_28px_rgba(28,25,56,0.28)] transition-transform hover:scale-[1.02] cursor-pointer inline-flex items-center gap-2"
              >
                <span>Send Inquiry</span>
                <IoArrowForward />
              </button>

              {sent && (
                <div
                  role="status"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400"
                >
                  <IoCheckmarkCircle className="text-base" />
                  <span>Opening your email client with the inquiry details!</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
