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
  location: string;
  category: Exclude<CategoryFilter, 'All'>;
  metric: string;
  metricLabel: string;
  before: string;
  after: string;
  summary: string;
  image: string;
  href: string;
}

const CASE_STUDIES: CaseStudyCard[] = [
  {
    id: 'quollhill',
    client: 'Quollhill Commercial Plumbing',
    location: 'Sydney, AU',
    category: 'SEO',
    metric: '+342%',
    metricLabel: 'Inbound Calls',
    before: 'Rank #11 · 9 calls/mo',
    after: '#1 Map Pack · 84 calls/mo',
    summary: 'Captured #1 Google Maps dominance across 12 commercial postcodes in 90 days.',
    image: '/images/subservices/seo/local-seo-after.jpg',
    href: '/services/seo/local-seo',
  },
  {
    id: 'stridefit',
    client: 'StrideFit Athletic',
    location: 'Melbourne, AU',
    category: 'Paid Ads',
    metric: '4.8x',
    metricLabel: 'Blended ROAS',
    before: '$138 CPA · High Fatigue',
    after: '$42 CPA · $1.4M Scaled',
    summary: 'Rebuilt Meta & Google acquisition around weekly creator hooks and clean CAPI tracking.',
    image: '/images/hero/hero-04-stridefit-runner-4x5.webp',
    href: '/services/ppc/campaign-strategy',
  },
  {
    id: 'novawatch',
    client: 'NovaWatch Co.',
    location: 'London, UK',
    category: 'Web & CRO',
    metric: '+145%',
    metricLabel: 'Checkout Conversion',
    before: '4.9s Load · 0.9% Conv',
    after: '0.4s Edge · 3.8% Conv',
    summary: 'Replaced a sluggish storefront with a sub-second Next.js 15 flagship engineered to sell.',
    image: '/images/subservices/web/nextjs-apps-after.jpg',
    href: '/services/web-development/nextjs-15-applications',
  },
  {
    id: 'harbour-health',
    client: 'Harbour Allied Health',
    location: 'Brisbane, AU',
    category: 'SEO',
    metric: '+215%',
    metricLabel: 'Booked Appointments',
    before: 'Page 3 · Empty Slots',
    after: '96% Weekly Capacity',
    summary: 'Restructured high-intent treatment pages so local patients book directly from search.',
    image: '/images/subservices/seo/on-page-seo-after.jpg',
    href: '/services/seo/on-page-seo',
  },
  {
    id: 'ember-roasters',
    client: 'Ember Roasters',
    location: 'Melbourne, AU',
    category: 'Social & Email',
    metric: '+420%',
    metricLabel: 'Organic Reach',
    before: 'Sporadic Posts',
    after: '3.4x Direct Orders',
    summary: 'Built a monthly vertical Reels system that turned casual viewers into loyal buyers.',
    image: '/images/hero/hero-07-ember-roasters-coffee-4x5.webp',
    href: '/services/social-media/content-planning-adaptation',
  },
  {
    id: 'lumina-home',
    client: 'Lumina Home Living',
    location: 'Sydney, AU',
    category: 'Social & Email',
    metric: '34%',
    metricLabel: 'Automated Revenue',
    before: '0% Cart Recovery',
    after: '$22k/mo Email Flows',
    summary: 'Deployed automated welcome, browse, and cart recovery flows generating daily autopilot sales.',
    image: '/images/subservices/email/automated-flows-after.jpg',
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
                SELECTED CLIENT WINS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#0B0B0B] tracking-tight leading-[1.08]">
              Simple metrics.{' '}
              <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                Real ROI.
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

        {/* Clean High-Contrast Case Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {visibleCases.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group rounded-[22px] bg-[#141414] border border-black/15 hover:border-[#C8FF32]/65 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_38px_rgba(0,0,0,0.14)]"
            >
              {/* Visual Header */}
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0B]">
                  <Image
                    src={item.image}
                    alt={`${item.client} campaign result`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/25 to-transparent" />

                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-2.5 py-1 rounded-full bg-[#050505]/85 backdrop-blur-md border border-white/15 text-[10px] font-grotesk font-bold uppercase tracking-wider text-[#C8FF32]">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#C8FF32] leading-none tracking-tight">
                        {item.metric}
                      </div>
                      <div className="text-[11px] font-mono text-white/85 mt-1">
                        {item.metricLabel}
                      </div>
                    </div>

                    <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#C8FF32] group-hover:text-[#050505] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Short Content Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#C8FF32] transition-colors">
                      {item.client}
                    </h3>
                    <span className="text-[11px] font-mono text-[#777777] shrink-0">
                      {item.location}
                    </span>
                  </div>

                  <p className="text-sm font-sans text-[#A1A1A1] leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Minimal Before -> After Bar */}
              <div className="px-6 pb-6 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-rose-300/90 truncate">{item.before}</span>
                <span className="text-[#777777] shrink-0">→</span>
                <span className="text-[#C8FF32] font-semibold inline-flex items-center gap-1 truncate">
                  <TrendingUp className="w-3 h-3 shrink-0" />
                  <span>{item.after}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
