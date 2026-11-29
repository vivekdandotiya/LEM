'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { WhiteDotPattern } from '@/components/ui/WhiteDotPattern';

type CategoryFilter = 'All' | 'SEO' | 'Paid Ads' | 'Web & CRO' | 'Social & Email';

interface CaseStudyCard {
  id: string;
  client: string;
  industry: string;
  location: string;
  category: Exclude<CategoryFilter, 'All'>;
  metric: string;
  metricLabel: string;
  before: string;
  after: string;
  timeframe: string;
  summary: string;
  image: string;
  href: string;
}

const CASE_STUDIES: CaseStudyCard[] = [
  {
    id: 'quollhill',
    client: 'Quollhill Commercial Plumbing',
    industry: 'Home & Trade Services',
    location: 'Sydney, AU',
    category: 'SEO',
    metric: '+342%',
    metricLabel: 'Inbound Calls',
    before: 'Rank #11 · 9 calls/mo',
    after: '#1 Map Pack · 84 calls/mo',
    timeframe: '90 Days',
    summary:
      'Rebuilt their Google Business Profile, local service pages, and customer review flow to rank #1 across 12 suburbs.',
    image: '/images/hero/hero-11-swiftfix-tools-4x5.webp',
    href: '/services/seo/local-seo',
  },
  {
    id: 'stridefit',
    client: 'StrideFit Athletic',
    industry: 'Sportswear E-Commerce',
    location: 'Melbourne, AU',
    category: 'Paid Ads',
    metric: '4.8x',
    metricLabel: 'Blended ROAS',
    before: '$138 Cost/Order',
    after: '$42 Cost/Order',
    timeframe: '4 Months',
    summary:
      'Replaced stale ads with weekly creator-style video hooks and fixed conversion tracking across Meta and Google Ads.',
    image: '/images/hero/hero-04-stridefit-runner-4x5.webp',
    href: '/services/ppc/campaign-strategy',
  },
  {
    id: 'novawatch',
    client: 'NovaWatch Co.',
    industry: 'Direct-to-Consumer Accessories',
    location: 'London, UK',
    category: 'Web & CRO',
    metric: '+145%',
    metricLabel: 'Checkout Conversion',
    before: '4.9s Load · 0.9% Conv.',
    after: '0.4s Load · 3.8% Conv.',
    timeframe: '6 Weeks',
    summary:
      'Rebuilt their slow online store on Next.js with instant mobile page loads and a streamlined one-page checkout.',
    image: '/images/services/web-development/web-design.webp',
    href: '/services/web-development/nextjs-react-applications',
  },
  {
    id: 'harbour-health',
    client: 'Harbour Allied Health',
    industry: 'Healthcare Clinic',
    location: 'Brisbane, AU',
    category: 'SEO',
    metric: '+215%',
    metricLabel: 'Booked Appointments',
    before: 'Page 3 Rankings',
    after: '96% Weekly Capacity',
    timeframe: '4 Months',
    summary:
      'Simplified treatment pages around real patient searches so local visitors book appointments directly online.',
    image: '/images/hero/hero-12-brightline-dental-clinic-4x5.webp',
    href: '/services/seo/on-page-seo',
  },
  {
    id: 'ember-roasters',
    client: 'Ember Roasters',
    industry: 'Specialty Coffee',
    location: 'Melbourne, AU',
    category: 'Social & Email',
    metric: '+420%',
    metricLabel: 'Organic Reach',
    before: 'Sporadic Posting',
    after: '3.4x Direct Orders',
    timeframe: '90 Days',
    summary:
      'Built a consistent short-form video calendar and community reply workflow that turned followers into repeat buyers.',
    image: '/images/hero/hero-07-ember-roasters-coffee-4x5.webp',
    href: '/services/social-media/content-planning-platform-adaptation',
  },
  {
    id: 'lumina-home',
    client: 'Lumina Home Living',
    industry: 'Home & Interior Goods',
    location: 'Sydney, AU',
    category: 'Social & Email',
    metric: '34%',
    metricLabel: 'Automated Email Revenue',
    before: 'No Follow-Up Flows',
    after: '$22k/mo Autopilot',
    timeframe: '45 Days',
    summary:
      'Launched welcome, browse-abandonment, and cart recovery email sequences that generate sales automatically every day.',
    image: '/images/hero/hero-15-form-fern-livingroom-4x5.webp',
    href: '/services/email-marketing/automated-email-flows',
  },
];

const FILTERS: CategoryFilter[] = ['All', 'SEO', 'Paid Ads', 'Web & CRO', 'Social & Email'];

export function CaseStudiesShowcase() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');

  const visibleCases =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="case-studies"
      className="relative py-20 sm:py-28 bg-[#FFFFFF] text-[#0B0B0B] border-b border-black/[0.08] overflow-hidden select-none"
    >
      <WhiteDotPattern />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Clean Header + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
              <span className="text-xs font-grotesk font-bold uppercase tracking-[0.2em] text-[#52525B]">
                CLIENT CASE STUDIES
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0B0B0B] tracking-tight leading-[1.08]">
              Real businesses.{' '}
              <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                Real results.
              </span>
            </h2>
          </div>

          {/* Minimal Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const isSelected = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs font-grotesk font-bold uppercase tracking-wider transition-all border ${
                    isSelected
                      ? 'bg-[#0B0B0B] text-[#C8FF32] border-[#0B0B0B] shadow-md'
                      : 'bg-[#F4F4F5] text-[#52525B] border-black/10 hover:text-[#0B0B0B] hover:border-black/25'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Authentic Editorial Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {visibleCases.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group rounded-[20px] bg-[#141414] border border-black/15 hover:border-[#C8FF32]/65 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_38px_rgba(0,0,0,0.14)]"
            >
              <div>
                {/* Clean Uncluttered Editorial Photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0B]">
                  <Image
                    src={item.image}
                    alt={`${item.client} — ${item.industry}`}
                    fill
                    loading="eager"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#050505]/85 backdrop-blur-md border border-white/15 text-[10px] font-grotesk font-bold uppercase tracking-wider text-[#C8FF32]">
                      {item.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#050505]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/90">
                      {item.timeframe}
                    </span>
                  </div>
                </div>

                {/* Structured Case Study Content */}
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#777777] mb-1.5">
                    <span>{item.industry}</span>
                    <span>{item.location}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#C8FF32] transition-colors mb-3">
                    {item.client}
                  </h3>

                  {/* Key Outcome Metric */}
                  <div className="flex items-baseline gap-2.5 mb-3 pb-3 border-b border-white/[0.08]">
                    <span className="font-display font-extrabold text-3xl text-[#C8FF32] tracking-tight">
                      {item.metric}
                    </span>
                    <span className="text-xs font-sans font-medium text-[#D4D4D4]">
                      {item.metricLabel}
                    </span>
                  </div>

                  <p className="text-sm font-sans text-[#A1A1A1] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Clean Non-Truncated Before / After Comparison + Link */}
              <div className="px-6 pb-6 pt-2 space-y-4">
                <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#0B0B0B] border border-white/[0.07] p-3 text-[11px] font-mono">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-[#777777] mb-0.5">
                      Before
                    </span>
                    <span className="text-rose-300/90 leading-snug block">{item.before}</span>
                  </div>
                  <div className="border-l border-white/[0.08] pl-2.5">
                    <span className="block text-[9px] uppercase tracking-wider text-[#777777] mb-0.5">
                      After
                    </span>
                    <span className="text-[#C8FF32] font-semibold leading-snug inline-flex items-start gap-1">
                      <TrendingUp className="w-3 h-3 shrink-0 mt-0.5" />
                      <span>{item.after}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-sans font-semibold text-white group-hover:text-[#C8FF32] transition-colors">
                  <span>View Related Service</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
