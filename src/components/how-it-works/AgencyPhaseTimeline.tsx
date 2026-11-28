'use client';

import React, { useState } from 'react';
import {
  Search,
  Compass,
  FileCode,
  Rocket,
  TrendingUp,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Layers,
  BarChart2,
  Cpu,
} from 'lucide-react';
import Link from 'next/link';

interface Phase {
  phase: string;
  badge: string;
  timeline: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  disciplines: { label: string; icon: string }[];
  proofMetric: { value: string; label: string };
  actionText: string;
}

const PHASES: Phase[] = [
  {
    phase: '01',
    badge: 'Discovery & Telemetry',
    timeline: 'Day 0 – 1 · Zero Cost',
    title: 'Full-Funnel Audit & Competitor Telemetry',
    subtitle: 'Uncovering indexation leaks, ad spend waste & conversion friction',
    summary:
      'We never make assumptions. We start by auditing your existing search indexation, Meta ad account match rates, competitor keyword clusters, and mobile checkout friction to build an evidence-backed baseline.',
    deliverables: [
      'Comprehensive 100-Point Technical SEO & Server Audit',
      'Meta Pixel & Server-Side CAPI Event Match Quality Test',
      'High-Intent Competitor Keyword & Topical Gap Report',
      'Mobile UX Lighthouse Speed & Core Web Vitals Diagnostic',
    ],
    disciplines: [
      { label: 'Technical SEO', icon: '🔍' },
      { label: 'Ad Telemetry', icon: '📊' },
      { label: 'Conversion UX', icon: '⚡' },
    ],
    proofMetric: {
      value: '100%',
      label: 'Objective diagnostic data before touching code',
    },
    actionText: 'Request Free Initial Audit',
  },
  {
    phase: '02',
    badge: 'Strategic Architecture',
    timeline: 'Day 2 – 4 · Blueprint Walkthrough',
    title: 'Custom Revenue Blueprint & Creative Strategy',
    subtitle: 'Structuring the full stack: keywords, ad hooks, and site layout',
    summary:
      'Our team crafts your custom growth architecture. We map out every keyword cluster, draft 10+ social video hook angles, design sub-second Next.js page layouts, and present the complete blueprint on a 15-minute executive call.',
    deliverables: [
      'Interactive Next.js 15 Wireframe & Conversion Architecture',
      'Single-Theme Ad Group (STAG) Google Ads Intent Map',
      '10-Variant Meta Paid Social Video Hook & Angle Matrix',
      'Executive 15-Minute Strategy Review & Clear Cost Forecast',
    ],
    disciplines: [
      { label: 'Web Architecture', icon: '💻' },
      { label: 'Paid Social Hooks', icon: '🎯' },
      { label: 'Topical Taxonomy', icon: '🗺️' },
    ],
    proofMetric: {
      value: '15 Mins',
      label: 'Zero obligation executive walkthrough call',
    },
    actionText: 'Book 15-Min Walkthrough',
  },
  {
    phase: '03',
    badge: 'Production & Launch',
    timeline: 'Day 5 – 14 · Coordinated Deployment',
    title: 'Technical Implementation & Coordinated Go-Live',
    subtitle: 'Deploying edge code, firing live campaigns & rolling out media',
    summary:
      'Once approved, our engineering and creative teams build the full infrastructure: compiling high-speed React Server Components, staging tracking pipelines, shooting or grading video assets, and launching targeted ads.',
    deliverables: [
      'Production Deployment on Next.js 15 & Global Edge CDN',
      'Google Ads & Meta Ads Campaign Activation with CAPI',
      '4K Cinematic Brand Video Assets & 9:16 Social Cutdowns',
      'NAP Citation Sync across 50+ Australian Local Directories',
    ],
    disciplines: [
      { label: 'Full-Stack Code', icon: '⚡' },
      { label: 'Ad Campaign Launch', icon: '🚀' },
      { label: 'Studio Cinema', icon: '🎬' },
    ],
    proofMetric: {
      value: '14 Days',
      label: 'From kickoff to fully live revenue generation',
    },
    actionText: 'Explore Growth Services',
  },
  {
    phase: '04',
    badge: 'Growth Compounding',
    timeline: 'Day 15+ · Continuous Iteration',
    title: 'Algorithmic Optimization & Attribution Scaling',
    subtitle: 'Weekly search negative scrubbing, hook testing & CRO',
    summary:
      'Growth is never static. We continuously analyze real user interactions, harvest negative keywords in Google Ads, test fresh weekly video creative hooks on Meta, and iterate landing page conversion rates.',
    deliverables: [
      'Weekly Search Query Harvesting & Negative Keyword Scrubbing',
      'Iterative Meta Hook Rotation (Killing Fatigue, Scaling Winners)',
      'A/B Conversion Rate Optimization on Mobile Call Triggers',
      'Live 24/7 Looker Studio Dashboard with First-Party Attribution',
    ],
    disciplines: [
      { label: 'Attribution Tracking', icon: '📈' },
      { label: 'Creative Refresh', icon: '🔄' },
      { label: 'Conversion CRO', icon: '🧪' },
    ],
    proofMetric: {
      value: '100% Transparency',
      label: 'Zero hidden ad spend markups or surprise billing',
    },
    actionText: 'Explore Strategic Scope',
  },
];

export function AgencyPhaseTimeline() {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const current = PHASES[activePhaseIndex];

  return (
    <section className="py-20 sm:py-32 bg-[#050505] text-white select-none border-b border-white/[0.09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171717] border border-[#C8FF32]/25 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span className="text-xs font-grotesk font-semibold uppercase tracking-[0.2em] text-[#C8FF32]">
              The 14-Day Delivery Pipeline
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4">
            From initial audit to live revenue in <span className="text-[#C8FF32]">14 days.</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            No 3-month agency onboarding delays or vague retainers. We execute across search, paid media, code, and cinema video through an accountable four-phase sprint.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-14">
          {PHASES.map((p, idx) => {
            const isActive = idx === activePhaseIndex;
            return (
              <button
                key={p.phase}
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-5 sm:p-6 rounded-[20px] border text-left transition-all duration-200 relative overflow-hidden flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#242424] text-white border-[#C8FF32] shadow-[0_8px_28px_rgba(200,255,50,0.12)] -translate-y-1'
                    : 'bg-[#171717] text-[#A1A1A1] border-white/[0.09] hover:border-white/25'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C8FF32]" />
                )}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-2xl sm:text-3xl font-display font-extrabold ${
                        isActive ? 'text-[#C8FF32]' : 'text-white'
                      }`}
                    >
                      {p.phase}
                    </span>
                    <span
                      className={`text-[10px] font-grotesk font-semibold uppercase px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[#C8FF32]/15 text-[#C8FF32]'
                          : 'bg-white/[0.06] text-[#777777]'
                      }`}
                    >
                      {p.badge}
                    </span>
                  </div>
                  <h3
                    className={`text-sm sm:text-base font-display font-bold mb-1 leading-snug line-clamp-2 ${
                      isActive ? 'text-white' : 'text-[#E5E5E5]'
                    }`}
                  >
                    {p.title}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.08]">
                  <span
                    className={`text-xs font-mono font-semibold ${
                      isActive ? 'text-[#C8FF32]' : 'text-[#777777]'
                    }`}
                  >
                    {p.timeline}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-[24px] bg-[#171717] border border-white/[0.09] p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-grotesk font-semibold uppercase px-3 py-1 rounded-full bg-[#C8FF32] text-[#050505]">
                    Phase {current.phase} · {current.timeline}
                  </span>
                  <div className="flex items-center gap-2">
                    {current.disciplines.map((d) => (
                      <span
                        key={d.label}
                        className="text-xs font-sans font-medium bg-[#242424] border border-white/[0.08] px-2.5 py-0.5 rounded-full text-[#A1A1A1]"
                      >
                        {d.label}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-white mb-3 leading-tight">
                  {current.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#C8FF32] font-medium mb-5">
                  {current.subtitle}
                </p>
                <p className="font-sans text-sm sm:text-base text-[#A1A1A1] leading-relaxed mb-8">
                  {current.summary}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-grotesk font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#C8FF32]" />
                    <span>Tangible Deliverables in Phase {current.phase}</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {current.deliverables.map((item, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-[#0B0B0B] border border-white/[0.08] flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C8FF32] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-sans font-medium text-[#E5E5E5] leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="btn-primary inline-flex items-center gap-2 text-sm"
                >
                  <span>{current.actionText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs font-sans text-[#777777] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C8FF32]" />
                  <span>No lock-in contracts. Keep all strategy docs.</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="p-8 rounded-[20px] bg-[#0B0B0B] border border-white/[0.09] text-white relative overflow-hidden">
                <div className="relative z-10">
                  <span className="text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-wider block mb-2">
                    Phase Outcome Standard
                  </span>
                  <div className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-2">
                    {current.proofMetric.value}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-[#A1A1A1] mb-6">
                    {current.proofMetric.label}
                  </p>

                  <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.08] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#777777]">Execution Speed:</span>
                      <span className="text-[#C8FF32] font-bold">14-Day Cycle</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#777777]">Attribution Model:</span>
                      <span className="text-white font-semibold">First-Party CAPI</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#777777]">Client Ownership:</span>
                      <span className="text-[#C8FF32] font-bold">100% Retained</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-[20px] bg-[#0B0B0B] border border-white/[0.09]">
                <p className="font-sans text-xs sm:text-sm italic text-[#A1A1A1] leading-relaxed mb-3">
                  “We eliminate the guesswork. By delivering a complete technical roadmap and creative hook variants before scaling spend, you see the exact ROI logic before risking capital.”
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#C8FF32] text-[#050505] flex items-center justify-center font-display font-extrabold text-xs">
                    LE
                  </div>
                  <div>
                    <span className="text-xs font-sans font-bold text-white block">
                      LeadEdge Growth Strategy
                    </span>
                    <span className="text-[11px] font-sans text-[#777777]">
                      London · Sydney · Global
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
