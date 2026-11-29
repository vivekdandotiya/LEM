'use client';

import React from 'react';

interface PlatformItem {
  id: string;
  name: string;
  tag: string;
}

const PLATFORMS: PlatformItem[] = [
  { id: 'google-ads', name: 'Google Ads', tag: 'Search & Shopping' },
  { id: 'meta-ads', name: 'Meta Business', tag: 'Facebook & Instagram' },
  { id: 'google-maps', name: 'Google Maps', tag: 'Local 3-Pack SEO' },
  { id: 'ga4', name: 'Google Analytics', tag: 'Live Attribution' },
  { id: 'nextjs', name: 'Next.js', tag: 'Web Engineering' },
  { id: 'shopify', name: 'Shopify', tag: 'Storefronts' },
  { id: 'klaviyo', name: 'Klaviyo', tag: 'Email Automation' },
  { id: 'wordpress', name: 'WordPress', tag: 'CMS & SEO' },
];

export function BrandPartnerMarquee() {
  const marqueeList = [...PLATFORMS, ...PLATFORMS];

  return (
    <section className="py-10 sm:py-12 bg-[#FFFFFF] text-[#0B0B0B] select-none border-y border-black/[0.08] overflow-hidden relative">
      {/* Subtle White-Canvas Architectural Micro-Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, rgba(11, 11, 11, 0.1) 1px, transparent 1.2px)',
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 text-center mb-6 sm:mb-7">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="w-1.5 h-1.5 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
          <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.22em] text-[#52525B]">
            BUILT ON REAL PLATFORMS
          </p>
        </div>
        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#0B0B0B] tracking-tight">
          Transparent tools &amp; channels you{' '}
          <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-md">
            100% own.
          </span>
        </h2>
      </div>

      <div className="relative z-10 w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent z-10" />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center">
          {marqueeList.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="mx-3 sm:mx-4 shrink-0 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F4F4F5] border border-black/10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#8CE000]" aria-hidden="true" />
              <span className="font-display font-bold text-xs sm:text-sm text-[#0B0B0B] tracking-tight">
                {item.name}
              </span>
              <span className="text-[10px] font-mono text-[#52525B] hidden sm:inline">
                · {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
