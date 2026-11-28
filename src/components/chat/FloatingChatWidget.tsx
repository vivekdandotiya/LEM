'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  X,
  Send,
  ArrowUpRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { generateAiMarketingResponse, AiAction } from '@/lib/ai-marketing-brain';
import { AiNeuralLogo } from '@/components/ui/AiNeuralLogo';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  bullets?: string[];
  actions?: AiAction[];
  followUps?: string[];
  timestamp: string;
}

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processQuery = useCallback((queryText: string) => {
    const clean = queryText.trim();
    if (!clean) return;

    const time = getCurrentTime();
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: clean,
      timestamp: time,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAiMarketingResponse(clean);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.text,
        bullets: response.bullets,
        actions: response.actions,
        followUps: response.followUps,
        timestamp: getCurrentTime(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 350);
  }, []);

  useEffect(() => {
    setMessages([
      {
        id: 'welcome-1',
        sender: 'bot',
        text: "Hi! How can I help you with your marketing today? Feel free to ask about our pricing, SEO, ad campaigns, or request a free growth blueprint.",
        followUps: [
          'How does pricing work?',
          'Which services do you offer?',
          'What is the Free Blueprint?'
        ],
        timestamp: getCurrentTime(),
      },
    ]);

    const popupTimer = setTimeout(() => {
      setShowPopup(true);
    }, 2500);

    return () => clearTimeout(popupTimer);
  }, []);

  useEffect(() => {
    const handleOpenAi = (e: Event) => {
      const customEvent = e as CustomEvent<{ query?: string }>;
      setIsOpen(true);
      setShowPopup(false);
      if (customEvent.detail?.query) {
        processQuery(customEvent.detail.query);
      }
    };

    window.addEventListener('open-lead-edge-ai', handleOpenAi);
    return () => window.removeEventListener('open-lead-edge-ai', handleOpenAi);
  }, [processQuery]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setShowPopup(false);
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const text = inputValue;
    setInputValue('');
    processQuery(text);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'bot',
        text: "Chat cleared. How can I help you today?",
        followUps: [
          'How does pricing work?',
          'Which services do you offer?',
          'What is the Free Blueprint?'
        ],
        timestamp: getCurrentTime(),
      },
    ]);
  };

  return (
    <>
      {/* 1. OBSIDIAN AI CHAT DRAWER */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="LeadEdge AI Marketing Assistant"
          data-lenis-prevent="true"
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[620px] h-[560px] flex flex-col rounded-[22px] bg-[#0B0B0B] border border-white/[0.12] shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden font-sans text-white animate-in fade-in slide-in-from-bottom-4 duration-200"
          style={{ overscrollBehavior: 'contain' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#171717] text-white select-none shrink-0 border-b border-white/[0.09]">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl bg-[#0B0B0B] border border-[#C8FF32]/40 flex items-center justify-center shrink-0">
                <AiNeuralLogo className="w-5 h-5" size={20} glow={false} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#C8FF32] rounded-full border-2 border-[#171717]" />
              </div>

              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-sm tracking-tight text-white leading-tight">
                    Lead<span className="text-[#C8FF32]">Edge</span> AI
                  </span>
                </div>
                <span className="text-[11px] text-[#A1A1A1] font-medium flex items-center gap-1.5 leading-none mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
                  Online · Instant Answers
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[#A1A1A1]">
              <button
                onClick={handleResetChat}
                title="Reset conversation"
                className="p-1.5 hover:text-white hover:bg-white/[0.06] rounded-full transition-colors"
                aria-label="Reset chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close chat"
                className="p-1.5 hover:text-white hover:bg-white/[0.06] rounded-full transition-colors"
                aria-label="Close chat window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div
            data-lenis-prevent="true"
            className="chat-scroll-area flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs sm:text-[13px] leading-relaxed bg-[#0B0B0B]"
            style={{ overscrollBehavior: 'contain' }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-4 py-3 transition-all ${
                    msg.sender === 'user'
                      ? 'bg-[#C8FF32] text-[#050505] font-medium rounded-br-xs'
                      : 'bg-[#171717] text-white border border-white/[0.09] rounded-tl-xs shadow-[0_8px_24px_rgba(0,0,0,0.25)]'
                  }`}
                >
                  <p className={`whitespace-pre-line leading-relaxed ${msg.sender === 'user' ? 'text-[#050505]' : 'text-[#E5E5E5]'}`}>
                    {msg.text}
                  </p>

                  {msg.bullets && msg.bullets.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5 text-[#A1A1A1]">
                      {msg.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32] mt-1.5 shrink-0" />
                          <span
                            dangerouslySetInnerHTML={{
                              __html: b.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>'),
                            }}
                          />
                        </li>
                      ))}
                    </ul>
                  )}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-white/[0.08]">
                      {msg.actions.map((act) => (
                        <Link
                          key={act.label}
                          href={act.href}
                          onClick={() => setIsOpen(false)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold text-xs transition-all ${
                            act.isPrimary
                              ? 'bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505]'
                              : 'bg-[#242424] hover:bg-[#383838] text-white border border-white/[0.09]'
                          }`}
                        >
                          <span>{act.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {msg.followUps && msg.followUps.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[92%]">
                    {msg.followUps.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => processQuery(q)}
                        className="px-2.5 py-1 rounded-full bg-[#171717] hover:bg-[#242424] border border-white/[0.09] hover:border-[#C8FF32]/50 text-[#A1A1A1] hover:text-white text-[11px] font-medium transition-all text-left cursor-pointer"
                      >
                        {q} ↗
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[10px] text-[#777777] mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 bg-[#171717] border border-white/[0.09] rounded-2xl px-3.5 py-2 w-fit">
                <AiNeuralLogo className="w-3.5 h-3.5 animate-spin" size={14} glow={false} />
                <span className="text-xs text-[#A1A1A1] font-medium">Thinking...</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32] animate-bounce [animation-delay:0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32] animate-bounce [animation-delay:0.3s]" />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Input */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-[#171717] border-t border-white/[0.09] flex items-center gap-2 shrink-0 select-none"
          >
            <div className="flex-1 bg-[#0B0B0B] border border-white/[0.09] focus-within:border-[#C8FF32]/60 rounded-full px-4 py-2 flex items-center gap-2 transition-all">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask anything (e.g. 'how does pricing work?')..."
                className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-[#777777] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={!inputValue.trim()}
              title="Send message"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#C8FF32] disabled:opacity-35 disabled:hover:bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-bold flex items-center justify-center transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* 2. FLOATING POPOVER */}
      {!isOpen && showPopup && !popupDismissed && (
        <div
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-300 select-none"
        >
          <div className="relative flex items-center gap-3 bg-[#171717] text-white border border-white/[0.12] px-4 py-2.5 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] hover:border-[#C8FF32]/50 transition-all group">
            <div className="w-7 h-7 rounded-xl bg-[#0B0B0B] border border-[#C8FF32]/40 flex items-center justify-center shrink-0">
              <AiNeuralLogo className="w-4 h-4" size={18} glow={false} />
            </div>

            <div className="flex flex-col text-left">
              <span className="text-xs font-semibold text-white group-hover:text-[#C8FF32] transition-colors flex items-center gap-1 leading-none">
                Ask LeadEdge AI
                <Sparkles className="w-3 h-3 text-[#C8FF32]" />
              </span>
              <span className="text-[10px] text-[#A1A1A1] leading-none mt-1">
                SEO, Ads &amp; Strategy Answers
              </span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setPopupDismissed(true);
              }}
              title="Dismiss"
              className="ml-1 text-[#777777] hover:text-white transition-colors"
              aria-label="Dismiss tip"
            >
              <X className="w-3 h-3" />
            </button>

            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#171717] border-r border-b border-white/[0.12] rotate-45" />
          </div>
        </div>
      )}

      {/* 3. FLOATING CORNER TOGGLE BUTTON */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close AI chat' : 'Open AI chat assistant'}
        className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-[0_12px_36px_rgba(0,0,0,0.5)] transition-all duration-300 group cursor-pointer ${
          isOpen
            ? 'bg-[#171717] text-white border border-[#C8FF32]/50 rotate-90 scale-95'
            : 'bg-[#171717] hover:bg-[#242424] text-white border border-white/[0.15] hover:border-[#C8FF32] hover:scale-105 active:scale-95'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#C8FF32] transition-transform duration-200" />
        ) : (
          <div className="relative flex items-center justify-center">
            <AiNeuralLogo className="w-7 h-7 sm:w-8 sm:h-8" size={30} glow={false} />
            <span className="absolute -top-3.5 -right-3.5 px-1.5 py-0.5 rounded-full bg-[#C8FF32] text-[#050505] text-[9px] font-mono font-bold border border-[#050505] pointer-events-none tracking-tight">
              AI
            </span>
          </div>
        )}
      </button>
    </>
  );
}
