'use client';

import React from 'react';
import Image from 'next/image';
import { LightboxItem } from './Lightbox';
import { ArrowUpRight } from 'lucide-react';

export interface WorkCardProps {
  item: LightboxItem;
  aspectRatio?: '16/9' | '4/5' | '1/1';
  onSelect?: (item: LightboxItem) => void;
  className?: string;
}

export function WorkCard({
  item,
  aspectRatio = '4/5',
  onSelect,
  className = '',
}: WorkCardProps) {
  const aspectClass =
    aspectRatio === '16/9'
      ? 'aspect-[16/9]'
      : aspectRatio === '1/1'
      ? 'aspect-square'
      : 'aspect-[4/5]';

  return (
    <article
      onClick={() => onSelect?.(item)}
      className={`group relative rounded-[20px] overflow-hidden bg-[#171717] border border-white/[0.09] shadow-[0_8px_24px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8FF32]/40 cursor-pointer flex flex-col ${className}`}
    >
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0B0B0B]`}>
        <Image
          src={item.image}
          alt={`${item.brand} — ${item.title}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#171717] via-transparent to-transparent opacity-70" />

        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#050505]/85 backdrop-blur-md text-[11px] font-grotesk font-semibold tracking-wider uppercase text-[#C8FF32] border border-white/10">
          {item.category}
        </div>

        <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#242424] border border-white/15 flex items-center justify-center text-white group-hover:bg-[#C8FF32] group-hover:text-[#050505] transition-colors">
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      <div className="p-5 flex flex-col justify-between flex-1 bg-[#171717]">
        <div>
          <div className="text-xs font-mono text-[#777777] tracking-wider uppercase mb-1">
            {item.brand}
          </div>
          <h3 className="text-base sm:text-lg font-display font-bold text-white group-hover:text-[#C8FF32] transition-colors leading-snug">
            {item.title}
          </h3>
        </div>

        {item.description && (
          <p className="text-xs font-sans text-[#A1A1A1] mt-2 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        )}
      </div>
    </article>
  );
}
