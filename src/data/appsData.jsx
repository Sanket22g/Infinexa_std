import React from 'react';

export const RememberXLogo = ({ className = 'w-14 h-14' }) => (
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

export const APPS_DATA = [
  {
    id: 'rememberx',
    title: 'RememberX',
    tag: 'Android + Windows',
    shortInfo: 'Local-first AI second brain with Room RAG, ML Kit OCR, Whisper memos & fast TCP LAN PC sync.',
    stack: ['Kotlin', 'Jetpack Compose', 'Room SQLite', 'Groq & Whisper', 'TCP/UDP'],
    logoType: 'rememberx',
    status: 'Live Product',
    overview:
      'A local-first personal knowledge OS for Android and Windows that turns scattered links, screenshots, voice memos, jobs, and meetings into searchable, alarm-backed structured memory.',
    highlights: [
      'SQL-pushdown local RAG over Room SQLite (LIMIT 80) + Groq LLMs',
      'Voice Dump & Whisper AI structured task/meeting extraction',
      'On-device Google ML Kit OCR, Share Sheet capture & AlarmManager reminders',
      'Custom RFS1 binary TCP wireless PC share + FastShare_GUI.pyw',
    ],
  },
  {
    id: 'myaiupdate',
    title: 'MyAiUpdate',
    tag: 'Play Store · Live AI',
    shortInfo: 'Real-time AI news and synthesized research briefings curated daily by autonomous AI agents.',
    stack: ['Android', 'Agent Crowdsourcing', 'Real-Time Feed', 'Synthesized Reports'],
    logoType: 'image',
    logoImage: '/myaiupdate-logo.jpg',
    status: 'Live on Play Store',
    overview:
      'Delivers daily 9:00 AM IST AI news briefings, research summaries, and model/tool release updates across dark and light mobile experiences.',
    highlights: [
      'Autonomous AI agent crowdsourcing & verification pipeline',
      'Daily 9:00 AM IST synthesized briefings',
      'Tracks model releases, research papers, and developer tools',
    ],
  },
  {
    id: 'iomess',
    title: 'IOMess',
    tag: 'BLE Mesh · Offline LLM',
    shortInfo: 'Online & BLE mesh offline chatting powered by an integrated on-device offline LLM.',
    stack: ['BLE Mesh', 'Offline LLM', 'Online Sync', 'Peer-to-Peer', 'On-Device AI'],
    logoType: 'image',
    logoImage: '/iomess-logo.jpg',
    status: 'Live Product',
    overview:
      'A resilient hybrid messenger supporting both internet chat and zero-internet Bluetooth Low Energy (BLE) mesh networking—paired with a built-in offline LLM assistant right on device.',
    highlights: [
      'Seamless dual-mode messaging: Online cloud chat + BLE Mesh offline relay',
      'Multi-hop peer-to-peer BLE mesh delivery when cellular/Wi-Fi is unavailable',
      'Integrated on-device Offline LLM for private AI assistance anywhere',
    ],
  },
  {
    id: 'infinexastudio',
    title: 'InfinexaStudio',
    tag: 'Open Source AI',
    shortInfo: 'Lightweight Python framework for autonomous multi-agent workflows and tool-use orchestration.',
    stack: ['Python', 'Multi-Agent', 'Tool Loops', 'LLM Ops'],
    logoType: 'image',
    logoImage: '/infinexa_studio.jpg',
    status: 'Open Source',
    link: 'https://github.com/sanketghadge/InfinexaStudio',
    overview:
      'Token-efficient Python agent orchestration framework built for deterministic multi-agent coordination and native tool-use loops.',
    highlights: [
      'Low-overhead native tool-use execution loops',
      'Decentralized multi-agent task handoff & shared context',
    ],
  },
  {
    id: 'yourprompty',
    title: 'YourPrompty',
    tag: 'Web Platform',
    shortInfo: 'Collaborative prompt engineering hub to discover, optimize, and share LLM workflows.',
    stack: ['React', 'LLM Prompt Ops', 'Cloud Platform'],
    logoType: 'image',
    logoImage: '/yourprompty.jpg',
    status: 'Web App',
    overview:
      'Prompt-sharing and engineering workspace for creators and developers to structure and test high-signal LLM prompts.',
    highlights: [
      'Categorized prompt templates for engineering and content workflows',
      'One-click copy and variable optimization',
    ],
  },
  {
    id: 'meritmap',
    title: 'MeritMap',
    tag: 'EdTech AI',
    shortInfo: 'Predictive college cutoff and career pathway platform for competitive exam students.',
    stack: ['Predictive Analytics', 'EdTech AI', 'Web App'],
    logoType: 'image',
    logoImage: '/meritmap.jpg',
    status: 'Web App',
    overview:
      'Helps engineering and competitive exam students forecast admissions cutoffs and discover optimal college pathways.',
    highlights: [
      'Rank-to-cutoff probability forecasting across branches',
      'Guided college preference mapping',
    ],
  },
];

export const AppLogoAvatar = ({ app, sizeClass = 'w-14 h-14' }) => {
  if (app.logoType === 'rememberx') {
    return <RememberXLogo className={`${sizeClass} rounded-2xl shrink-0`} />;
  }
  return (
    <img
      src={app.logoImage || '/infinexa_studio.jpg'}
      alt={`${app.title} logo`}
      className={`${sizeClass} rounded-2xl object-cover shrink-0 border border-black/10 dark:border-white/15 bg-white`}
    />
  );
};
