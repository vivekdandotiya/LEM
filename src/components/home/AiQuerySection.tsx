'use client';

import React, { useState } from 'react';
import { Sparkles, Search, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { AiNeuralLogo } from '@/components/ui/AiNeuralLogo';

const POPULAR_PROMPTS = [
  'How does your pricing and retainer work?',
  'What is included in the Free Strategy Blueprint?',
  'How long does SEO take to generate revenue?',
  'What is the difference between Google Ads and Meta Ads?',
  'How do you rank in the Google Maps 3-Pack?',
  'Why hire LeadEdge vs an in-house employee?'
];

export function AiQuerySection() {
  const [queryInput, setQueryInput] = useState('');

  const triggerChat = (queryText: string) => {
    const clean = queryText.trim();
    if (!clean) return;

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-lead-edge-ai', {
          detail: { query: clean },
        })
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (queryInput.trim()) {
      triggerChat(queryInput);
    }
  };

  return (
    <section
      className="py-24 sm:py-32 bg-[#0B0B0B] border-t border-white/[0.09] select-none"
      id="ai-query"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Refined AI Eyebrow */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#171717] text-white border border-[#C8FF32]/25 mb-6">
          <AiNeuralLogo className="w-4 h-4" size={16} glow={false} />
          <span className="text-[11px] font-grotesk font-semibold tracking-[0.18em] text-[#C8FF32] uppercase">
            LeadEdge Intelligence · Instant Strategy Answers
          </span>
        </div>

        <h2 className="font-display font-extrabold text-white tracking-tight leading-[1.06] mb-4 text-[clamp(2.25rem,4vw,3.75rem)]">
          Ask anything about your <span className="text-[#C8FF32]">growth.</span>
        </h2>

        <p className="text-base sm:text-lg font-sans text-[#A1A1A1] max-w-2xl mx-auto mb-10 leading-relaxed">
          Trained on senior-level SEO, Google Ads, Meta performance, conversion architecture, and agency scaling frameworks. Type your question or choose a topic below.
        </p>

        {/* Interactive Search Bar */}
        <div className="max-w-2xl mx-auto mb-7">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl sm:rounded-full bg-[#171717] border border-white/[0.09] shadow-[0_20px_60px_rgba(0,0,0,0.40)] focus-within:border-[#C8FF32]/60 transition-all duration-200"
          >
            <div className="w-full sm:flex-1 flex items-center gap-3 px-4 py-2 sm:py-1">
              <Search className="w-5 h-5 text-[#777777] shrink-0" />
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Ask any digital marketing or agency query..."
                className="w-full bg-transparent text-sm sm:text-base font-sans text-white placeholder-[#777777] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl sm:rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 shrink-0 group cursor-pointer"
            >
              <span>Ask AI</span>
              <Sparkles className="w-4 h-4 text-[#050505] transition-transform group-hover:rotate-12" />
            </button>
          </form>
        </div>

        {/* Popular Topic Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-grotesk font-semibold text-[#777777] uppercase tracking-wider mr-1">
            Popular:
          </span>
          {POPULAR_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQueryInput(prompt);
                triggerChat(prompt);
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#171717] hover:bg-[#242424] border border-white/[0.09] hover:border-[#C8FF32]/50 text-[#A1A1A1] hover:text-white text-xs font-sans font-medium transition-all cursor-pointer"
            >
              {prompt} →
            </button>
          ))}
        </div>

        {/* Trust Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#777777] font-sans pt-8 border-t border-white/[0.09]">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#C8FF32]" />
            Instant Strategic Answers
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#C8FF32]" />
            Actionable Agency Playbooks
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8FF32]" />
            Real-Time AI Growth Advisor
          </span>
        </div>
      </div>
    </section>
  );
}
