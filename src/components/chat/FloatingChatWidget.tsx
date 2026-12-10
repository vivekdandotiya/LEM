'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  Check,
  Copy,
  Minus,
  RefreshCw,
  RotateCcw,
  Send,
  Square,
  ThumbsDown,
  ThumbsUp,
  UserPlus,
  WifiOff,
  X,
} from 'lucide-react';
import { EdgeAiLogo } from './EdgeAiLogo';
import { SafeMarkdown } from './SafeMarkdown';
import { LeadCaptureCard } from './LeadCaptureCard';

interface ClientMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  feedback?: 'up' | 'down';
  error?: boolean;
}

const SESSION_STORAGE_KEY = 'edge_ai_session_id';
const TOOLTIP_STORAGE_KEY = 'edge_ai_tooltip_dismissed';

const DEFAULT_SUGGESTIONS = [
  'How can LeadEdge help grow my business?',
  'What SEO and Google Maps services do you offer?',
  'How do Google & Meta Ads retainers work?',
  'Can I book a free 15-minute strategy review?',
];

export function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [welcomeMessage, setWelcomeMessage] = useState(
    "Hi! I'm EDGE AI, the LeadEdge Marketing Agency assistant. How can I help you today?"
  );
  const [suggestions, setSuggestions] = useState<string[]>(DEFAULT_SUGGESTIONS);
  const [messages, setMessages] = useState<ClientMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [streamError, setStreamError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [isNearBottom, setIsNearBottom] = useState(true);
  const [showLeadCard, setShowLeadCard] = useState<{ service?: string; requirements?: string } | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const pendingExternalQueryRef = useRef<string | null>(null);

  // Track connectivity
  useEffect(() => {
    setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Show introductory tooltip at most once per browser session without interrupting browsing
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem(TOOLTIP_STORAGE_KEY)) return;
    const showTimer = setTimeout(() => {
      setShowTooltip((prev) => (isOpen ? prev : true));
    }, 2800);
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
      sessionStorage.setItem(TOOLTIP_STORAGE_KEY, '1');
    }, 11500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [isOpen]);

  const scrollToBottom = useCallback((smooth = true) => {
    const el = messagesContainerRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: smooth ? 'smooth' : 'auto',
    });
  }, []);

  // Only auto-scroll when user hasn't intentionally scrolled up to read earlier messages
  useEffect(() => {
    if (isNearBottom) {
      scrollToBottom(false);
    }
  }, [messages, streamingText, isNearBottom, scrollToBottom]);

  const initSession = useCallback(async (forceReset = false): Promise<string | null> => {
    try {
      const savedId = !forceReset ? window.localStorage.getItem(SESSION_STORAGE_KEY) || undefined : undefined;
      const res = await fetch('/api/chat/session', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: savedId, reset: forceReset }),
      });
      if (!res.ok) {
        if (savedId && !forceReset) {
          window.localStorage.removeItem(SESSION_STORAGE_KEY);
          return initSession(true);
        }
        return null;
      }
      const data = await res.json();
      if (!data.ok) return null;

      window.localStorage.setItem(SESSION_STORAGE_KEY, data.sessionId);
      setSessionId(data.sessionId);
      if (data.welcomeMessage) setWelcomeMessage(data.welcomeMessage);
      if (Array.isArray(data.starterSuggestions)) setSuggestions(data.starterSuggestions);
      if (Array.isArray(data.messages)) setMessages(data.messages);
      setStreamError(null);
      setLastFailedPrompt(null);
      return data.sessionId;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    if (isOpen && !sessionId) {
      void initSession(false);
    }
  }, [isOpen, sessionId, initSession]);

  const sendMessage = useCallback(
    async (textToSend: string, regenerate = false) => {
      const trimmed = textToSend.trim();
      if (!trimmed || isStreaming) return;
      if (!isOnline) {
        setStreamError('You appear to be offline. Reconnect to send a message.');
        return;
      }

      let activeSessionId = sessionId;
      if (!activeSessionId) {
        activeSessionId = await initSession(false);
      }
      if (!activeSessionId) {
        setStreamError('Unable to initialize chat session. Please refresh or use /contact.');
        return;
      }

      setStreamError(null);
      setLastFailedPrompt(null);

      if (!regenerate) {
        const optimisticUser: ClientMessage = {
          id: `temp-${Date.now()}`,
          role: 'user',
          content: trimmed,
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, optimisticUser]);
        setInput('');
        if (textareaRef.current) {
          textareaRef.current.style.height = 'auto';
        }
      } else {
        setMessages((prev) => {
          const copy = [...prev];
          if (copy.length > 0 && copy[copy.length - 1].role === 'assistant') {
            copy.pop();
          }
          return copy;
        });
      }

      setIsNearBottom(true);
      setIsStreaming(true);
      setStreamingText('');

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        let res = await fetch('/api/chat/message', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: activeSessionId,
            message: trimmed,
            regenerate,
          }),
          signal: controller.signal,
        });

        // Auto-recover if session cookie expired or reset across server restarts
        if (res.status === 403) {
          const freshId = await initSession(true);
          if (freshId) {
            activeSessionId = freshId;
            res = await fetch('/api/chat/message', {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                sessionId: activeSessionId,
                message: trimmed,
                regenerate,
              }),
              signal: controller.signal,
            });
          }
        }

        const contentType = res.headers.get('content-type') || '';

        if (!res.ok || !contentType.includes('text/event-stream')) {
          const errJson = await res.json().catch(() => ({}));
          setStreamError(
            errJson.error ||
              'EDGE AI is temporarily unavailable. Please reach our team at /contact or hello@leadedge.agency.'
          );
          setLastFailedPrompt(trimmed);
          setIsStreaming(false);
          return;
        }

        if (!res.body) {
          setStreamError('Empty stream received from server.');
          setLastFailedPrompt(trimmed);
          setIsStreaming(false);
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let fullReply = '';
        let currentEvent = 'message';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const rawLine of lines) {
            const line = rawLine.trimEnd();
            if (!line) {
              currentEvent = 'message';
              continue;
            }
            if (line.startsWith('event:')) {
              currentEvent = line.slice(6).trim();
              continue;
            }
            if (line.startsWith('data:')) {
              const payload = line.slice(5).trim();
              try {
                const parsed = JSON.parse(payload);
                if (currentEvent === 'chunk' && typeof parsed.text === 'string') {
                  fullReply += parsed.text;
                  setStreamingText(fullReply);
                } else if (currentEvent === 'done' && parsed.message) {
                  const doneMsg: ClientMessage = parsed.message;
                  setMessages((prev) => [...prev, doneMsg]);
                  setStreamingText('');

                  // Check if assistant suggested lead confirmation marker
                  const markerMatch = doneMsg.content.match(/\[\[LEAD_CAPTURE_PROMPT:(\{[\s\S]*?\})\]\]/);
                  if (markerMatch) {
                    try {
                      const leadDefaults = JSON.parse(markerMatch[1]);
                      setShowLeadCard({
                        service: leadDefaults.service || '',
                        requirements: leadDefaults.requirements || '',
                      });
                    } catch {
                      setShowLeadCard({});
                    }
                  }
                } else if (currentEvent === 'error') {
                  setStreamError(parsed.message || 'EDGE AI encountered an error generating this response.');
                  setLastFailedPrompt(trimmed);
                }
              } catch {
                // Ignore incomplete frame
              }
            }
          }
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setStreamError('Connection interrupted while receiving response. Please retry.');
          setLastFailedPrompt(trimmed);
        }
      } finally {
        setIsStreaming(false);
        setStreamingText('');
        abortRef.current = null;
      }
    },
    [isStreaming, isOnline, sessionId, initSession]
  );

  // Listen to homepage CTA / AiQuerySection events (`open-lead-edge-ai`)
  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ query?: string }>;
      setIsOpen(true);
      setShowTooltip(false);
      sessionStorage.setItem(TOOLTIP_STORAGE_KEY, '1');
      if (custom.detail?.query?.trim()) {
        pendingExternalQueryRef.current = custom.detail.query.trim();
      }
    };
    window.addEventListener('open-lead-edge-ai', handler as EventListener);
    return () => window.removeEventListener('open-lead-edge-ai', handler as EventListener);
  }, []);

  // Dispatch queued query from external section once session is ready
  useEffect(() => {
    if (isOpen && sessionId && pendingExternalQueryRef.current && !isStreaming) {
      const q = pendingExternalQueryRef.current;
      pendingExternalQueryRef.current = null;
      void sendMessage(q);
    }
  }, [isOpen, sessionId, isStreaming, sendMessage]);

  // Escape key to close chat window cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  function stopGeneration() {
    abortRef.current?.abort();
    setIsStreaming(false);
  }

  async function handleCopy(msg: ClientMessage) {
    const clean = msg.content.replace(/\[\[LEAD_CAPTURE_PROMPT:[\s\S]*?\]\]/g, '').trim();
    try {
      await navigator.clipboard.writeText(clean);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId((curr) => (curr === msg.id ? null : curr)), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  async function handleFeedback(msg: ClientMessage, rating: 'up' | 'down') {
    if (!sessionId || msg.id.startsWith('temp-')) return;
    setMessages((prev) =>
      prev.map((m) => (m.id === msg.id ? { ...m, feedback: rating } : m))
    );
    await fetch('/api/chat/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, messageId: msg.id, rating }),
    }).catch(() => undefined);
  }

  function handleTextareaInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isStreaming && input.trim()) {
        void sendMessage(input);
      }
    }
  }

  function handleMessagesScroll() {
    const el = messagesContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setIsNearBottom(distanceFromBottom < 48);
  }

  const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user');
  const lastAssistantMessage = [...messages].reverse().find((m) => m.role === 'assistant');

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Subtle one-time introductory tooltip */}
      {!isOpen && showTooltip && (
        <div
          role="status"
          className="mb-3 flex items-center gap-2 rounded-xl bg-[#171717] border border-white/10 px-3.5 py-2 shadow-xl text-xs text-white animate-fadeIn"
        >
          <button
            type="button"
            onClick={() => {
              setShowTooltip(false);
              sessionStorage.setItem(TOOLTIP_STORAGE_KEY, '1');
              setIsOpen(true);
            }}
            className="text-left hover:text-[#C8FF32] transition-colors font-medium"
          >
            How can I help you?
          </button>
          <button
            type="button"
            onClick={() => {
              setShowTooltip(false);
              sessionStorage.setItem(TOOLTIP_STORAGE_KEY, '1');
            }}
            className="text-[#777777] hover:text-white p-0.5 rounded"
            aria-label="Dismiss chat prompt"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating EDGE AI Launcher Button */}
      {!isOpen && (
        <div className="flex justify-end">
          <button
            ref={launcherRef}
            type="button"
            onClick={() => {
              setShowTooltip(false);
              sessionStorage.setItem(TOOLTIP_STORAGE_KEY, '1');
              setIsOpen(true);
            }}
            aria-label="Open EDGE AI chat assistant"
            className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#171717] border border-[#C8FF32]/30 hover:border-[#C8FF32]/65 shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32]"
          >
            <EdgeAiLogo
              variant="launcher"
              size={44}
              className="transition-transform duration-200 group-hover:scale-105"
            />
          </button>
        </div>
      )}

      {/* EDGE AI Conversational Drawer */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="EDGE AI Assistant"
          className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 w-full h-[100dvh] sm:w-[400px] sm:h-[min(630px,calc(100vh-100px))] flex flex-col bg-[#0B0B0B] sm:rounded-2xl border-0 sm:border sm:border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Chat Header */}
          <header className="flex items-center justify-between px-4 py-3 bg-[#101010] border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5">
              <EdgeAiLogo variant="avatar" size={34} />
              <div>
                <h2 className="text-sm font-semibold text-white leading-tight tracking-tight flex items-center gap-1">
                  <span>EDGE</span>
                  <span className="text-[#C8FF32]">AI</span>
                </h2>
                <p className="text-[11px] text-[#A1A1A1] leading-tight">LeadEdge Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {sessionId && !showLeadCard && (
                <button
                  type="button"
                  onClick={() => setShowLeadCard({})}
                  title="Connect with LeadEdge team"
                  aria-label="Connect with LeadEdge team"
                  className="p-2 rounded-lg text-[#A1A1A1] hover:text-[#C8FF32] hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF32]"
                >
                  <UserPlus className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (isStreaming) stopGeneration();
                  setShowLeadCard(null);
                  void initSession(true);
                }}
                title="New conversation"
                aria-label="Start new conversation"
                className="p-2 rounded-lg text-[#A1A1A1] hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF32]"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Minimize"
                aria-label="Minimize chat"
                className="p-2 rounded-lg text-[#A1A1A1] hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF32]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close"
                aria-label="Close chat"
                className="p-2 rounded-lg text-[#A1A1A1] hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF32]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Offline Notice */}
          {!isOnline && (
            <div className="px-4 py-2 bg-[#171717] border-b border-white/10 text-xs text-amber-300 flex items-center gap-2 shrink-0">
              <WifiOff className="w-3.5 h-3.5 shrink-0" />
              <span>You are offline. Reconnect to send messages.</span>
            </div>
          )}

          {/* Chat Body */}
          <div
            ref={messagesContainerRef}
            onScroll={handleMessagesScroll}
            className="relative flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#0B0B0B]"
          >
            {/* Assistant Greeting */}
            <div className="flex items-start gap-2.5">
              <EdgeAiLogo variant="avatar" size={28} className="shrink-0 mt-0.5" />
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#171717] border border-white/10 px-3.5 py-2.5">
                <SafeMarkdown content={welcomeMessage} />
              </div>
            </div>

            {/* Starter Suggestions (when fresh conversation) */}
            {messages.length === 0 && !isStreaming && (
              <div className="pl-9 flex flex-wrap gap-2">
                {suggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    className="text-left text-xs px-3 py-1.5 rounded-xl bg-[#171717] hover:bg-[#242424] border border-white/10 hover:border-[#C8FF32]/35 text-[#EAEAEA] hover:text-white transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Conversation Messages */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isLastAssistant = !isUser && lastAssistantMessage?.id === msg.id;

              if (isUser) {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#242424] border border-white/10 px-3.5 py-2.5 text-[13.5px] leading-[1.55] text-white whitespace-pre-wrap break-words">
                      {msg.content}
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex items-start gap-2.5">
                  <EdgeAiLogo variant="avatar" size={28} className="shrink-0 mt-0.5" />
                  <div className="max-w-[85%] space-y-1.5">
                    <div className="rounded-2xl rounded-tl-sm bg-[#171717] border border-white/10 px-3.5 py-2.5">
                      <SafeMarkdown content={msg.content} />
                    </div>

                    {/* Response Controls */}
                    <div className="flex items-center gap-1 px-1 text-[#777777]">
                      <button
                        type="button"
                        onClick={() => void handleCopy(msg)}
                        aria-label="Copy response"
                        className="p-1 rounded hover:text-white hover:bg-white/5 transition-colors"
                        title="Copy"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-[#C8FF32]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {!msg.id.startsWith('temp-') && (
                        <>
                          <button
                            type="button"
                            onClick={() => void handleFeedback(msg, 'up')}
                            aria-label="Helpful response"
                            title="Helpful"
                            className={`p-1 rounded hover:bg-white/5 transition-colors ${
                              msg.feedback === 'up' ? 'text-[#C8FF32]' : 'hover:text-white'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleFeedback(msg, 'down')}
                            aria-label="Unhelpful response"
                            title="Needs improvement"
                            className={`p-1 rounded hover:bg-white/5 transition-colors ${
                              msg.feedback === 'down' ? 'text-red-400' : 'hover:text-white'
                            }`}
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      {isLastAssistant && lastUserMessage && !isStreaming && (
                        <button
                          type="button"
                          onClick={() => void sendMessage(lastUserMessage.content, true)}
                          aria-label="Regenerate response"
                          title="Regenerate"
                          className="p-1 rounded hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1 text-[11px]"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Regenerate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Active Streaming Bubble or Thinking State */}
            {isStreaming && (
              <div className="flex items-start gap-2.5">
                <EdgeAiLogo variant="loading" size={28} className="shrink-0 mt-0.5" />
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#171717] border border-[#C8FF32]/25 px-3.5 py-2.5">
                  {streamingText ? (
                    <SafeMarkdown content={streamingText} />
                  ) : (
                    <div className="flex items-center gap-1.5 py-1 text-xs text-[#A1A1A1]">
                      <span>EDGE AI is thinking</span>
                      <span className="inline-flex gap-1">
                        <span className="w-1 h-1 rounded-full bg-[#C8FF32] animate-bounce [animation-delay:0ms]" />
                        <span className="w-1 h-1 rounded-full bg-[#C8FF32] animate-bounce [animation-delay:150ms]" />
                        <span className="w-1 h-1 rounded-full bg-[#C8FF32] animate-bounce [animation-delay:300ms]" />
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Consent-Based Lead Capture Card */}
            {showLeadCard && sessionId && (
              <div className="pl-9">
                <LeadCaptureCard
                  sessionId={sessionId}
                  defaultService={showLeadCard.service}
                  defaultRequirements={showLeadCard.requirements}
                  onSubmitted={(summaryText) => {
                    setShowLeadCard(null);
                    setMessages((prev) => [
                      ...prev,
                      {
                        id: `lead-ack-${Date.now()}`,
                        role: 'assistant',
                        content: summaryText,
                        createdAt: new Date().toISOString(),
                      },
                    ]);
                  }}
                  onDismiss={() => setShowLeadCard(null)}
                />
              </div>
            )}

            {/* Honest Error / Unavailable Banner */}
            {streamError && !isStreaming && (
              <div
                role="alert"
                className="rounded-xl bg-[#171717] border border-red-400/30 p-3 text-xs text-[#EAEAEA] space-y-2"
              >
                <p className="text-red-300 leading-relaxed">{streamError}</p>
                <div className="flex items-center gap-3">
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedPrompt, true)}
                      className="inline-flex items-center gap-1 text-[#C8FF32] hover:text-[#D8FF65] font-medium"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Retry</span>
                    </button>
                  )}
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="text-white underline decoration-white/30 underline-offset-2 hover:text-[#C8FF32]"
                  >
                    Go to /contact
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Scroll to bottom affordance when user scrolls up */}
          {!isNearBottom && (
            <button
              type="button"
              onClick={() => scrollToBottom(true)}
              aria-label="Scroll to latest message"
              className="absolute bottom-24 right-6 z-10 p-2 rounded-full bg-[#242424] border border-white/15 text-white hover:border-[#C8FF32]/50 shadow-lg"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
          )}

          {/* Input Composer */}
          <footer className="px-3.5 pt-2.5 pb-3 bg-[#101010] border-t border-white/10 shrink-0 space-y-1.5">
            <div className="flex items-end gap-2 rounded-xl bg-[#171717] border border-white/10 focus-within:border-[#C8FF32]/40 px-3 py-2 transition-colors">
              <textarea
                ref={textareaRef}
                rows={1}
                maxLength={2000}
                value={input}
                onChange={handleTextareaInput}
                onKeyDown={handleKeyDown}
                placeholder="Ask EDGE AI about SEO, ads, web design..."
                aria-label="Message EDGE AI"
                disabled={!isOnline}
                className="flex-1 max-h-[120px] bg-transparent text-[13.5px] text-white placeholder-[#777777] resize-none focus:outline-none leading-5 py-0.5"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopGeneration}
                  aria-label="Stop generating"
                  title="Stop generating"
                  className="shrink-0 w-8 h-8 rounded-lg bg-[#2A2A2A] hover:bg-[#383838] border border-white/15 text-white flex items-center justify-center transition-colors"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void sendMessage(input)}
                  disabled={!input.trim() || !isOnline}
                  aria-label="Send message"
                  title="Send message"
                  className="shrink-0 w-8 h-8 rounded-lg bg-[#C8FF32] hover:bg-[#D8FF65] disabled:opacity-35 disabled:hover:bg-[#C8FF32] text-[#0B0B0B] flex items-center justify-center transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between px-1 text-[10.5px] text-[#777777]">
              <span>Powered by LeadEdge</span>
              <span>Shift + Enter for new line</span>
            </div>
          </footer>
        </section>
      )}
    </div>
  );
}
