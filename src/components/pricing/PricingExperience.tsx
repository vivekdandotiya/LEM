'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Code2,
  Layers,
  Mail,
  Minus,
  Plus,
  Search,
  Share2,
  Target,
} from 'lucide-react';

type Currency = 'USD' | 'INR';

const CURRENCY_CONFIG: Record<
  Currency,
  { symbol: string; hourlyRate: number; locale: string; shortLabel: string }
> = {
  USD: { symbol: '$', hourlyRate: 10, locale: 'en-US', shortLabel: 'USD ($)' },
  INR: { symbol: '₹', hourlyRate: 850, locale: 'en-IN', shortLabel: 'INR (₹)' },
};

function formatMoney(amount: number, currency: Currency): string {
  const cfg = CURRENCY_CONFIG[currency];
  return `${cfg.symbol}${amount.toLocaleString(cfg.locale)}`;
}

interface DeliverableTier {
  minHours: number;
  maxHours: number;
  summary: string;
  items: string[];
}

interface ServicePricingConfig {
  id: string;
  name: string;
  roleLabel: string;
  tagline: string;
  minHours: number;
  maxHours: number;
  presets: number[];
  isFlagship?: boolean;
  icon: React.ReactNode;
  tiers: DeliverableTier[];
}

const SERVICES_CONFIG: ServicePricingConfig[] = [
  {
    id: 'social-media',
    name: 'Social Media',
    roleLabel: 'Content, Reels & Community',
    tagline:
      'Consistent posts, short-form Reels, and real human replies so your brand stays active without you chasing designers.',
    minHours: 5,
    maxHours: 40,
    presets: [5, 10, 15, 20, 30, 40],
    icon: <Share2 className="w-5 h-5" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        summary: 'Steady weekly presence',
        items: [
          '2 custom designed posts per week',
          '1 edited vertical Reel or short video per week',
          'Caption writing & relevant hashtag research',
          'Scheduling & basic profile tidy-up',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        summary: 'Consistent growth rhythm',
        items: [
          '4 custom branded posts per week',
          '2 edited Reels / Shorts with hooks per week',
          '3 branded Story frames per week',
          'Content calendar & regular comment replies',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        summary: 'Active multi-channel momentum',
        items: [
          '5–6 custom posts per week across key platforms',
          '3 edited Reels / Shorts per week',
          'Daily comment & DM inbox management',
          'Competitor trend tracking & monthly recap',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        summary: 'Daily publishing & DM lead care',
        items: [
          'Daily posting (7+ posts/week) tailored per channel',
          '4–5 Reels / Shorts + carousel series per week',
          'Proactive DM lead qualification & handoff',
          'Creator / UGC content briefing & coordination',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        summary: 'Dedicated social creative pod',
        items: [
          'Full daily publishing across 4+ social channels',
          '6–8 edited Reels & motion graphics per week',
          '24-hour inbox care & warm lead routing',
          'Influencer outreach & bi-weekly creative reviews',
        ],
      },
    ],
  },
  {
    id: 'seo',
    name: 'Search & SEO',
    roleLabel: 'Google Rankings & Local Maps',
    tagline:
      'Clean technical fixes, buyer-intent pages, and Google Maps optimization so people searching for what you sell find you first.',
    minHours: 5,
    maxHours: 40,
    presets: [5, 10, 15, 20, 30, 40],
    icon: <Search className="w-5 h-5" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        summary: 'Core search hygiene',
        items: [
          'Keyword intent research (10–15 buyer terms)',
          '2 on-page page optimizations per week',
          'Google Business Profile weekly updates',
          'Indexing & broken-link health checks',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        summary: 'Local & content traction',
        items: [
          '4 service or product page optimizations per week',
          '1 SEO-structured blog or guide per week',
          'Local Map Pack citation fixes & review workflow',
          'Meta titles, headings & internal link cleanup',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        summary: 'Authority & ranking climb',
        items: [
          '2 SEO articles or landing pages per week',
          'Core Web Vitals speed & schema markup tuning',
          '2–3 quality backlink & PR outreach tasks/week',
          'Competitor keyword gap tracking',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        summary: 'Competitive category push',
        items: [
          '3+ long-form authority guides per week',
          'AI search (AEO & GEO) visibility structuring',
          'Active backlink & digital PR outreach',
          'Conversion rate improvements on organic pages',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        summary: 'Full organic growth team',
        items: [
          '4–5 high-intent content & location pages/week',
          'Continuous technical crawl & schema audits',
          'Dedicated digital PR & authority link building',
          'Live traffic-to-lead attribution reporting',
        ],
      },
    ],
  },
  {
    id: 'web-development',
    name: 'Website Development',
    roleLabel: 'WordPress, Wix, Shopify & Next.js',
    tagline:
      'Fast, clean pages built to convert visitors into inquiries—whether you need ongoing updates or a fresh build.',
    minHours: 5,
    maxHours: 40,
    presets: [5, 10, 15, 20, 30, 40],
    icon: <Code2 className="w-5 h-5" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        summary: 'Reliable site care & fixes',
        items: [
          'Ongoing page edits, text & image updates',
          'Mobile layout fixes & broken form repairs',
          'Plugin, security & backup maintenance',
          'Basic image compression & speed cleanup',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        summary: 'New sections & speed tuning',
        items: [
          '1–2 new landing or service sections per week',
          'Core Web Vitals & asset speed optimization',
          'Contact, booking & CRM form integrations',
          'Cross-device QA across desktop & mobile',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        summary: 'Active funnel & page building',
        items: [
          '1 complete custom landing page per week',
          'WordPress, Wix, Shopify, or Next.js feature work',
          'Analytics, pixel & event tracking setup',
          'A/B layout improvements for higher conversion',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        summary: 'Full site build & iteration',
        items: [
          '2+ custom designed & coded pages per week',
          'Custom UI interactions & responsive components',
          'Checkout, cart & lead-flow optimization',
          'Weekly staging previews & QA testing',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        summary: 'Dedicated web engineering',
        items: [
          'Full website redesigns & custom web apps',
          'API integrations, portals & dynamic CMS',
          'Continuous speed, accessibility & SEO checks',
          'Priority turnaround on launches & campaigns',
        ],
      },
    ],
  },
  {
    id: 'email-marketing',
    name: 'Email Marketing',
    roleLabel: 'Campaigns, Flows & Retention',
    tagline:
      'Thoughtful newsletters and automated welcome or cart-recovery sequences that bring past visitors and buyers back.',
    minHours: 5,
    maxHours: 40,
    presets: [5, 10, 15, 20, 30, 40],
    icon: <Mail className="w-5 h-5" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        summary: 'Weekly newsletter cadence',
        items: [
          '1 designed & written email campaign per week',
          'Subject line & preview text testing',
          'Basic list hygiene & unsubscribe cleanup',
          'Send scheduling & open/click summary',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        summary: 'Campaigns + core automations',
        items: [
          '2 targeted email campaigns per week',
          'Welcome or abandoned-cart flow setup & tuning',
          'Audience segmentation by engagement',
          'SPF, DKIM & DMARC deliverability checks',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        summary: 'Lifecycle retention engine',
        items: [
          '3 segmented email campaigns per week',
          'Multi-step welcome, nurture & win-back flows',
          'Custom Klaviyo, Mailchimp, or HubSpot templates',
          'Pop-up & lead-magnet opt-in optimization',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        summary: 'Full CRM & A/B testing',
        items: [
          '4+ tailored campaigns per week across segments',
          'Full customer lifecycle flows (post-purchase & VIP)',
          'Continuous A/B testing on copy, offers & timing',
          'Revenue-per-recipient & retention reporting',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        summary: 'Dedicated retention department',
        items: [
          'Daily segmented email & SMS calendar execution',
          'Behavioral triggers synced with store or CRM',
          'Dedicated inbox placement & domain reputation care',
          'Full-funnel retention experiments every week',
        ],
      },
    ],
  },
  {
    id: 'ads',
    name: 'Paid Ads (Google & Meta)',
    roleLabel: 'Search, Shopping & Paid Social',
    tagline:
      'Disciplined ad testing, clean tracking, and weekly creative refreshes focused on real leads and sales—not wasted clicks.',
    minHours: 5,
    maxHours: 40,
    presets: [5, 10, 15, 20, 30, 40],
    icon: <Target className="w-5 h-5" />,
    tiers: [
      {
        minHours: 5,
        maxHours: 9,
        summary: 'Focused campaign management',
        items: [
          'Campaign management on Google or Meta Ads',
          'Weekly search-term & negative keyword cleanup',
          '2 fresh ad copy or static creative variations/wk',
          'Conversion pixel & lead tracking checks',
        ],
      },
      {
        minHours: 10,
        maxHours: 14,
        summary: 'Active creative & bid testing',
        items: [
          'Google Search + Meta retargeting management',
          '4–5 new ad creatives or video hooks per week',
          'Audience & placement pruning to cut wasted spend',
          'Weekly CPA, ROAS & lead-quality check-in',
        ],
      },
      {
        minHours: 15,
        maxHours: 19,
        summary: 'Multi-channel acquisition',
        items: [
          'Google, Meta & Microsoft Ads scaling together',
          '6–8 static & short-form video ad variants/week',
          'Landing page alignment & offer testing',
          'Server-side CAPI & enhanced conversion setup',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        summary: 'High-velocity paid growth',
        items: [
          'Full-funnel prospecting, retargeting & Shopping',
          '10+ fresh ad creatives & hook variations/week',
          'Daily bid, budget & pacing optimization',
          'Dedicated funnel & creative fatigue monitoring',
        ],
      },
      {
        minHours: 30,
        maxHours: 40,
        summary: 'Dedicated media buying pod',
        items: [
          'Aggressive multi-platform scaling & testing',
          '15+ weekly ad variations (video, UGC & static)',
          'Daily creative swaps & granular ROAS tuning',
          'Custom attribution & executive weekly reporting',
        ],
      },
    ],
  },
  {
    id: '360-growth',
    name: '360° Full-Service (All Works)',
    roleLabel: 'Social + SEO + Web + Email + Ads Together',
    tagline:
      'One coordinated team handling all five channels under one roof—so your website, ads, SEO, social, and email actually reinforce each other. Starts at 15 hours/week.',
    minHours: 15,
    maxHours: 60,
    presets: [15, 20, 30, 40, 50, 60],
    isFlagship: true,
    icon: <Layers className="w-5 h-5" />,
    tiers: [
      {
        minHours: 15,
        maxHours: 19,
        summary: 'Essential 360° coordination',
        items: [
          'Social: 2 branded posts + 1 Reel & scheduling/week',
          'SEO: Keyword tracking, 2 page updates & GBP care',
          'Website: Weekly page edits, speed & form upkeep',
          'Email: 1 targeted campaign/week + list hygiene',
          'Ads: Google or Meta campaign monitoring & tweaks',
          '1 unified weekly progress summary across all 5',
        ],
      },
      {
        minHours: 20,
        maxHours: 29,
        summary: 'Balanced multi-channel growth',
        items: [
          'Social: 4 posts + 2 Reels/week & comment care',
          'SEO: 1 SEO article/week + local Map Pack growth',
          'Website: New landing sections & conversion fixes',
          'Email: 2 campaigns/week + welcome/cart flow',
          'Ads: Google + Meta retargeting & 4 creatives/week',
          'Bi-weekly strategy sync with your account lead',
        ],
      },
      {
        minHours: 30,
        maxHours: 39,
        summary: 'Full-funnel momentum',
        items: [
          'Social: 5–6 posts + 3 Reels + daily DM replies',
          'SEO: 2 SEO guides + schema & backlink outreach',
          'Website: 1 custom landing page/week + A/B tests',
          'Email: 3 segmented emails/week + lifecycle flows',
          'Ads: Multi-channel scaling + 6–8 ad variants/week',
          'Unified tracking across clicks, leads & revenue',
        ],
      },
      {
        minHours: 40,
        maxHours: 49,
        summary: 'Dedicated growth department',
        items: [
          'Social: Daily posting + 4–5 Reels & UGC briefs',
          'SEO: 3 authority guides/week + AEO/GEO structuring',
          'Website: 2+ custom pages/week & CRO sprints',
          'Email: 4 campaigns/week + full retention flows',
          'Ads: Daily bid tuning + 10+ fresh creatives/week',
          'Weekly live call & transparent KPI dashboard',
        ],
      },
      {
        minHours: 50,
        maxHours: 60,
        summary: 'All-in flagship 360° pod',
        items: [
          'Social: Daily multi-platform + 6–8 Reels & outreach',
          'SEO: 4–5 pages/week + digital PR & technical SEO',
          'Website: Full custom engineering & rapid launches',
          'Email: Daily CRM & SMS retention experiments',
          'Ads: Aggressive scaling + 15+ creatives/week',
          'Priority Slack/WhatsApp line with senior leads',
        ],
      },
    ],
  },
];

function getTierForHours(service: ServicePricingConfig, hours: number): DeliverableTier {
  return (
    service.tiers.find((tier) => hours >= tier.minHours && hours <= tier.maxHours) ??
    service.tiers[service.tiers.length - 1]
  );
}

export function PricingExperience() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES_CONFIG[0].id);
  const hourlyRate = CURRENCY_CONFIG[currency].hourlyRate;

  const [hoursByService, setHoursByService] = useState<Record<string, number>>(() =>
    Object.fromEntries(SERVICES_CONFIG.map((service) => [service.id, service.minHours]))
  );

  const updateHours = (service: ServicePricingConfig, nextHours: number) => {
    const clamped = Math.max(service.minHours, Math.min(service.maxHours, nextHours));
    setHoursByService((prev) => ({ ...prev, [service.id]: clamped }));
  };

  return (
    <main className="min-h-screen bg-[#F6F3EC] text-[#18181B]">
      {/* =====================================================================
          1. 7-DAY FREE TRIAL HERO BANNER (DEEP INK SLATE + WARM CREAM STUDIO)
          ===================================================================== */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#11151C] text-[#F9F7F2] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 18% 18%, rgba(232, 155, 76, 0.16), transparent 45%), radial-gradient(circle at 85% 75%, rgba(20, 83, 59, 0.25), transparent 50%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Clean Editorial Trial Pitch */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <p className="inline-flex items-center gap-2.5 text-xs font-sans font-semibold tracking-wide text-[#E89B4C]">
                  <span className="w-2 h-2 rounded-full bg-[#E89B4C]" />
                  7-Day Free Trial · No Credit Card Required
                </p>

                {/* Currency Switcher (USD / INR) */}
                <div
                  role="group"
                  aria-label="Select pricing currency"
                  className="inline-flex items-center rounded-full bg-white/[0.07] border border-white/15 p-1"
                >
                  {(['USD', 'INR'] as const).map((code) => {
                    const active = currency === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        aria-pressed={active}
                        className={`px-3 py-1 rounded-full text-xs font-sans font-semibold transition-all ${
                          active
                            ? 'bg-[#E89B4C] text-[#11151C]'
                            : 'text-[#C9C5BC] hover:text-white'
                        }`}
                      >
                        {CURRENCY_CONFIG[code].shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h1 className="font-display font-bold tracking-[-0.03em] text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] text-[#F9F7F2] mb-5">
                Try us free for 7 days.
                <span className="block text-[#E89B4C] mt-1">
                  Judge the work yourself.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#C9C5BC] max-w-xl leading-relaxed mb-8">
                Before you commit to any weekly plan, our team spends 7 days working on your actual business—creating real ad concepts, social posts, SEO fixes, or page improvements so you see our thinking firsthand.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E89B4C] hover:bg-[#F0AA60] text-[#11151C] font-sans font-semibold text-sm sm:text-[15px] transition-all"
                >
                  <span>Start Your 7-Day Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#weekly-calculator"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#F9F7F2]/20 hover:border-[#F9F7F2]/45 text-[#F9F7F2] font-sans font-medium text-sm sm:text-[15px] transition-colors"
                >
                  <span>Build Your Weekly Hours</span>
                </a>
              </div>
            </div>

            {/* Right Column: Humanized 7-Day Trial Timeline Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#FAF8F3] text-[#18181B] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-[#E5DFD3]">
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E5DFD3]">
                  <h2 className="font-display font-bold text-lg text-[#18181B]">
                    What happens in your 7-day trial
                  </h2>
                  <span className="px-2.5 py-1 rounded-full bg-[#0F5132]/10 text-[#0F5132] font-sans font-semibold text-xs shrink-0">
                    {formatMoney(0, currency)} upfront
                  </span>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#11151C] text-[#F9F7F2] font-sans font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <div>
                      <h3 className="font-sans font-semibold text-sm text-[#18181B]">
                        Days 1–2 · Brand &amp; Channel Audit
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed mt-0.5">
                        We review your website, competitors, and current marketing to spot the fastest wins.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#0F5132] text-[#F9F7F2] font-sans font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <div>
                      <h3 className="font-sans font-semibold text-sm text-[#18181B]">
                        Days 3–5 · Real Creative &amp; Strategy
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed mt-0.5">
                        We produce real sample posts, ad hooks, SEO edits, or page layouts tailored to you.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#E89B4C] text-[#11151C] font-sans font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <div>
                      <h3 className="font-sans font-semibold text-sm text-[#18181B]">
                        Days 6–7 · Walk-Through &amp; Your Choice
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed mt-0.5">
                        Continue at {formatMoney(hourlyRate, currency)}/hour only if you love the quality. If not, keep all ideas—zero charge.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE WEEKLY HOURS CONFIGURATOR (WARM PAPER STUDIO CANVAS)
          ===================================================================== */}
      <section
        id="weekly-calculator"
        className="py-16 sm:py-24 bg-[#F6F3EC] text-[#18181B]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Editorial Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#0F5132] mb-2.5">
                Transparent Hourly Pricing · {formatMoney(hourlyRate, currency)} / Hour
              </p>
              <h2 className="font-display font-bold tracking-[-0.025em] text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] text-[#18181B]">
                Pick a service, choose your weekly hours, and see what we deliver.
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3.5 max-w-md">
              <div
                role="group"
                aria-label="Switch pricing currency"
                className="inline-flex items-center rounded-full bg-white border border-[#DED8CE] p-1 shadow-xs"
              >
                {(['USD', 'INR'] as const).map((code) => {
                  const active = currency === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCurrency(code)}
                      aria-pressed={active}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold transition-all ${
                        active
                          ? 'bg-[#0F5132] text-white'
                          : 'text-[#57534E] hover:text-[#18181B]'
                      }`}
                    >
                      {CURRENCY_CONFIG[code].shortLabel}
                    </button>
                  );
                })}
              </div>
              <p className="font-sans text-sm sm:text-[15px] text-[#57534E] lg:text-right leading-relaxed">
                Individual services start at <strong className="text-[#18181B]">5 hours/week ({formatMoney(5 * hourlyRate, currency)}/wk)</strong>. Want everything handled together? Scroll to our <strong className="text-[#0F5132]">360° Full-Service</strong> plan starting at <strong className="text-[#18181B]">15 hours/week</strong>.
              </p>
            </div>
          </div>

          {/* Master-Detail Split: Left Service Headlines -> Right Interactive Pricing */}
          {(() => {
            const service =
              SERVICES_CONFIG.find((s) => s.id === activeServiceId) ?? SERVICES_CONFIG[0];
            const hours = hoursByService[service.id] ?? service.minHours;
            const weeklyPrice = hours * hourlyRate;
            const monthlyEstimate = weeklyPrice * 4;
            const activeTier = getTierForHours(service, hours);
            const progressPct =
              ((hours - service.minHours) / (service.maxHours - service.minHours)) * 100;
            const isFlagship = Boolean(service.isFlagship);

            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* LEFT COLUMN: All Service Headlines */}
                <div
                  role="tablist"
                  aria-label="Select a service to configure pricing"
                  className="lg:col-span-4 flex flex-col gap-2.5"
                >
                  {SERVICES_CONFIG.map((item) => {
                    const isSelected = item.id === service.id;
                    const itemHours = hoursByService[item.id] ?? item.minHours;
                    const itemWeekly = itemHours * hourlyRate;
                    const itemFlagship = Boolean(item.isFlagship);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveServiceId(item.id)}
                        className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? itemFlagship
                              ? 'bg-[#102A20] text-[#F9F7F2] border-[#1D4636] shadow-[0_14px_34px_rgba(16,42,32,0.2)]'
                              : 'bg-[#18181B] text-white border-[#18181B] shadow-[0_14px_34px_rgba(24,24,27,0.14)]'
                            : 'bg-white text-[#18181B] border-[#E4DFD5] hover:border-[#0F5132]/50 hover:bg-[#FAF8F4]'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? itemFlagship
                                  ? 'bg-[#E89B4C]/20 text-[#E89B4C]'
                                  : 'bg-[#0F5132] text-white'
                                : itemFlagship
                                ? 'bg-[#102A20]/10 text-[#102A20]'
                                : 'bg-[#F2EFE8] text-[#0F5132]'
                            }`}
                          >
                            {item.icon}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block font-display font-bold text-base sm:text-[17px] leading-snug truncate ${
                                isSelected ? 'text-white' : 'text-[#18181B]'
                              }`}
                            >
                              {item.name}
                            </span>
                            <span
                              className={`block text-xs font-sans truncate mt-0.5 ${
                                isSelected ? 'text-[#C8DCD3]' : 'text-[#78716C]'
                              }`}
                            >
                              {item.minHours}h/wk min · {formatMoney(itemWeekly, currency)}/wk
                            </span>
                          </div>
                        </div>

                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isSelected ? 'translate-x-0.5 text-[#E89B4C]' : 'text-[#A8A29E]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* RIGHT COLUMN: Active Service Interactive Pricing & Deliverables */}
                <article
                  id={`pricing-${service.id}`}
                  role="tabpanel"
                  className={`lg:col-span-8 rounded-2xl overflow-hidden border transition-all ${
                    isFlagship
                      ? 'bg-[#102A20] text-[#F9F7F2] border-[#1D4636] shadow-[0_24px_60px_rgba(16,42,32,0.22)]'
                      : 'bg-white text-[#18181B] border-[#E4DFD5] shadow-[0_14px_40px_rgba(24,24,27,0.06)]'
                  }`}
                >
                  {/* Top Header + Live Weekly Price */}
                  <div
                    className={`p-6 sm:p-8 border-b flex flex-col sm:flex-row sm:items-start justify-between gap-5 ${
                      isFlagship
                        ? 'bg-[#0C2119] border-white/10'
                        : 'bg-[#FAF8F4] border-[#E8E3DA]'
                    }`}
                  >
                    <div className="max-w-lg">
                      <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-sans font-semibold ${
                            isFlagship
                              ? 'bg-[#E89B4C]/15 text-[#E89B4C]'
                              : 'bg-[#0F5132]/10 text-[#0F5132]'
                          }`}
                        >
                          {formatMoney(hourlyRate, currency)} / hr
                        </span>
                        <span
                          className={`text-xs font-sans font-medium ${
                            isFlagship ? 'text-[#B5CFC3]' : 'text-[#6B665E]'
                          }`}
                        >
                          {service.roleLabel}
                        </span>
                      </div>

                      <h3
                        className={`font-display font-bold text-2xl sm:text-3xl tracking-tight mb-2 ${
                          isFlagship ? 'text-[#F9F7F2]' : 'text-[#18181B]'
                        }`}
                      >
                        {service.name}
                      </h3>
                      <p
                        className={`font-sans text-sm leading-relaxed ${
                          isFlagship ? 'text-[#C8DCD3]' : 'text-[#57534E]'
                        }`}
                      >
                        {service.tagline}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className="flex items-baseline sm:justify-end gap-1.5">
                        <span
                          className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${
                            isFlagship ? 'text-[#E89B4C]' : 'text-[#18181B]'
                          }`}
                        >
                          {formatMoney(weeklyPrice, currency)}
                        </span>
                        <span
                          className={`text-sm font-sans ${
                            isFlagship ? 'text-[#C8DCD3]' : 'text-[#57534E]'
                          }`}
                        >
                          / week
                        </span>
                      </div>
                      <p
                        className={`text-xs font-sans mt-1 ${
                          isFlagship ? 'text-[#A6C2B5]' : 'text-[#78716C]'
                        }`}
                      >
                        {formatMoney(hourlyRate, currency)}/hr × {hours} hrs · approx.{' '}
                        {formatMoney(monthlyEstimate, currency)}/month
                      </p>
                    </div>
                  </div>

                  {/* Interactive Hours Control Bar */}
                  <div
                    className={`p-6 sm:p-8 border-b space-y-4 ${
                      isFlagship ? 'border-white/10' : 'border-[#ECE7DE]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label
                        htmlFor={`slider-${service.id}`}
                        className={`text-xs font-sans font-semibold uppercase tracking-wider ${
                          isFlagship ? 'text-[#D6E6DF]' : 'text-[#44403C]'
                        }`}
                      >
                        Choose Weekly Hours ({service.minHours}h min – {service.maxHours}h max)
                      </label>

                      <div
                        className={`inline-flex items-center gap-1.5 rounded-full p-1 border ${
                          isFlagship
                            ? 'bg-[#153528] border-white/15'
                            : 'bg-[#FAF8F4] border-[#DED8CE]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => updateHours(service, hours - 1)}
                          disabled={hours <= service.minHours}
                          aria-label={`Decrease ${service.name} weekly hours`}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:opacity-35 ${
                            isFlagship
                              ? 'hover:bg-white/10 text-[#F9F7F2]'
                              : 'hover:bg-white text-[#18181B]'
                          }`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span
                          className={`min-w-[74px] text-center font-display font-bold text-sm ${
                            isFlagship ? 'text-[#E89B4C]' : 'text-[#0F5132]'
                          }`}
                        >
                          {hours} hrs/wk
                        </span>
                        <button
                          type="button"
                          onClick={() => updateHours(service, hours + 1)}
                          disabled={hours >= service.maxHours}
                          aria-label={`Increase ${service.name} weekly hours`}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:opacity-35 ${
                            isFlagship
                              ? 'hover:bg-white/10 text-[#F9F7F2]'
                              : 'hover:bg-white text-[#18181B]'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <input
                        id={`slider-${service.id}`}
                        type="range"
                        min={service.minHours}
                        max={service.maxHours}
                        step={1}
                        value={hours}
                        onChange={(e) => updateHours(service, Number(e.target.value))}
                        aria-label={`${service.name} weekly hours slider`}
                        className={`w-full h-2 rounded-full appearance-none cursor-pointer ${
                          isFlagship ? 'accent-[#E89B4C]' : 'accent-[#0F5132]'
                        }`}
                        style={{
                          background: isFlagship
                            ? `linear-gradient(to right, #E89B4C 0%, #E89B4C ${progressPct}%, rgba(255,255,255,0.16) ${progressPct}%, rgba(255,255,255,0.16) 100%)`
                            : `linear-gradient(to right, #0F5132 0%, #0F5132 ${progressPct}%, #E2DDD3 ${progressPct}%, #E2DDD3 100%)`,
                        }}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {service.presets.map((preset) => {
                            const active = hours === preset;
                            return (
                              <button
                                key={preset}
                                type="button"
                                onClick={() => updateHours(service, preset)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all border ${
                                  active
                                    ? isFlagship
                                      ? 'bg-[#E89B4C] text-[#11151C] border-[#E89B4C]'
                                      : 'bg-[#0F5132] text-white border-[#0F5132]'
                                    : isFlagship
                                    ? 'bg-[#153528] text-[#D2E4DB] border-white/15 hover:border-white/35'
                                    : 'bg-[#FAF8F4] text-[#57534E] border-[#DED8CE] hover:border-[#0F5132] hover:text-[#18181B]'
                                }`}
                              >
                                {preset}h
                              </button>
                            );
                          })}
                        </div>
                        <span
                          className={`text-xs font-sans font-semibold ${
                            isFlagship ? 'text-[#E89B4C]' : 'text-[#0F5132]'
                          }`}
                        >
                          {activeTier.summary}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Deliverables & CTA */}
                  <div className="p-6 sm:p-8 space-y-6">
                    <p
                      className={`text-sm font-sans ${
                        isFlagship ? 'text-[#D0E2DA]' : 'text-[#57534E]'
                      }`}
                    >
                      What we deliver in{' '}
                      <strong className={isFlagship ? 'text-white' : 'text-[#18181B]'}>
                        {hours} hours / week
                      </strong>
                      :
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {activeTier.items.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 rounded-xl p-3.5 text-xs sm:text-[13.5px] leading-snug border ${
                            isFlagship
                              ? 'bg-[#153528]/70 border-white/10 text-[#F3F0E8]'
                              : 'bg-[#FAF8F4] border-[#ECE7DE] text-[#27272A]'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isFlagship
                                ? 'bg-[#E89B4C]/20 text-[#E89B4C]'
                                : 'bg-[#0F5132]/12 text-[#0F5132]'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span
                        className={`text-xs font-sans ${
                          isFlagship ? 'text-[#B5CFC3]' : 'text-[#78716C]'
                        }`}
                      >
                        Starts with your 7-day free trial. Pause or adjust hours anytime.
                      </span>

                      <Link
                        href="/contact"
                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-sans font-semibold text-xs sm:text-sm transition-all shrink-0 ${
                          isFlagship
                            ? 'bg-[#E89B4C] hover:bg-[#F0AA60] text-[#11151C]'
                            : 'bg-[#18181B] hover:bg-[#0F5132] text-white'
                        }`}
                      >
                        <span>Start 7-Day Free Trial ({hours}h/wk)</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })()}
        </div>
      </section>

      {/* =====================================================================
          3. RECOMMENDED PRICING ARCHITECTURE (3 ENGAGEMENT MODELS)
          ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#FAF8F4] text-[#18181B] border-t border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#0F5132] mb-2.5">
              Engagement Models
            </p>
            <h2 className="font-display font-bold tracking-[-0.025em] text-3xl sm:text-4xl leading-[1.1] text-[#18181B] mb-3">
              Recommended pricing architecture
            </h2>
            <p className="font-sans text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              Prefer a structured engagement model over hourly blocks? Choose the stage that matches where your business is today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 01. Brand Starter */}
            <div className="rounded-2xl bg-white border border-[#E4DFD5] p-7 flex flex-col justify-between gap-6 shadow-[0_8px_28px_rgba(24,24,27,0.04)]">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F2EFE8] text-[#44403C] font-sans font-semibold text-xs mb-4">
                  Project-based pricing
                </span>
                <h3 className="font-display font-bold text-xl text-[#18181B] mb-1.5">
                  01. Brand Starter
                </h3>
                <p className="font-sans text-sm text-[#57534E] mb-5">
                  For businesses establishing their digital presence.
                </p>
                <ul className="space-y-2.5 pt-4 border-t border-[#ECE7DE]">
                  {[
                    'Brand and digital audit',
                    'Website or landing page',
                    'Basic SEO setup',
                    'Social media foundation',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-[#27272A]"
                    >
                      <Check className="w-4 h-4 text-[#0F5132] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FAF8F4] hover:bg-[#0F5132] text-[#18181B] hover:text-white border border-[#DED8CE] font-sans font-semibold text-xs sm:text-sm transition-colors"
              >
                <span>Request Starter Scope</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 02. Growth Partnership */}
            <div className="rounded-2xl bg-white border-2 border-[#0F5132]/30 p-7 flex flex-col justify-between gap-6 shadow-[0_14px_36px_rgba(15,81,50,0.08)]">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#0F5132]/12 text-[#0F5132] font-sans font-semibold text-xs mb-4">
                  Monthly retainer
                </span>
                <h3 className="font-display font-bold text-xl text-[#18181B] mb-1.5">
                  02. Growth Partnership
                </h3>
                <p className="font-sans text-sm text-[#57534E] mb-5">
                  For businesses seeking consistent marketing.
                </p>
                <ul className="space-y-2.5 pt-4 border-t border-[#ECE7DE]">
                  {[
                    'Monthly marketing strategy',
                    'SEO or social media management',
                    'Content and creative support',
                    'Performance reporting',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-[#27272A]"
                    >
                      <Check className="w-4 h-4 text-[#0F5132] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0F5132] hover:bg-[#146C43] text-white font-sans font-semibold text-xs sm:text-sm transition-colors"
              >
                <span>Start Growth Partnership</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 03. Performance & Scale */}
            <div className="rounded-2xl bg-[#102A20] text-[#F9F7F2] border border-[#1D4636] p-7 flex flex-col justify-between gap-6 shadow-[0_18px_44px_rgba(16,42,32,0.18)]">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#E89B4C]/20 text-[#E89B4C] font-sans font-semibold text-xs mb-4">
                  Full-scale operations
                </span>
                <h3 className="font-display font-bold text-xl text-[#F9F7F2] mb-1.5">
                  03. Performance &amp; Scale
                </h3>
                <p className="font-sans text-sm text-[#C8DCD3] mb-5">
                  For businesses ready to expand acquisition and marketing operations.
                </p>
                <ul className="space-y-2.5 pt-4 border-t border-white/10">
                  {[
                    'Paid advertising management',
                    'Conversion optimization',
                    'Marketing automation',
                    'Advanced reporting',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-[#F3F0E8]"
                    >
                      <Check className="w-4 h-4 text-[#E89B4C] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E89B4C] hover:bg-[#F0AA60] text-[#11151C] font-sans font-semibold text-xs sm:text-sm transition-colors"
              >
                <span>Plan Scale Operations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
