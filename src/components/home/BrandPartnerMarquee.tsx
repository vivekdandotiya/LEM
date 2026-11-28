'use client';

import React from 'react';

interface BrandItem {
  id: string;
  name: string;
  render: React.ReactNode;
}

const BRANDS: BrandItem[] = [
  {
    id: 'verve-social',
    name: 'Verve Social',
    render: (
      <div className="flex items-center gap-2 select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <span className="font-serif italic font-bold text-2xl tracking-tight leading-none">
          Verve
        </span>
        <span className="font-sans font-bold text-[10px] tracking-[0.22em] uppercase leading-none px-1.5 py-1 rounded bg-[#0B0B0B] text-[#C8FF32]">
          SOCIAL
        </span>
      </div>
    ),
  },
  {
    id: 'oakridge-living',
    name: 'Oakridge Living',
    render: (
      <div className="flex items-center gap-2.5 select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <span className="w-8 h-8 rounded-lg bg-[#0B0B0B] flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-[#C8FF32]" viewBox="0 0 36 36" fill="none">
            <path d="M18 32V20M18 20C18 16 14 14 11 12M18 19C18 15 22 13 25 11" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="18" cy="9" r="3" fill="currentColor" />
            <circle cx="11" cy="12" r="2.5" fill="currentColor" opacity="0.8" />
            <circle cx="25" cy="11" r="2.5" fill="currentColor" opacity="0.8" />
          </svg>
        </span>
        <div className="flex flex-col text-left">
          <span className="font-display font-bold text-sm tracking-[0.16em] uppercase leading-tight">
            OAKRIDGE
          </span>
          <span className="text-[8px] font-sans tracking-[0.22em] text-[#52525B] uppercase">
            LIVING &amp; CARE
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'nordik',
    name: 'NØRDIK',
    render: (
      <div className="flex items-center select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <svg viewBox="0 0 134 26" className="h-5 sm:h-6 w-auto" fill="currentColor">
          <path d="M 2 24 V 4 H 6.5 L 18 19 V 4 H 22.5 V 24 H 18 L 6.5 9 V 24 H 2 Z" />
          <circle cx="38" cy="14" r="9.5" fill="none" stroke="currentColor" strokeWidth="3.6" />
          <line x1="26" y1="26" x2="50" y2="2" stroke="#85B800" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 56 24 V 4 H 66 C 71.5 4 74.5 6.5 74.5 10.5 C 74.5 13.5 72.5 15.5 69 16.5 L 75.5 24 H 70 L 64 17 H 60.5 V 24 H 56 Z M 60.5 13 H 65.5 C 68 13 69.5 12 69.5 10.5 C 69.5 9 68 8 65.5 8 H 60.5 V 13 Z" />
          <path d="M 81 24 V 4 H 89 C 95.5 4 100 8 100 14 C 100 20 95.5 24 89 24 H 81 Z M 85.5 20 H 89 C 93 20 95.5 17.5 95.5 14 C 95.5 10.5 93 8 89 8 H 85.5 V 20 Z" />
          <path d="M 106 4 H 110.5 V 24 H 106 Z" />
          <path d="M 117 24 V 4 H 121.5 V 13 L 129 4 H 134.5 L 126 14 L 135 24 H 129 L 121.5 15.5 V 24 H 117 Z" />
        </svg>
      </div>
    ),
  },
  {
    id: 'strata-athletic',
    name: 'STRATA',
    render: (
      <div className="flex items-center gap-2 select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <span className="font-display font-extrabold italic text-xl tracking-tighter uppercase">
          STRATA
        </span>
        <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none">
          <ellipse cx="16" cy="16" rx="12" ry="7" transform="rotate(-25 16 16)" stroke="currentColor" strokeWidth="2.8" />
          <circle cx="16" cy="16" r="4.2" fill="#C8FF32" stroke="#0B0B0B" strokeWidth="1.2" />
        </svg>
      </div>
    ),
  },
  {
    id: 'lumina-acoustics',
    name: 'Lumina Acoustics',
    render: (
      <div className="flex items-center gap-2.5 select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <svg className="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />
          <circle cx="16" cy="16" r="8" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="16" r="3.5" fill="#C8FF32" stroke="#0B0B0B" strokeWidth="1.2" />
        </svg>
        <div className="flex flex-col text-left">
          <span className="font-sans font-semibold text-sm tracking-[0.26em] uppercase leading-none">
            LUMINA
          </span>
          <span className="text-[7.5px] font-sans tracking-[0.2em] text-[#52525B] uppercase mt-1">
            ACOUSTICS
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'mallee-fold',
    name: 'Mallee Fold',
    render: (
      <div className="flex items-center gap-2.5 select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <span className="w-8 h-8 rounded-lg bg-[#0B0B0B] flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-white" viewBox="0 0 32 32" fill="none">
            <path d="M6 24 L16 7 L26 24 L16 19 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <line x1="16" y1="7" x2="16" y2="19" stroke="#C8FF32" strokeWidth="2.2" />
          </svg>
        </span>
        <div className="flex flex-col text-left">
          <span className="font-sans font-bold text-sm tracking-[0.14em] uppercase leading-none">
            MALLEE FOLD
          </span>
          <span className="text-[7.5px] font-sans tracking-[0.22em] text-[#52525B] uppercase mt-1">
            ARCHITECTURE
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'kestrel-dynamics',
    name: 'Kestrel Dynamics',
    render: (
      <div className="flex items-center gap-2.5 select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <svg className="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none">
          <path d="M4 22 L16 6 L28 22 L22 22 L16 13 L10 22 Z" fill="currentColor" />
          <path d="M16 16 L22 25 L10 25 Z" fill="#C8FF32" stroke="#0B0B0B" strokeWidth="1" />
        </svg>
        <div className="flex flex-col text-left">
          <span className="font-display font-extrabold text-[15px] tracking-tight leading-none">
            KESTREL
          </span>
          <span className="text-[8px] font-mono text-[#52525B] tracking-[0.2em] uppercase mt-0.5">
            DYNAMICS
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'halcyon-capital',
    name: 'Halcyon Capital',
    render: (
      <div className="flex items-center gap-2.5 select-none text-[#0B0B0B]/85 hover:text-[#0B0B0B] transition-colors">
        <svg className="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none">
          <polygon points="16,4 27,16 16,28 5,16" stroke="currentColor" strokeWidth="1.9" />
          <polygon points="16,9 22,16 16,23 10,16" fill="#C8FF32" stroke="#0B0B0B" strokeWidth="1" />
        </svg>
        <div className="flex flex-col text-left">
          <span className="font-display font-bold text-sm tracking-[0.14em] leading-none uppercase">
            HALCYON
          </span>
          <span className="text-[7.5px] font-sans tracking-[0.2em] text-[#52525B] uppercase mt-1">
            CAPITAL
          </span>
        </div>
      </div>
    ),
  },
];

export function BrandPartnerMarquee() {
  const marqueeList = [...BRANDS, ...BRANDS];

  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF] text-[#0B0B0B] select-none border-y border-black/[0.08] overflow-hidden relative">
      {/* Subtle White-Canvas Architectural Micro-Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, rgba(11, 11, 11, 0.12) 1px, transparent 1.2px)',
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <div className="inline-flex items-center gap-2.5 mb-3">
          <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
          <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-[#52525B]">
            TRUSTED BY CATEGORY LEADERS
          </p>
        </div>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0B0B0B] text-center tracking-[-0.025em] leading-[1.2] max-w-3xl mx-auto mb-10 sm:mb-12">
          Partnering with ambitious brands that demand{' '}
          <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
            measurable growth.
          </span>
        </h2>
      </div>

      <div className="relative z-10 w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-l from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent z-10" />

        <div className="flex w-max items-center animate-brand-marquee hover:[animation-play-state:paused] py-3">
          {marqueeList.map((brand, index) => (
            <div
              key={`${brand.id}-${index}`}
              className="flex items-center mx-8 sm:mx-12 lg:mx-14 shrink-0 transition-transform duration-300 hover:scale-[1.04]"
            >
              {brand.render}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes brandMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-brand-marquee {
          animation: brandMarquee 38s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-brand-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
