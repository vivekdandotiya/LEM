'use client';

import React from 'react';

interface BrandItem {
  id: string;
  name: string;
  render: React.ReactNode;
}

const BRANDS: BrandItem[] = [
  {
    id: 'alderbrook',
    name: 'Alderbrook Homes',
    render: (
      <div className="flex items-center gap-2 select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <span className="w-2 h-2 rotate-45 bg-[#8CE000] shrink-0" aria-hidden="true" />
        <span className="font-display font-bold text-base sm:text-lg tracking-[0.12em] uppercase leading-none">
          ALDERBROOK
        </span>
      </div>
    ),
  },
  {
    id: 'northgate',
    name: 'Northgate Dental',
    render: (
      <div className="flex items-center gap-1.5 select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <span className="font-sans font-extrabold text-base sm:text-lg tracking-tight leading-none">
          Northgate
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#52525B] mt-0.5">
          CLINIC
        </span>
      </div>
    ),
  },
  {
    id: 'harbour-co',
    name: 'Harbour & Co.',
    render: (
      <div className="flex items-center select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <span className="font-serif italic font-semibold text-lg sm:text-xl tracking-tight leading-none">
          Harbour &amp; Co.
        </span>
      </div>
    ),
  },
  {
    id: 'peakform',
    name: 'Peakform Athletic',
    render: (
      <div className="flex items-center gap-2 select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <svg className="w-4 h-4 shrink-0 text-[#0B0B0B]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 18L12 5L20 18H15.5L12 12L8.5 18H4Z" fill="currentColor" />
          <circle cx="12" cy="17.5" r="2" fill="#8CE000" />
        </svg>
        <span className="font-display font-extrabold italic text-base sm:text-lg tracking-tight uppercase leading-none">
          PEAKFORM
        </span>
      </div>
    ),
  },
  {
    id: 'sunnyside',
    name: 'Sunnyside Roasters',
    render: (
      <div className="flex items-center gap-2 select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <span className="font-sans font-semibold text-sm sm:text-base tracking-[0.22em] uppercase leading-none">
          SUNNYSIDE
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#8CE000]" aria-hidden="true" />
      </div>
    ),
  },
  {
    id: 'veloce-studio',
    name: 'Veloce Studio',
    render: (
      <div className="flex items-center gap-1.5 select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <span className="font-display font-black text-base sm:text-lg tracking-[-0.03em] leading-none">
          VELOCE
        </span>
        <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] px-1.5 py-0.5 rounded bg-[#0B0B0B] text-[#C8FF32]">
          STUDIO
        </span>
      </div>
    ),
  },
  {
    id: 'kensington-care',
    name: 'Kensington Care',
    render: (
      <div className="flex items-center gap-2 select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <span className="w-3.5 h-3.5 rounded-full border-2 border-[#0B0B0B] flex items-center justify-center shrink-0" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8CE000]" />
        </span>
        <span className="font-display font-bold text-sm sm:text-base tracking-[0.14em] uppercase leading-none">
          KENSINGTON
        </span>
      </div>
    ),
  },
  {
    id: 'brighton-legal',
    name: 'Brighton Legal',
    render: (
      <div className="flex items-center gap-1.5 select-none text-[#0B0B0B]/80 hover:text-[#0B0B0B] transition-colors">
        <span className="font-serif font-bold text-base sm:text-lg tracking-tight leading-none">
          Brighton
        </span>
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#52525B] mt-0.5">
          PARTNERS
        </span>
      </div>
    ),
  },
];

export function BrandPartnerMarquee() {
  const marqueeList = [...BRANDS, ...BRANDS];

  return (
    <section className="py-12 sm:py-16 bg-[#FFFFFF] text-[#0B0B0B] select-none border-y border-black/[0.08] overflow-hidden relative">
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

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 mb-2.5">
          <span className="w-1.5 h-1.5 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
          <p className="font-grotesk text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#52525B]">
            TRUSTED BY GROWING BRANDS
          </p>
        </div>
        <h2 className="font-display font-extrabold text-xl sm:text-3xl text-[#0B0B0B] tracking-[-0.025em] leading-[1.2] max-w-2xl mx-auto">
          Partnering with ambitious businesses that demand{' '}
          <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
            measurable growth.
          </span>
        </h2>
      </div>

      <div className="relative z-10 w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-36 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-36 bg-gradient-to-l from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent z-10" />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center">
          {marqueeList.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="mx-6 sm:mx-10 shrink-0 py-1.5"
              title={brand.name}
            >
              {brand.render}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
