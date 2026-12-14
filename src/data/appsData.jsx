import React from 'react';

/**
 * Crisp 3D-clay SVG emblem for RememberX (when rendered as an app logo badge)
 */
export const RememberXLogo = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" className={className} role="img" aria-label="RememberX Logo">
    <defs>
      <linearGradient id="rxBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e1b4b" />
        <stop offset="55%" stopColor="#312e81" />
        <stop offset="100%" stopColor="#0ea5e9" />
      </linearGradient>
      <linearGradient id="rxRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#rxBg)" />
    <rect x="6" y="6" width="52" height="52" rx="14" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
    <path
      d="M20 44V20h12.5c5.2 0 8.5 2.9 8.5 7.4 0 3.4-2 5.9-5.2 6.8L43 44h-6.6l-6.2-8.8H26V44h-6zm6-13.5h5.8c2.2 0 3.5-1.1 3.5-2.9 0-1.9-1.3-2.9-3.5-2.9H26v5.8z"
      fill="#ffffff"
    />
    <circle cx="46" cy="18" r="5.5" fill="url(#rxRibbon)" />
    <path d="M44 18h4M46 16v4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/**
 * Crisp 3D-clay SVG emblem for SignVoice AI Smart Gloves
 */
export const SmartGlovesLogo = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" className={className} role="img" aria-label="SignVoice AI Smart Gloves Logo">
    <defs>
      <linearGradient id="gloveBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ec4899" />
        <stop offset="50%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="gloveHand" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#e0e7ff" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#gloveBg)" />
    <rect x="6" y="6" width="52" height="52" rx="14" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
    {/* Stylized robotic/sensor hand silhouette */}
    <path
      d="M23 45c-4.4 0-7.5-3.1-7.5-7.6V29c0-1.5 1.2-2.6 2.6-2.6s2.6 1.1 2.6 2.6v4.5h1.5V19.6c0-1.5 1.2-2.6 2.6-2.6s2.6 1.1 2.6 2.6v10.2h1.5V17.4c0-1.5 1.2-2.6 2.6-2.6s2.6 1.1 2.6 2.6v12.4h1.5V20c0-1.5 1.2-2.6 2.6-2.6s2.6 1.1 2.6 2.6v11.6h1.3l2.6-3.7c1-1.3 2.8-1.5 4-.5 1.1.9 1.3 2.5.4 3.7l-5.7 8.4c-1.8 3.2-5 5.5-9.2 5.5H23z"
      fill="url(#gloveHand)"
    />
    {/* Flex sensor nodes & MPU chip glow */}
    <circle cx="24.8" cy="21" r="1.7" fill="#06b6d4" />
    <circle cx="31.5" cy="19" r="1.7" fill="#ec4899" />
    <circle cx="38.2" cy="21.5" r="1.7" fill="#8b5cf6" />
    <rect x="27" y="34" width="9" height="6" rx="2" fill="#312e81" />
    <circle cx="31.5" cy="37" r="1.4" fill="#2ec4b6" />
  </svg>
);

export const APPS_DATA = [
  {
    id: 'rememberx',
    title: 'RememberX',
    shortLabel: 'AI Second Brain',
    category: 'Android App + Windows Desktop Companion',
    badge: 'Local-First AI OS',
    roleLine: 'Role: Solo Developer & Product Designer · Studio: INFINEXA Studio',
    headline: 'RememberX — AI Second Brain & Cross-Device Hub',
    shortSummary:
      'Local-first Android knowledge OS in Kotlin & Jetpack Compose with on-device ML Kit OCR, Groq Whisper/LLM RAG over Room SQLite, and a custom 512 KB binary TCP Wi-Fi share engine to Windows.',
    summary:
      'Built a local-first Android knowledge assistant in Kotlin & Jetpack Compose that turns scattered links, voice memos, screenshots, job postings, and meeting invites into searchable, alarm-backed structured items using on-device ML Kit OCR, Groq LLMs/Whisper, and Room SQLite—paired with a custom raw-TCP Wi-Fi transfer engine (plus a Windows Python desktop app) for direct phone-to-PC file sharing.',
    overview:
      'RememberX is a local-first personal knowledge OS for Android designed to eliminate scattered browser tabs, forgotten screenshots, missed deadlines, and slow USB file transfers.',
    highlights: [
      {
        title: 'SQL-Pushdown Local RAG & AI Chat',
        desc: 'Queries Room (SQLite) directly with indexed filters (LIMIT 80) and injects compact context into Groq LLMs so users can ask natural-language questions over large personal archives without loading everything into memory.',
      },
      {
        title: 'Voice Dump & Whisper AI Memos',
        desc: 'Captures spoken thoughts via Android speech recognition / Whisper (whisper-large-v3-turbo), extracting structured tasks, key decisions, checklists, jobs, and meetings in one tap.',
      },
      {
        title: 'On-Device OCR & Share Sheet Capture',
        desc: 'Integrates Google ML Kit text recognition and ACTION_SEND intent filters (links, text, images, PDFs) plus Jsoup OpenGraph scraping to auto-populate titles, thumbnails, tags, and AlarmManager meeting reminders.',
      },
      {
        title: 'Dedicated Trackers & Smart Connections',
        desc: 'Includes a Job Application pipeline, Meetings & Deadlines agenda, Reels & Shorts hub, AI Auto-Clean topic folder clustering, and cross-item relationship surfacing.',
      },
      {
        title: 'Custom Wireless Fast PC Share (RFS1 Protocol)',
        desc: 'Engineered a zero-dependency binary TCP streaming server (512 KB chunked transfers + HTTP browser fallback) with UDP beacon auto-discovery (FastShareBeacon) and a companion Windows GUI app (FastShare_GUI.pyw) for direct LAN phone-to-PC file and video transfers.',
      },
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'MVVM + StateFlow',
      'Room (SQLite + FTS)',
      'Groq API (LLM & Whisper)',
      'Google ML Kit OCR',
      'OkHttp & Jsoup',
      'AlarmManager',
      'TCP/UDP Sockets',
      'Python (Tkinter)',
    ],
    image: '/rememberx-showcase.jpg',
    logoType: 'rememberx',
    accent: 'from-indigo-500 via-sky-500 to-cyan-400',
    orbColor: 'from-indigo-500/30 to-cyan-400/30',
    link: '#contact',
    ctaText: 'Read Full Case Study',
  },
  {
    id: 'myaiupdate',
    title: 'MyAiUpdate',
    shortLabel: 'Real-Time AI News',
    category: 'Real-Time AI News & Research Feed',
    badge: 'Play Store · Live Feed',
    roleLine: 'Role: Creator & AI Pipeline Architect · Studio: INFINEXA Studio',
    headline: 'MyAiUpdate — Real-Time AI News & Research Feed',
    shortSummary:
      'Daily 9:00 AM IST AI news feed on Play Store using autonomous agent crowdsourcing to synthesize model launches, research papers, and developer tools.',
    summary:
      'Your daily AI news feed delivering curated, synthesized reports on AI breakthroughs, research papers, model releases, and developer tools every morning at 9:00 AM IST—powered by autonomous AI agent crowdsourcing.',
    overview:
      'MyAiUpdate eliminates AI information overload by transforming noisy feeds into crisp, dual-theme mobile briefings with real-time news banners, verified source clustering, and daily research summaries.',
    highlights: [
      {
        title: 'Real-Time AI News & Banner Stream',
        desc: 'Tracks breaking AI model launches, open-weights releases, and industry shifts in real time across the live feed banner.',
      },
      {
        title: 'Daily Updates at 9:00 AM IST',
        desc: 'Delivers a structured morning digest so engineers, students, and founders catch up on every major release in minutes.',
      },
      {
        title: 'AI Agent Crowdsourcing',
        desc: 'Autonomous research agents gather, cross-check, and rank announcements across papers, repos, and developer ecosystems.',
      },
      {
        title: 'Synthesized Reports & Dual UI',
        desc: 'Clean Light & Dark mobile interfaces built for effortless reading of research breakdowns, tool comparisons, and release highlights.',
      },
    ],
    techStack: [
      'AI Agent Crowdsourcing',
      'Real-Time News Feed',
      'Synthesized Reports',
      'Android App',
      'Play Store',
      'Dark & Light Themes',
    ],
    image: '/myaiupdate-banner.jpg',
    logoImage: '/myaiupdate-logo.jpg',
    logoType: 'image',
    accent: 'from-sky-500 via-teal-400 to-amber-400',
    orbColor: 'from-sky-400/30 to-orange-400/30',
    link: '#contact',
    ctaText: 'Explore App Banner',
  },
  {
    id: 'signvoice-gloves',
    title: 'SignVoice AI Gloves',
    shortLabel: 'Smart AI Gloves',
    category: 'Wearable Hardware + Edge ML & Sentence AI',
    badge: 'ESP32 · Hardware AI',
    roleLine: 'Role: Embedded Hardware & AI Engineer · Studio: INFINEXA Studio',
    headline: 'SignVoice — Smart AI Hand Gloves & Multi-Language Translator',
    shortSummary:
      'Wearable ESP32 + Flex Sensor + MPU6050 smart gloves running an ML gesture model and AI sentence builder with multi-language voice output and custom-word training.',
    summary:
      'Wearable assistive smart gloves built with flex sensors, an MPU6050 6-axis IMU, and an ESP32 microcontroller. As the user performs hand actions, on-board sensors stream motion data to an ML model and AI sentence engine that forms natural multi-language sentences—plus lets users train custom words on their own gestures.',
    overview:
      'Designed to bridge communication barriers effortlessly: slip on the smart gloves, perform natural hand gestures, and watch raw flex & orientation signals transform into fluent spoken and translated sentences in real time.',
    highlights: [
      {
        title: 'Flex Sensors + MPU6050 + ESP32 Telemetry',
        desc: 'Reads per-finger bend angles via flex sensors alongside 3-axis accelerometer and gyroscope orientation from the MPU6050 IMU, streamed wirelessly by ESP32.',
      },
      {
        title: 'ML Gesture Decoder & AI Sentence Builder',
        desc: 'An ML classification model interprets finger-pose sequences while an AI language layer forms complete, grammatically natural sentences rather than choppy single words.',
      },
      {
        title: 'Multi-Language Real-Time Output',
        desc: 'Instantly translates and voices formed sentences across multiple languages (English, Hindi, Marathi, Spanish, and more) for inclusive communication.',
      },
      {
        title: 'Custom Word AI Model Training',
        desc: 'Users can record new personalized hand gestures right inside the app to train and expand the AI model with custom words and domain-specific phrases.',
      },
    ],
    techStack: [
      'ESP32',
      'Flex Sensors',
      'MPU6050 (IMU)',
      'ML Gesture Classifier',
      'AI Sentence Formation',
      'Multi-Language NLP',
      'Custom Word Trainer',
    ],
    logoType: 'gloves',
    interactiveGloves: true,
    accent: 'from-fuchsia-500 via-violet-500 to-cyan-400',
    orbColor: 'from-fuchsia-500/30 to-violet-500/30',
    link: '#contact',
    ctaText: 'Test Live Gesture Sim',
  },
  {
    id: 'infinexastudio',
    title: 'InfinexaStudio',
    shortLabel: 'Agentic AI Core',
    category: 'Agentic AI Framework',
    badge: 'Open Source AI',
    roleLine: 'Role: Core Architect · Studio: INFINEXA Studio',
    headline: 'InfinexaStudio — Autonomous Multi-Agent Framework',
    shortSummary:
      'Lightweight Python framework for multi-agent workflows, native tool-use loops, and token-efficient decentralized orchestration.',
    summary:
      'A lightweight, professional Python framework for autonomous multi-agent workflows, native tool-use loops, and decentralized coordination. Built for developers seeking token-efficient agent orchestration.',
    overview:
      'Engineered to give developers deterministic control over multi-agent tool execution loops without heavy boilerplate or token bloat.',
    highlights: [
      {
        title: 'Native Tool-Use Loops',
        desc: 'Fast, low-overhead agent execution cycles with structured tool schemas and clean state transitions.',
      },
      {
        title: 'Decentralized Multi-Agent Coordination',
        desc: 'Compose specialized agents that hand off tasks, verify results, and share memory cleanly.',
      },
      {
        title: 'Token-Efficient Architecture',
        desc: 'Designed from the ground up to minimize prompt overhead across multi-turn workflows.',
      },
    ],
    techStack: ['Python', 'Multi-Agent Systems', 'Tool-Use Loops', 'LLM Orchestration', 'Open Source'],
    video: '/logo_animation.mp4',
    image: '/infinexa_studio.jpg',
    logoImage: '/infinexa_studio.jpg',
    logoType: 'image',
    accent: 'from-primeBlue to-primeCyan',
    orbColor: 'from-blue-500/30 to-teal-400/30',
    link: 'https://github.com/sanketghadge/InfinexaStudio',
    external: true,
    ctaText: 'View on GitHub',
  },
  {
    id: 'yourprompty',
    title: 'YourPrompty',
    shortLabel: 'Prompt Hub',
    category: 'AI Platform',
    badge: 'Prompt Hub',
    roleLine: 'Role: Product Designer & Full-Stack Dev · Studio: INFINEXA Studio',
    headline: 'YourPrompty — AI Prompt Engineering Hub',
    shortSummary:
      'Discover, test, and optimize LLM prompts with creators in one collaborative prompt-ops workspace.',
    summary:
      'An AI prompt-sharing and engineering hub. Discover, copy, and optimize prompts directly with your favorite LLM models. Collaborate with creators and streamline prompt workflows.',
    overview:
      'Built for prompt engineers and creators who want repeatable, high-signal LLM workflows organized in one collaborative workspace.',
    highlights: [
      {
        title: 'Curated Prompt Discovery',
        desc: 'Browse battle-tested prompts categorized by engineering, writing, coding, and marketing workflows.',
      },
      {
        title: 'One-Click Optimize & Copy',
        desc: 'Iterate on variables, test outputs across models, and ship cleaner prompt templates.',
      },
    ],
    techStack: ['React', 'LLM Prompt Ops', 'Creator Workflows', 'Cloud Platform'],
    image: '/yourprompty.jpg',
    logoImage: '/yourprompty.jpg',
    logoType: 'image',
    accent: 'from-purple-500 via-pink-500 to-orange-400',
    orbColor: 'from-purple-500/30 to-orange-400/30',
    link: '#contact',
    ctaText: 'Explore Platform',
  },
  {
    id: 'meritmap',
    title: 'MeritMap',
    shortLabel: 'EdTech Predictor',
    category: 'Career & College Predictor',
    badge: 'EdTech AI',
    roleLine: 'Role: Creator & Systems Architect · Studio: INFINEXA Studio',
    headline: 'MeritMap — Career & College Cutoff Predictor',
    shortSummary:
      'AI-driven admissions and college cutoff forecasting platform built for engineering and competitive exam students.',
    summary:
      'A powerful platform designed for engineering and competitive exam students. Enter scores and preferences to forecast college cutoffs and optimal educational pathways.',
    overview:
      'Empowering students with data-driven admissions forecasting, rank analysis, and tailored college preference lists.',
    highlights: [
      {
        title: 'Score-to-Cutoff Forecasting',
        desc: 'Predict admission probabilities across branches, categories, and historical cutoff trends.',
      },
      {
        title: 'Optimal Pathway Mapping',
        desc: 'Guides engineering and competitive exam applicants toward high-fit institutions.',
      },
    ],
    techStack: ['EdTech AI', 'Predictive Analytics', 'Student Pathways', 'Web Platform'],
    image: '/meritmap.jpg',
    logoImage: '/meritmap.jpg',
    logoType: 'image',
    accent: 'from-primeBlue to-emerald-500',
    orbColor: 'from-blue-500/30 to-emerald-400/30',
    link: '#contact',
    ctaText: 'Explore Platform',
  },
];

export const AppLogoAvatar = ({ app, sizeClass = 'w-12 h-12' }) => {
  if (app.logoType === 'rememberx') {
    return <RememberXLogo className={`${sizeClass} rounded-2xl shadow-md`} />;
  }
  if (app.logoType === 'gloves') {
    return <SmartGlovesLogo className={`${sizeClass} rounded-2xl shadow-md`} />;
  }
  return (
    <img
      src={app.logoImage || app.image || '/infinexa_studio.jpg'}
      alt={`${app.title} logo`}
      className={`${sizeClass} rounded-2xl object-cover shadow-md border border-white/50 dark:border-white/15 bg-white`}
    />
  );
};
