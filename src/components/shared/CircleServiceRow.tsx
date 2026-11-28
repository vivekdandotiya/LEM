'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface CircleServiceRowProps {
  index: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables?: string[];
  imageSrc: string;
  imageAlt: string;
  reversed?: boolean;
  className?: string;
}

export function CircleServiceRow({
  index,
  slug,
  title,
  tagline,
  description,
  deliverables = [],
  imageSrc,
  imageAlt,
  reversed = false,
  className = '',
}: CircleServiceRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = rowRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress of element through viewport (0 to 1)
      const start = windowHeight * 0.85;
      const end = windowHeight * 0.2;

      if (rect.top > start) {
        setScrollProgress(0);
      } else if (rect.top < end) {
        setScrollProgress(1);
      } else {
        const p = (start - rect.top) / (start - end);
        setScrollProgress(Math.min(1, Math.max(0, p)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Circle perimeter calculation for r=150 (svg viewBox 0 0 320 320)
  const radius = 150;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <div
      ref={rowRef}
      className={`py-16 sm:py-24 border-b border-white/[0.09] last:border-b-0 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
            reversed ? 'lg:flex-row-reverse' : ''
          }`}
        >
          {/* Visual Side with SVG Drawing Ring (5 cols) */}
          <div
            className={`lg:col-span-5 flex justify-center ${
              reversed ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
              {/* Animated SVG Electric Lime Drawing Ring */}
              <svg
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none z-10"
                viewBox="0 0 320 320"
                aria-hidden="true"
              >
                <circle
                  cx="160"
                  cy="160"
                  r={radius}
                  fill="none"
                  stroke="rgba(200, 255, 50, 0.14)"
                  strokeWidth="3"
                />
                <circle
                  cx="160"
                  cy="160"
                  r={radius}
                  fill="none"
                  stroke="#C8FF32"
                  strokeWidth="3.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-[stroke-dashoffset] duration-150 ease-out"
                />
              </svg>

              {/* Masked Circular Image */}
              <div className="relative w-[calc(100%-24px)] h-[calc(100%-24px)] rounded-full overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border-2 border-white/10 bg-[#171717]">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, 380px"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Number Badge */}
              <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 w-11 h-11 rounded-full bg-[#C8FF32] text-[#050505] font-grotesk text-xs font-bold flex items-center justify-center border-2 border-[#0B0B0B] shadow-lg z-20">
                0{index}
              </div>
            </div>
          </div>

          {/* Text & Content Side (7 cols) */}
          <div
            className={`lg:col-span-7 flex flex-col justify-center ${
              reversed ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 bg-[#C8FF32]" aria-hidden="true" />
              <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#A1A1A1] font-semibold">
                0{index} / CORE DISCIPLINE
              </span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
              {title}
            </h3>

            {tagline && (
              <p className="text-base sm:text-lg font-sans font-medium text-[#C8FF32] mt-2">
                {tagline}
              </p>
            )}

            <p className="text-sm sm:text-base font-sans text-[#A1A1A1] mt-4 leading-relaxed max-w-xl">
              {description}
            </p>

            {/* Deliverables Chips */}
            {deliverables.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-6">
                {deliverables.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full bg-[#171717] border border-white/[0.09] text-xs font-sans text-[#A1A1A1]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}

            {/* CTA Link */}
            <div className="pt-8">
              <Link
                href={`/services/${slug}`}
                className="btn-primary inline-flex items-center gap-2 text-xs px-6 py-3 rounded-full font-semibold group"
              >
                <span>Explore {title}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
