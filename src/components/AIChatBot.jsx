import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoSend,
  IoTrashOutline,
  IoCopyOutline,
  IoCheckmark,
  IoSparkles,
  IoChevronDown,
} from 'react-icons/io5';
import { GROQ_CONFIG } from '../config/groq';

const renderInline = (text) => {
  if (!text) return text;
  const codeParts = text.split(/(`[^`]+`)/g);
  return codeParts.map((part, pIdx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={pIdx}
          className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-white/10 font-mono text-[11px] text-studioViolet dark:text-primeCyan border border-slate-300/60 dark:border-white/10 mx-0.5"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
    return boldParts.map((bPart, bIdx) => {
      if (bPart.startsWith('**') && bPart.endsWith('**') && bPart.length > 4) {
        return (
          <strong key={`${pIdx}-${bIdx}`} className="font-bold text-[#1c1938] dark:text-white">
            {bPart.slice(2, -2)}
          </strong>
        );
      }
      const italicParts = bPart.split(/(\*[^*]+\*)/g);
      return italicParts.map((iPart, iIdx) => {
        if (iPart.startsWith('*') && iPart.endsWith('*') && iPart.length > 2) {
          return (
            <em key={`${pIdx}-${bIdx}-${iIdx}`} className="italic">
              {iPart.slice(1, -1)}
            </em>
          );
        }
        return iPart;
      });
    });
  });
};

const renderFormattedContent = (content) => {
  if (!content) return null;
  const lines = content.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={lineIdx} className="h-1.5" />;
        if (trimmed.startsWith('### ')) {
          return (
            <h5 key={lineIdx} className="font-bold text-sm text-[#1c1938] dark:text-white mt-2 mb-1">
              {renderInline(trimmed.replace(/^###\s+/, ''))}
            </h5>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h4 key={lineIdx} className="font-bold text-base text-studioViolet dark:text-primeCyan mt-2 mb-1">
              {renderInline(trimmed.replace(/^##\s+/, ''))}
            </h4>
          );
        }
        if (trimmed.startsWith('# ')) {
          return (
            <h3 key={lineIdx} className="font-extrabold text-base text-[#1c1938] dark:text-white mt-2.5 mb-1">
              {renderInline(trimmed.replace(/^#\s+/, ''))}
            </h3>
          );
        }
        if (/^[-*]\s+/.test(trimmed)) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 ml-1 text-xs sm:text-sm">
              <span className="text-studioViolet dark:text-primeCyan text-base leading-none mt-0.5">•</span>
              <span className="flex-1">{renderInline(trimmed.replace(/^[-*]\s+/, ''))}</span>
            </div>
          );
        }
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
        if (numMatch) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 ml-1 text-xs sm:text-sm">
              <span className="font-mono font-semibold text-studioViolet dark:text-primeCyan text-xs mt-0.5">
                {numMatch[1]}.
              </span>
              <span className="flex-1">{renderInline(numMatch[2])}</span>
            </div>
          );
        }
        return (
          <p key={lineIdx} className="text-xs sm:text-sm">
            {renderInline(trimmed)}
          </p>
        );
      })}
    </div>
  );
};

const AIChatBot = ({ openSignal = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mousePos, setMousePos] = useState({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
  });
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (openSignal > 0) {
      setIsOpen(true);
    }
  }, [openSignal]);

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hello! I am the **Infinexa AI Assistant**. Ask me anything about **RememberX**, **MyAiUpdate**, **SignVoice AI Smart Gloves**, **InfinexaStudio**, **YourPrompty**, or **MeritMap**!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const quickPrompts = [
    'Tell me about RememberX',
    'How do the Smart AI Gloves work?',
    'What is MyAiUpdate?',
    'Explain InfinexaStudio framework',
  ];

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const eyeX = (mousePos.x / (typeof window !== 'undefined' ? window.innerWidth : 1000)) * 14 - 7;
  const eyeY = (mousePos.y / (typeof window !== 'undefined' ? window.innerHeight : 800)) * 14 - 7;

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (textToSend) => {
    const text = textToSend || inputMessage.trim();
    if (!text || loading) return;

    const userMsg = {
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setLoading(true);

    try {
      const apiMessages = [
        { role: 'system', content: GROQ_CONFIG.systemPrompt },
        ...newMessages.map((m) => ({ role: m.role, content: m.content })),
      ];

      const response = await fetch(GROQ_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${GROQ_CONFIG.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: GROQ_CONFIG.model,
          messages: apiMessages,
          temperature: 0.7,
          max_tokens: 1024,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to reach Infinexa AI server.');
      }

      const data = await response.json();
      const botReply =
        data.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: botReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      console.error('AI Assistant error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            '⚠️ **Connection Error**: Unable to complete your request right now. Please check your network and try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.nativeEvent?.isComposing) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const copyToClipboard = (content, index) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Chat cleared! How can I assist you with Infinexa Studio today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="w-[92vw] sm:w-[410px] h-[540px] max-h-[78vh] glass-shell rounded-3xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white/60 dark:bg-white/5 border-b border-white/60 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#1c1938] to-studioViolet flex items-center justify-center text-white shadow-md">
                  <IoSparkles className="text-lg" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#1c1938] dark:text-white">
                    Infinexa AI Assistant
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-studioViolet dark:text-primeCyan">
                    <span>⚡ Infinexa Core</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-600 dark:text-slate-300">Online</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <button
                  type="button"
                  onClick={clearChat}
                  aria-label="Clear conversation"
                  className="p-1.5 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                >
                  <IoTrashOutline className="text-base" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize assistant"
                  className="p-1.5 hover:text-[#1c1938] dark:hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <IoChevronDown className="text-lg" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm relative group ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#1c1938] to-studioViolet text-white rounded-br-none'
                        : 'glass-card text-[#1c1938] dark:text-slate-100 rounded-bl-none'
                    }`}
                  >
                    <div className="leading-relaxed">{renderFormattedContent(msg.content)}</div>
                    {msg.role === 'assistant' && (
                      <button
                        type="button"
                        onClick={() => copyToClipboard(msg.content, i)}
                        aria-label="Copy assistant response"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-white/90 dark:bg-darkBg/70 rounded text-slate-700 dark:text-slate-200 shadow-sm cursor-pointer"
                      >
                        {copiedIndex === i ? (
                          <IoCheckmark className="text-emerald-500 text-xs" />
                        ) : (
                          <IoCopyOutline className="text-xs" />
                        )}
                      </button>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-studioViolet dark:text-primeCyan text-xs font-mono p-2 glass-card rounded-xl w-fit">
                  <span className="w-2 h-2 rounded-full bg-primeCyan animate-ping" />
                  <span>Infinexa AI is thinking...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 bg-white/40 dark:bg-white/5 border-t border-white/50 dark:border-white/10 flex gap-1.5 overflow-x-auto no-scrollbar">
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => sendMessage(p)}
                  disabled={loading}
                  className="whitespace-nowrap text-[11px] px-3 py-1 rounded-full glass-card hover:bg-white/90 dark:hover:bg-white/15 transition-colors text-[#1c1938] dark:text-slate-200 cursor-pointer disabled:opacity-50 shrink-0"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-white/55 dark:bg-white/5 border-t border-white/60 dark:border-white/10 flex items-center gap-2">
              <label htmlFor="ai-chat-input" className="visually-hidden">
                Message Infinexa AI Assistant
              </label>
              <input
                id="ai-chat-input"
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about RememberX, Gloves, AI..."
                disabled={loading}
                className="flex-1 bg-white/80 dark:bg-white/10 border border-white/80 dark:border-white/15 focus:border-studioViolet dark:focus:border-primeCyan rounded-full px-4 py-2 text-sm text-[#1c1938] dark:text-white placeholder-slate-500 dark:placeholder-slate-400 outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => sendMessage()}
                disabled={loading || !inputMessage.trim()}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-[#1c1938] dark:bg-primeCyan hover:opacity-90 disabled:opacity-40 text-white dark:text-[#1c1938] flex items-center justify-center transition-all cursor-pointer shadow-md"
              >
                <IoSend className="text-sm" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Clay Robot Head Trigger */}
      <div className="relative flex flex-col items-end">
        {!isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-1.5 absolute bottom-[84px] right-1 glass-card text-[#1c1938] dark:text-white text-xs font-bold px-3.5 py-2 rounded-2xl rounded-br-none shadow-lg whitespace-nowrap cursor-pointer"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <span className="font-mono text-emerald-500 animate-pulse">●</span>
            <span>Chat with Infinexa AI</span>
          </motion.button>
        )}

        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close Infinexa AI Assistant' : 'Open Infinexa AI Assistant'}
          className="w-16 h-16 md:w-[72px] md:h-[72px] glass-card border-2 border-white dark:border-primeCyan/70 rounded-bl-[42%] rounded-br-[42%] rounded-tl-3xl rounded-tr-3xl shadow-[0_14px_35px_rgba(28,25,56,0.28)] flex items-center justify-center cursor-pointer relative overflow-hidden group"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="flex gap-2.5 relative z-10 w-full justify-center -mt-1.5">
            <div className="w-4 h-6 md:w-4.5 md:h-7 bg-[#1c1938] dark:bg-white rounded-[40%] overflow-hidden flex items-center justify-center">
              <motion.div
                className="w-2.5 h-2.5 bg-primeCyan rounded-full"
                animate={{ x: eyeX, y: eyeY }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            </div>
            <div className="w-4 h-6 md:w-4.5 md:h-7 bg-[#1c1938] dark:bg-white rounded-[40%] overflow-hidden flex items-center justify-center">
              <motion.div
                className="w-2.5 h-2.5 bg-primeCyan rounded-full"
                animate={{ x: eyeX, y: eyeY }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            </div>
          </div>
          <div className="absolute top-[36px] md:top-[42px] left-2.5 w-3 h-1.5 bg-pink-500/60 blur-[2px] rounded-full" />
          <div className="absolute top-[36px] md:top-[42px] right-2.5 w-3 h-1.5 bg-pink-500/60 blur-[2px] rounded-full" />
          <div className="absolute top-[44px] md:top-[49px] left-1/2 -translate-x-1/2 w-3.5 h-1.5 border-b-2 border-[#1c1938]/75 dark:border-white/75 rounded-full" />
        </motion.button>
      </div>
    </div>
  );
};

export default AIChatBot;
