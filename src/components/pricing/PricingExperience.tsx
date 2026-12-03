'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Code2,
  Mail,
  Minus,
  Plus,
  Search,
  Share2,
  Sparkles,
  Target,
} from 'lucide-react';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import { WhiteDotPattern } from '@/components/ui/WhiteDotPattern';

const HOURLY_RATE = 10;
const MIN_HOURS = 5;
const MAX_HOURS = 40;
const HOUR_PRESETS = [5, 10, 15, 20, 30, 40];

interface DeliverableTier {
  minHours: number;
  maxHours: number;
  paceLabel: string;
  items: string[];
}

interface ServicePricingConfig {
  id: string;
  index: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  tiers: DeliverableTier[];
}

const SERVICES_CONFIG: ServicePricingConfig[] = [
  {
    id: 'social-media',
    index: '01',
    name: 'Social Media',
    tagline: 'Consistent posts, short-form Reels, and active community replies.',
    icon: <Share2 className="w-5 h-5 text-[#C8FF32]" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        paceLabel: 'Starter Presence',
        items: [
          '2 custom branded social posts per week',
          '1 edited vertical Reel / short video per week',
          'Caption writing & hashtag research',
          'Post scheduling & profile hygiene check',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        paceLabel: 'Steady Growth',
        items: [
          '4 custom branded posts per week',
          '2 high-retention Reels / Shorts per week',
          '3 branded Story frames per week',
          'Monthly content calendar & comment replies',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        paceLabel: 'Momentum Builder',
        items: [
          '5–6 custom posts per week across key channels',
          '3 edited Reels / Shorts with custom hooks',
          'Daily comment & DM inbox management',
          'Competitor trend tracking & monthly report',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        paceLabel: 'Multi-Platform Scale',
        items: [
          'Daily posting (7+ posts/week) adapted per platform',
          '4–5 Reels / Shorts per week + carousel series',
          'Proactive DM lead qualification & routing',
          'Creator / UGC content briefing & coordination',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        paceLabel: 'Dedicated Creative Team',
        items: [
          'Full-scale daily publishing across 4+ platforms',
          '6–8 edited Reels / Shorts & motion graphics/week',
          '24-hour inbox care & warm lead handoff',
          'Influencer outreach & bi-weekly strategy reviews',
        ],
      },
    ],
  },
  {
    id: 'seo',
    index: '02',
    name: 'Search & SEO',
    tagline: 'Rank higher on Google & Google Maps so local and organic buyers find you.',
    icon: <Search className="w-5 h-5 text-[#C8FF32]" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        paceLabel: 'Foundation SEO',
        items: [
          'Keyword intent research (10–15 buyer terms)',
          '2 on-page page optimizations per week',
          'Google Business Profile weekly updates',
          'Basic indexing & broken-link health check',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        paceLabel: 'Local & Content Growth',
        items: [
          '4 on-page service/product optimizations per week',
          '1 SEO-optimized blog or guide article per week',
          'Local Map Pack citation fixes & review workflow',
          'Technical crawl & meta tag cleanup',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        paceLabel: 'Authority Builder',
        items: [
          '2 SEO-focused articles & landing pages per week',
          'Core Web Vitals speed & schema markup tuning',
          '2–3 quality backlink & digital PR outreach tasks',
          'Competitor keyword gap & internal linking updates',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        paceLabel: 'Competitive Market Push',
        items: [
          '3+ long-form authority guides per week',
          'AEO & GEO (AI search / ChatGPT) readiness',
          'Active digital PR & high-trust backlink outreach',
          'Conversion optimization on top organic pages',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        paceLabel: 'Full SEO Department',
        items: [
          '4–5 high-intent content & location pages/week',
          'Continuous technical architecture & schema audits',
          'Dedicated digital PR & brand authority campaigns',
          'Live revenue attribution & weekly executive syncs',
        ],
      },
    ],
  },
  {
    id: 'web-development',
    index: '03',
    name: 'Website Development',
    tagline: 'Fast, mobile-ready WordPress, Wix, and custom Next.js websites built to convert.',
    icon: <Code2 className="w-5 h-5 text-[#C8FF32]" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        paceLabel: 'Care & Improvements',
        items: [
          '1 new section or UI improvement per week',
          'Mobile layout & browser bug fixes',
          'Speed optimization & image compression',
          'WordPress, Wix, or Next.js backups & updates',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        paceLabel: 'Conversion Sprint',
        items: [
          '1 full custom landing page built per week',
          'Contact form, calendar & WhatsApp/chat embeds',
          'Mobile thumb-friendly navigation polish',
          'Core Web Vitals & clean SEO structure setup',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        paceLabel: 'Rapid Buildout',
        items: [
          '2 custom pages or feature modules per week',
          'Full UI/UX redesign of key service/product flows',
          'CRM, email & analytics tag integrations',
          'A/B layout improvements for higher bookings',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        paceLabel: 'Full-Stack Engineering',
        items: [
          'Complete multi-page site build or platform migration',
          'Custom interactive tools, filters & quote calculators',
          'Sub-second edge caching & strict QA testing',
          'Automated lead routing & webhook pipelines',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        paceLabel: 'Dedicated Web Pod',
        items: [
          'Full-time frontend + backend development sprint',
          'Custom web apps, portals & bespoke animations',
          'Continuous CRO testing & same-day deployments',
          '100% client-owned clean codebase & documentation',
        ],
      },
    ],
  },
  {
    id: 'email-marketing',
    index: '04',
    name: 'Email Marketing',
    tagline: 'Clean email campaigns and automated follow-ups that bring buyers back.',
    icon: <Mail className="w-5 h-5 text-[#C8FF32]" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        paceLabel: 'Essential Campaigns',
        items: [
          '1 targeted email campaign written & sent/week',
          'Mobile-friendly branded template design',
          'Subject line & preview text optimization',
          'Basic list hygiene & bounce cleanup',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        paceLabel: 'Campaigns + Flows',
        items: [
          '2 segmented email campaigns per week',
          '1 automated flow setup (Welcome or Cart Recovery)',
          'A/B subject line & send-time split testing',
          'Audience segmentation by buyer interest',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        paceLabel: 'Lifecycle Automation',
        items: [
          '3 targeted campaigns per week',
          'Welcome, Browse, Cart & Post-Purchase flows',
          'Reusable custom email design blocks',
          'SPF, DKIM & DMARC inbox deliverability care',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        paceLabel: 'Retention Engine',
        items: [
          '4+ personalized campaigns per week',
          'VIP loyalty & win-back automation sequences',
          'High-converting site pop-ups & opt-in testing',
          'Full Klaviyo / Mailchimp revenue attribution',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        paceLabel: 'Full Retention Team',
        items: [
          'Daily behavior-triggered & segmented sends',
          'Advanced predictive churn & LTV optimization',
          'Custom editorial email graphics & continuous A/B tests',
          'Weekly retention revenue & deliverability audits',
        ],
      },
    ],
  },
  {
    id: 'ads',
    index: '05',
    name: 'Paid Ads (Google & Meta)',
    tagline: 'Targeted Google, Instagram & Facebook ads managed with 0% ad spend markup.',
    icon: <Target className="w-5 h-5 text-[#C8FF32]" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        paceLabel: 'Focused Ad Care',
        items: [
          '1 active campaign managed & optimized/week',
          '2 fresh ad copy & headline variations/week',
          'Daily bid & wasted-spend checks',
          'Conversion pixel & basic event check',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        paceLabel: 'Growth Acquisition',
        items: [
          'Google & Meta Ads managed side-by-side',
          '4 fresh ad creative & hook tests per week',
          'Negative keyword harvesting & audience tuning',
          'Landing page alignment recommendations',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        paceLabel: 'Creative + CAPI Scale',
        items: [
          '6–8 static & short video ad variations per week',
          'Server-side Conversions API (CAPI) & GA4 setup',
          'Warm retargeting funnel build & monitoring',
          'Weekly ROAS & cost-per-lead optimization',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        paceLabel: 'Multi-Channel Scaling',
        items: [
          'Google Search, Shopping, Meta & YouTube Ads',
          '10+ weekly ad creative & copy iterations',
          'Lookalike & intent audience split testing',
          'Live blended ROAS & profit-margin bid control',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        paceLabel: 'Dedicated Ad Squad',
        items: [
          'Full-scale omnichannel acquisition & budget scaling',
          'Daily creative fatigue monitoring & refreshes',
          'Dedicated landing page CRO coordination',
          'Real-time revenue dashboard & weekly partner calls',
        ],
      },
    ],
  },
];

function getTierForHours(service: ServicePricingConfig, hours: number): DeliverableTier {
  return (
    service.tiers.find((t) => hours >= t.minHours && hours <= t.maxHours) ||
    service.tiers[service.tiers.length - 1]
  );
}

export function PricingExperience() {
  const [hoursByService, setHoursByService] = useState<Record<string, number>>({
    'social-media': 5,
    seo: 5,
    'web-development': 5,
    'email-marketing': 5,
    ads: 5,
  });

  const updateHours = (serviceId: string, nextVal: number) => {
    const clamped = Math.max(MIN_HOURS, Math.min(MAX_HOURS, Math.round(nextVal)));
    setHoursByService((prev) => ({ ...prev, [serviceId]: clamped }));
  };

  return (
    <main className="bg-[#0B0B0B] text-white select-none overflow-hidden">
      {/* =====================================================================
          1. HERO SECTION — CLEAN, DETAILED 7-DAY FREE TRIAL BANNER
          ===================================================================== */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#050505] border-b border-white/[0.09] overflow-hidden">
        <MetallicEnvironment />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-[28px] bg-[#121212]/95 border border-white/[0.12] p-7 sm:p-12 lg:p-14 shadow-[0_28px_80px_rgba(0,0,0,0.65)] relative overflow-hidden">
            {/* Subtle top accent line */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8FF32] to-transparent opacity-70"
            />

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1B1B1B] border border-[#C8FF32]/35 text-[11px] font-grotesk font-bold uppercase tracking-[0.2em] text-[#C8FF32] mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>7 DAYS FREE TRIAL · ZERO COMMITMENT</span>
              </div>

              <h1 className="font-display font-extrabold text-white tracking-[-0.03em] leading-[1.04] text-[clamp(2.35rem,4.8vw,4.35rem)] mb-5">
                Try Us Free for{' '}
                <span className="text-[#C8FF32]">7 Days.</span>
                <span className="block text-white/90 text-[clamp(1.6rem,3vw,2.6rem)] font-bold mt-2">
                  See our creative thinking &amp; work quality first.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#A1A1A1] leading-relaxed max-w-2xl mb-8">
                Before you spend a single dollar, our team works on your real brand for 7 days—sharing custom concepts, strategy, and sample deliverables so you can judge our quality firsthand.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-sm sm:text-[15px] transition-all hover:-translate-y-0.5"
                >
                  <span>Start Your 7-Day Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#weekly-calculator"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-transparent hover:bg-white/[0.04] text-white border border-white/15 hover:border-[#C8FF32]/60 font-sans font-medium text-sm sm:text-[15px] transition-all"
                >
                  <span>Customize Weekly Hours ↓</span>
                </a>
              </div>
            </div>

            {/* Clean 3-Point Trial Details Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-8 border-t border-white/[0.09]">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold text-[#C8FF32]">
                  01 · REAL SAMPLE WORK
                </span>
                <h2 className="font-display font-bold text-base text-white">
                  Tailored to your business
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1A1] leading-relaxed">
                  No generic mockups—we produce real ad hooks, SEO fixes, or page designs for your brand.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold text-[#C8FF32]">
                  02 · FLAT $10 / HOUR AFTER
                </span>
                <h2 className="font-display font-bold text-base text-white">
                  Simple, transparent pricing
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1A1] leading-relaxed">
                  Start with just 5 hours a week ($50/wk) and scale hours up or down whenever you want.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold text-[#C8FF32]">
                  03 · ZERO LOCK-IN
                </span>
                <h2 className="font-display font-bold text-base text-white">
                  Keep everything we create
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1A1] leading-relaxed">
                  If we are not the right fit after 7 days, you walk away owing nothing and keep all ideas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE PER-SERVICE WEEKLY HOURS CALCULATOR (WHITE CANVAS)
          ===================================================================== */}
      <section
        id="weekly-calculator"
        className="relative py-20 sm:py-28 bg-[#FFFFFF] text-[#0B0B0B] border-b border-black/[0.08] overflow-hidden"
      >
        <WhiteDotPattern />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
                <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-[#52525B]">
                  FLEXIBLE WEEKLY HOURS · $10 / HOUR
                </span>
              </div>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#0B0B0B] text-3xl sm:text-5xl leading-[1.08]">
                Choose your weekly{' '}
                <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                  hours &amp; output.
                </span>
              </h2>
            </div>

            <p className="font-sans text-sm sm:text-base text-[#52525B] max-w-md leading-relaxed">
              Every service starts at <strong>5 hours/week ($50/week)</strong>. Slide or toggle more hours on the left to see exactly how much more we create for you each week.
            </p>
          </div>

          {/* 5 Interactive Service Blocks */}
          <div className="space-y-8">
            {SERVICES_CONFIG.map((service) => {
              const hours = hoursByService[service.id] ?? MIN_HOURS;
              const weeklyPrice = hours * HOURLY_RATE;
              const monthlyEstimate = weeklyPrice * 4;
              const activeTier = getTierForHours(service, hours);
              const progressPct = ((hours - MIN_HOURS) / (MAX_HOURS - MIN_HOURS)) * 100;

              return (
                <article
                  key={service.id}
                  id={`pricing-${service.id}`}
                  className="rounded-[24px] bg-[#141414] text-white border border-black/15 shadow-[0_20px_56px_rgba(0,0,0,0.14)] overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* LEFT SIDE: Hour Toggle & Controls */}
                    <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 bg-[#101010] border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col justify-between gap-7">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#1D1D1D] border border-white/10 flex items-center justify-center shrink-0">
                              {service.icon}
                            </div>
                            <span className="font-mono text-xs text-[#777777]">
                              {service.index} / SERVICE
                            </span>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#1C1C1C] border border-[#C8FF32]/30 text-[11px] font-mono font-semibold text-[#C8FF32]">
                            $10 / hr
                          </span>
                        </div>

                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-2">
                          {service.name}
                        </h3>
                        <p className="font-sans text-sm text-[#A1A1A1] leading-relaxed">
                          {service.tagline}
                        </p>
                      </div>

                      {/* Hour Selector Controls */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor={`slider-${service.id}`}
                            className="text-xs font-grotesk font-bold uppercase tracking-wider text-[#D4D4D4]"
                          >
                            Weekly Hours
                          </label>

                          <div className="inline-flex items-center gap-2 bg-[#1A1A1A] border border-white/10 rounded-full p-1">
                            <button
                              type="button"
                              onClick={() => updateHours(service.id, hours - 1)}
                              disabled={hours <= MIN_HOURS}
                              aria-label={`Decrease ${service.name} weekly hours`}
                              className="w-8 h-8 rounded-full bg-[#242424] hover:bg-[#323232] disabled:opacity-35 flex items-center justify-center text-white transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-[74px] text-center font-display font-extrabold text-sm text-[#C8FF32]">
                              {hours} hrs/wk
                            </span>
                            <button
                              type="button"
                              onClick={() => updateHours(service.id, hours + 1)}
                              disabled={hours >= MAX_HOURS}
                              aria-label={`Increase ${service.name} weekly hours`}
                              className="w-8 h-8 rounded-full bg-[#242424] hover:bg-[#323232] disabled:opacity-35 flex items-center justify-center text-white transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Smooth Range Slider */}
                        <div className="space-y-2">
                          <input
                            id={`slider-${service.id}`}
                            type="range"
                            min={MIN_HOURS}
                            max={MAX_HOURS}
                            step={1}
                            value={hours}
                            onChange={(e) => updateHours(service.id, Number(e.target.value))}
                            aria-label={`${service.name} weekly hours slider`}
                            className="w-full h-2 rounded-full appearance-none cursor-pointer accent-[#C8FF32]"
                            style={{
                              background: `linear-gradient(to right, #C8FF32 0%, #C8FF32 ${progressPct}%, #27272A ${progressPct}%, #27272A 100%)`,
                            }}
                          />
                          <div className="flex justify-between text-[10.5px] font-mono text-[#777777]">
                            <span>5 hrs min</span>
                            <span>20 hrs</span>
                            <span>40 hrs max</span>
                          </div>
                        </div>

                        {/* Quick Hour Preset Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {HOUR_PRESETS.map((preset) => {
                            const active = hours === preset;
                            return (
                              <button
                                key={preset}
                                type="button"
                                onClick={() => updateHours(service.id, preset)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                                  active
                                    ? 'bg-[#C8FF32] text-[#050505] border-[#C8FF32]'
                                    : 'bg-[#1A1A1A] text-[#A1A1A1] border-white/10 hover:text-white hover:border-white/25'
                                }`}
                              >
                                {preset}h
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* RIGHT SIDE: Dynamic Deliverables + Price Calculation */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
                      {/* Top Price & Tier Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                        <div>
                          <span className="inline-block px-2.5 py-1 rounded-md bg-[#C8FF32]/15 border border-[#C8FF32]/30 text-[11px] font-grotesk font-bold uppercase tracking-wider text-[#C8FF32] mb-2">
                            {activeTier.paceLabel}
                          </span>
                          <p className="text-xs font-sans text-[#A1A1A1]">
                            What we deliver in <strong className="text-white">{hours} hours / week</strong>:
                          </p>
                        </div>

                        <div className="sm:text-right">
                          <div className="flex items-baseline sm:justify-end gap-1.5">
                            <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#C8FF32] tracking-tight">
                              ${weeklyPrice}
                            </span>
                            <span className="text-sm font-sans text-[#A1A1A1]">/ week</span>
                          </div>
                          <p className="text-[11px] font-mono text-[#777777] mt-0.5">
                            ${HOURLY_RATE}/hr × {hours} hrs · ~${monthlyEstimate}/mo
                          </p>
                        </div>
                      </div>

                      {/* Dynamic Deliverables List */}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {activeTier.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl bg-[#0B0B0B] border border-white/[0.07] p-3.5 text-xs sm:text-[13px] text-[#EAEAEA] leading-snug"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#C8FF32]/15 text-[#C8FF32] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3 stroke-[2.75]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Bottom CTA */}
                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <span className="text-xs font-sans text-[#777777]">
                          Includes your 7-day free trial before any weekly billing starts.
                        </span>

                        <Link
                          href="/contact"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] text-[#050505] font-sans font-semibold text-xs sm:text-sm transition-all shrink-0"
                        >
                          <span>Start 7-Day Free Trial ({hours}h/wk)</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
