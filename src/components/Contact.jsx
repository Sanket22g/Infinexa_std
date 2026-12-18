import React, { useState } from 'react';
import {
  IoArrowForward,
  IoMailOutline,
  IoCheckmarkCircle,
  IoLocationOutline,
  IoCalendarOutline,
} from 'react-icons/io5';

const PROJECT_TYPES = [
  'Agentic AI & Automation',
  'Android & Desktop App',
  'BLE Mesh & Offline LLM',
  'Full-Stack Web Platform',
];

const Contact = () => {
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
      `Name: ${name}\nEmail: ${email}\nFocus Area: ${projectType}\n\nProject Brief:\n${brief || 'Looking to collaborate with Infinexa Studio.'}`
    );
    window.location.href = `mailto:hello@infinexastudio.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="relative z-20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2">
              (05) // Contact &amp; Inquiries
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.025em] text-[#0b0d12] dark:text-white leading-none">
              Start A Project
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md">
            Partner with Infinexa Studio to scope, architect, and ship your next product.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Studio Info */}
          <div className="lg:col-span-5 studio-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0b0d12] dark:text-white mb-3">
                Let&apos;s build something extraordinary.
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                Whether you need an autonomous AI pipeline, a local-first mobile app, or custom smart hardware, our studio delivers from blueprint to release.
              </p>

              <div className="space-y-3">
                <a
                  href="mailto:hello@infinexastudio.com"
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-black/5 dark:border-white/10 hover:border-studioPink transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12] flex items-center justify-center shrink-0">
                    <IoMailOutline className="text-lg" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      Direct Email
                    </div>
                    <div className="text-sm font-bold text-[#0b0d12] dark:text-white">
                      hello@infinexastudio.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-black/5 dark:border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <IoLocationOutline className="text-lg" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      Operations
                    </div>
                    <div className="text-sm font-bold text-[#0b0d12] dark:text-white">
                      India · Remote Global Engineering
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="mailto:hello@infinexastudio.com?subject=Schedule%20a%20Discovery%20Call"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-studioPink hover:underline"
            >
              <IoCalendarOutline className="text-base" />
              <span>Schedule a Discovery Call →</span>
            </a>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 studio-card rounded-3xl p-7 sm:p-9">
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
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/10 border border-black/10 dark:border-white/15 text-sm text-[#0b0d12] dark:text-white placeholder-slate-400 outline-none focus:border-studioPink"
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
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/10 border border-black/10 dark:border-white/15 text-sm text-[#0b0d12] dark:text-white placeholder-slate-400 outline-none focus:border-studioPink"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  Project Scope
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PROJECT_TYPES.map((type) => {
                    const active = projectType === type;
                    return (
                      <label
                        key={type}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#0b0d12] dark:bg-white text-white dark:text-[#0b0d12] border-transparent'
                            : 'bg-slate-50 dark:bg-white/5 text-[#0b0d12] dark:text-slate-200 border-black/10 dark:border-white/15'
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
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            active ? 'bg-emerald-400' : 'bg-slate-400'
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
                  Brief
                </label>
                <textarea
                  id="contact-brief"
                  name="brief"
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Share goals, timeline, and target platforms..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/10 border border-black/10 dark:border-white/15 text-sm text-[#0b0d12] dark:text-white placeholder-slate-400 outline-none focus:border-studioPink"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-xl bg-studioPink hover:bg-pink-600 text-white text-xs font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(236,72,153,0.35)] transition-transform hover:scale-[1.02] cursor-pointer inline-flex items-center gap-2"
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
                    <span>Opening your email client with inquiry details!</span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
