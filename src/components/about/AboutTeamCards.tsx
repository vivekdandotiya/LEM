'use client';

import React from 'react';
import Image from 'next/image';

interface TeamStep {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const TEAM_STEPS: TeamStep[] = [
  {
    number: '01',
    title: 'Research & Strategy',
    description: 'We align commercial targets and search structure before building begins.',
    image: '/images/about/about-team-table.webp',
    alt: 'Agency strategy workspace with team notebooks and laptops',
  },
  {
    number: '02',
    title: 'Systems Planning',
    description: 'Every user journey and crawl path is mapped for clear conversion flow.',
    image: '/images/about/about-team-whiteboard.webp',
    alt: 'Sketching full-funnel digital architecture on glass whiteboard',
  },
  {
    number: '03',
    title: 'Connected Team Execution',
    description: 'Paid media acquisition, organic search, and visual creative operate as one coordinated team.',
    image: '/images/about/about-team-meeting.webp',
    alt: 'Minimalist agency boardroom with floor-to-ceiling glass',
  },
  {
    number: '04',
    title: 'Hands-On Production',
    description: 'Studio camera craft, real photography, and custom engineering replace generic stock assets.',
    image: '/images/about/about-team-creative.webp',
    alt: 'Creative desk with mirrorless cinema camera and prime lens',
  },
];

export function AboutTeamCards() {
  return (
    <section className="py-24 sm:py-32 bg-[#0B0B0B] select-none border-b border-white/[0.09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-white/[0.09] mb-14">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 bg-[#C8FF32]" aria-hidden="true" />
              <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#A1A1A1] font-semibold">
                HOW WE WORK
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              Four working stages.
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-sans text-[#A1A1A1] max-w-xs leading-relaxed">
            Our workflow unites clear strategy, data modeling, and practical execution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="group relative rounded-[20px] overflow-hidden bg-[#171717] border border-white/[0.09] shadow-[0_8px_24px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05)] hover:-translate-y-1.5 hover:border-[#C8FF32]/35 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative w-full aspect-[4/5] bg-[#0B0B0B] overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent opacity-60" />

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#050505]/85 backdrop-blur-md border border-white/10 text-xs font-grotesk font-bold uppercase text-[#C8FF32]">
                  {step.number}
                </div>
              </div>

              <div className="p-5 bg-[#171717] flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-white group-hover:text-[#C8FF32] transition-colors leading-snug mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs font-sans text-[#A1A1A1] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/[0.08] text-xs font-grotesk text-[#777777] uppercase tracking-wider flex items-center justify-between">
                  <span>STAGE 0{idx + 1}</span>
                  <span className="text-[#C8FF32] font-semibold">ACTIVE</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
