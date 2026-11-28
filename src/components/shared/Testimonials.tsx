'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS, TestimonialItem } from '@/data/testimonials';
import { WhiteDotPattern } from '@/components/ui/WhiteDotPattern';

export type { TestimonialItem };

export interface TestimonialsProps {
  items?: TestimonialItem[];
  theme?: 'light' | 'white-dotted' | 'dark';
  className?: string;
}

export function Testimonials({
  items = TESTIMONIALS,
  theme = 'dark',
  className = '',
}: TestimonialsProps) {
  const isWhite = theme === 'white-dotted' || theme === 'light';
  const displayItems = [...items, ...items];
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="testimonials-section"
      data-testid="testimonials"
      data-surface={isWhite ? 'light' : 'dark'}
      className={`py-24 sm:py-32 select-none relative overflow-hidden border-y ${
        isWhite
          ? 'bg-[#FFFFFF] text-[#0B0B0B] border-black/[0.08]'
          : 'bg-[#050505] text-white border-white/[0.09]'
      } ${className}`}
    >
      {isWhite && <WhiteDotPattern />}
      <div id="testimonials" className="absolute -top-24 left-0 pointer-events-none" aria-hidden="true" />

      <style>{`
        @keyframes autoSlideReviews {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .reviews-slider-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: autoSlideReviews 44s linear infinite;
        }
        .reviews-slider-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .reviews-slider-track {
            animation: none;
          }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-10">
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b ${
            isWhite ? 'border-black/10' : 'border-white/[0.09]'
          }`}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className={
                  isWhite
                    ? 'w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]'
                    : 'w-1.5 h-1.5 bg-[#C8FF32]'
                }
                aria-hidden="true"
              />
              <span
                className={`text-[11px] font-grotesk tracking-[0.22em] uppercase font-bold ${
                  isWhite ? 'text-[#52525B]' : 'text-[#A1A1A1]'
                }`}
              >
                CLIENT PERSPECTIVE
              </span>
            </div>
            <h2
              className={`font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[clamp(2.25rem,4vw,3.5rem)] ${
                isWhite ? 'text-[#0B0B0B]' : 'text-white'
              }`}
            >
              Verified partnership{' '}
              {isWhite ? (
                <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                  results.
                </span>
              ) : (
                <span className="text-[#C8FF32]">results.</span>
              )}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={scrollLeft}
              className={`p-3 rounded-full border transition-all active:scale-95 ${
                isWhite
                  ? 'border-black/15 bg-[#141414] text-white hover:text-[#C8FF32] hover:border-[#C8FF32]'
                  : 'border-white/[0.09] bg-[#171717] text-[#A1A1A1] hover:text-[#C8FF32] hover:border-[#C8FF32]/50'
              }`}
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={scrollRight}
              className={`p-3 rounded-full border transition-all active:scale-95 ${
                isWhite
                  ? 'border-black/15 bg-[#141414] text-white hover:text-[#C8FF32] hover:border-[#C8FF32]'
                  : 'border-white/[0.09] bg-[#171717] text-[#A1A1A1] hover:text-[#C8FF32] hover:border-[#C8FF32]/50'
              }`}
              aria-label="Next reviews"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Marquee Track */}
      <div ref={containerRef} className="relative z-10 w-full overflow-hidden py-3">
        <div className="reviews-slider-track px-4 sm:px-8">
          {displayItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[330px] sm:w-[375px] shrink-0 rounded-[20px] bg-[#171717] border border-white/[0.09] hover:border-[#C8FF32]/30 p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-1 text-[#C8FF32]" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs font-mono font-semibold text-white">5.0</span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-[#242424] border border-white/[0.08] text-[10px] font-grotesk font-semibold text-[#C8FF32] uppercase tracking-wider">
                    {item.service.split(' ')[0]}
                  </span>
                </div>

                <p className="text-[#E5E5E5] font-sans font-normal text-[15px] leading-[1.65] mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {item.image ? (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/15 shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#242424] border border-white/10 text-[#C8FF32] flex items-center justify-center font-grotesk font-bold text-xs shrink-0">
                      {item.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}

                  <div className="text-left">
                    <h4 className="font-display font-bold text-sm text-white leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#777777] font-sans">
                      {item.role} · <span className="text-[#A1A1A1] font-medium">{item.company}</span>
                    </p>
                  </div>
                </div>

                {item.location && (
                  <span className="text-[11px] font-mono text-[#777777] bg-[#242424] border border-white/[0.07] px-2.5 py-1 rounded-full shrink-0">
                    {item.location.split(',')[1]?.trim() || item.location}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
