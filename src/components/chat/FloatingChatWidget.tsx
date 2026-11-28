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

    // Call the Real AI Marketing Brain (fast, natural, conversational response)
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

  // Initial natural welcome message (Crisp like ChatGPT)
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
    }, 2000);

    return () => clearTimeout(popupTimer);
  }, []);

  // Listen for open events triggered from the "Ask anything" page section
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

  // Auto-scroll on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input on open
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
      {/* =========================================================================
          1. ELEVATED AI CHAT DRAWER (Real-AI Grade Clean UX)
          ========================================================================= */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Lead Edge AI Marketing Assistant"
          data-lenis-prevent="true"
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[620px] h-[560px] flex flex-col rounded-[26px] bg-white/98 backdrop-blur-2xl border border-[#e8e5de] shadow-[0_30px_90px_-15px_rgba(20,20,20,0.28),0_0_0_1px_rgba(0,0,0,0.06)] overflow-hidden font-sans text-[#161514] animate-in fade-in slide-in-from-bottom-4 duration-200"
          style={{ overscrollBehavior: 'contain' }}
        >
          {/* AI Header with Glowing Neural Branding */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#161514] text-white select-none shrink-0 border-b border-white/10 shadow-sm">
            <div className="flex items-center gap-3">
              {/* Premium 3D Glowing Neural Logo */}
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#262420] to-[#12110e] border border-[#FFAD49]/50 flex items-center justify-center shadow-[0_0_16px_rgba(255,173,73,0.35)] shrink-0">
                <AiNeuralLogo className="w-5 h-5" size={20} glow={true} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#161514] animate-pulse" />
              </div>

              {/* Title & Status */}
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-sans font-bold text-sm tracking-tight text-white leading-tight">
                    Lead Edge AI
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-[#FFAD49]/20 text-[#FFAD49] text-[9px] font-mono font-bold">
                    PRO
                  </span>
                </div>
                <span className="text-[11px] text-white/60 font-medium tracking-wide flex items-center gap-1.5 leading-none mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Online · Instant Answers
                </span>
              </div>
            </div>

            {/* Actions: Reset & Close */}
            <div className="flex items-center gap-1 text-white/70">
              <button
                onClick={handleResetChat}
                title="Reset conversation"
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                aria-label="Reset chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close chat"
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close chat window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div
            data-lenis-prevent="true"
            className="chat-scroll-area flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs sm:text-[13px] leading-relaxed bg-[#fbf9f6]"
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
                  className={`max-w-[92%] rounded-2xl px-4 py-3 shadow-sm transition-all ${
                    msg.sender === 'user'
                      ? 'bg-[#161514] text-white font-medium rounded-br-xs'
                      : 'bg-white text-[#161514] border border-[#e8e5dc] rounded-tl-xs shadow-xs'
                  }`}
                >
                  {/* Clean Body Text without loud banners */}
                  <p className="whitespace-pre-line leading-relaxed text-[#2c2b28]">
                    {msg.text}
                  </p>

                  {/* Clean Markdown Bullet Points */}
                  {msg.bullets && msg.bullets.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5 text-[#3d3a35]">
                      {msg.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFAD49] mt-1.5 shrink-0" />
                          <span
                            dangerouslySetInnerHTML={{
                              __html: b.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                            }}
                          />
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Action CTA Buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-[#f0ece2]">
                      {msg.actions.map((act) => (
                        <Link
                          key={act.label}
                          href={act.href}
                          onClick={() => setIsOpen(false)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-xs transition-all ${
                            act.isPrimary
                              ? 'bg-[#FFAD49] hover:bg-[#ffbe6a] text-[#000000]'
                              : 'bg-[#161514] hover:bg-[#2b2a27] text-white'
                          }`}
                        >
                          <span>{act.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Follow-up question suggestion chips */}
                {msg.followUps && msg.followUps.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[92%]">
                    {msg.followUps.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => processQuery(q)}
                        className="px-2.5 py-1 rounded-full bg-white hover:bg-[#fff7ed] border border-[#e8e4db] hover:border-[#FFAD49] text-[#5c5750] hover:text-[#161514] text-[11px] font-medium transition-all text-left shadow-2xs cursor-pointer"
                      >
                        {q} ↗
                      </button>
                    ))}
                  </div>
                )}

                {/* Timestamp */}
                <span className="text-[10px] text-[#a8a29a] mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 bg-white border border-[#e8e5dc] rounded-2xl px-3.5 py-2 w-fit shadow-xs">
                <AiNeuralLogo className="w-3.5 h-3.5 animate-spin" size={14} glow={false} />
                <span className="text-xs text-[#78716c] font-medium">Thinking...</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFAD49] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFAD49] animate-bounce [animation-delay:0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFAD49] animate-bounce [animation-delay:0.3s]" />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Prompt Input */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-[#f0eee9] flex items-center gap-2 shrink-0 select-none"
          >
            <div className="flex-1 bg-[#f7f5f0] border border-[#e5e1d8] focus-within:border-[#FFAD49] focus-within:ring-2 focus-within:ring-[#FFAD49]/20 rounded-full px-4 py-2 flex items-center gap-2 shadow-xs transition-all">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask anything (e.g. 'how does pricing work?')..."
                className="w-full bg-transparent text-xs sm:text-[13px] text-[#161514] placeholder-[#8c887f] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={!inputValue.trim()}
              title="Send message"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#FFAD49] disabled:opacity-35 disabled:hover:bg-[#FFAD49] hover:bg-[#ffbe6a] text-[#000000] font-bold flex items-center justify-center transition-all hover:scale-105 active:scale-95 shrink-0 shadow-xs cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* =========================================================================
          2. FLOATING "ASK ANYTHING" SPEECH POPOVER (When Closed)
          ========================================================================= */}
      {!isOpen && showPopup && !popupDismissed && (
        <div
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-300 select-none"
        >
          <div className="relative flex items-center gap-3 bg-[#161514] text-white border border-[#FFAD49]/50 px-4 py-2.5 rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.35)] hover:border-[#FFAD49] transition-all group">
            {/* Custom Glowing Neural Core Mini Icon */}
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#2a2927] to-[#161514] border border-[#FFAD49]/60 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(255,173,73,0.3)]">
              <AiNeuralLogo className="w-4 h-4" size={18} glow={false} />
            </div>

            {/* Popover Copy */}
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-white group-hover:text-[#FFAD49] transition-colors flex items-center gap-1 leading-none">
                Ask our AI anything
                <Sparkles className="w-3 h-3 text-[#FFAD49]" />
              </span>
              <span className="text-[10px] text-white/70 leading-none mt-1">
                Trained on 500+ Marketing Frameworks
              </span>
            </div>

            {/* Dismiss X */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPopupDismissed(true);
              }}
              title="Dismiss"
              className="ml-1 text-white/40 hover:text-white transition-colors"
              aria-label="Dismiss tip"
            >
              <X className="w-3 h-3" />
            </button>

            {/* Triangular Notch */}
            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#161514] border-r border-b border-[#FFAD49]/50 rotate-45" />
          </div>
        </div>
      )}

      {/* =========================================================================
          3. FLOATING CORNER "AI" TOGGLE BUTTON (Custom AI Neural Logo & Badge)
          ========================================================================= */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close AI chat' : 'Open AI chat assistant'}
        className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-[0_12px_36px_rgba(0,0,0,0.32)] transition-all duration-300 group cursor-pointer ${
          isOpen
            ? 'bg-[#161514] text-white border border-[#FFAD49]/50 rotate-90 scale-95'
            : 'bg-[#161514] hover:bg-[#23211e] text-white border border-[#FFAD49]/60 hover:border-[#FFAD49] hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(255,173,73,0.3)]'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#FFAD49] transition-transform duration-200" />
        ) : (
          <div className="relative flex items-center justify-center">
            {/* Custom 3D Glowing Neural AI Logo */}
            <AiNeuralLogo className="w-7 h-7 sm:w-8 sm:h-8" size={30} glow={true} />

            {/* Subtle Friendly Corner "Hi" Tag */}
            <span className="absolute -top-3.5 -right-3.5 px-1.5 py-0.5 rounded-full bg-[#FFAD49] text-[#161514] text-[9px] font-mono font-extrabold shadow-sm border border-[#161514] pointer-events-none tracking-tight">
              AI · Hi
            </span>
          </div>
        )}
      </button>
    </>
  );
}
