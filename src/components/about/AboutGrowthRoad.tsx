'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface GrowthMilestone {
  year: string;
  badge: string;
  title: string;
  story: string;
  stat: string;
}

const MILESTONES: GrowthMilestone[] = [
  {
    year: '2019',
    badge: 'THE BEGINNING',
    title: 'Started with two laptops and one simple rule.',
    story:
      'LeadEdge began in a small shared studio after watching too many business owners pay for confusing marketing reports while their phones stayed quiet. We set out to build clear websites and campaigns people could actually understand.',
    stat: '2 Founders · First 5 Clients',
  },
  {
    year: '2020',
    badge: 'WORD OF MOUTH',
    title: 'Grew to 25+ local businesses through referrals alone.',
    story:
      'Instead of spending time on cold pitches, we focused on getting local shops, clinics, and trade businesses to the top of Google Maps. When their calls doubled, they introduced us to other owners.',
    stat: '25+ Active Partners',
  },
  {
    year: '2021',
    badge: 'ONE SHARED TEAM',
    title: 'Brought design, code, and ads under one roof.',
    story:
      'We noticed businesses were stuck juggling separate web developers and ad agencies that never spoke to each other. So we hired full-stack engineers and ad specialists into the same room.',
    stat: 'Web + Search + Ads Unified',
  },
  {
    year: '2023',
    badge: 'GOING GLOBAL',
    title: 'Expanded across London, Sydney, and international brands.',
    story:
      'As our clients grew into larger regional and e-commerce markets, our team scaled alongside them—crossing $25M+ in tracked client revenue while keeping our month-to-month, zero lock-in promise.',
    stat: '$25M+ Tracked Client Revenue',
  },
  {
    year: 'TODAY',
    badge: 'WHERE WE ARE NOW',
    title: '94.8% client retention and still hands-on every day.',
    story:
      'Today we manage campaigns across three time zones and track over $42M+ in client growth. Even as we have grown, every client still works directly with the specialists building their growth.',
    stat: '$42M+ Revenue · 94.8% Retention',
  },
];

export function AboutGrowthRoad() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 75%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const markerTop = useTransform(smoothProgress, [0, 1], ['2%', '96%']);

  return (
    <section
      id="growth-journey"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0B0B0B] text-white border-b border-white/[0.09] overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-2 h-2 bg-[#C8FF32]" aria-hidden="true" />
            <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8FF32]">
              OUR GROWTH JOURNEY
            </span>
          </div>
          <h2 className="font-display font-extrabold tracking-tight text-white text-3xl sm:text-5xl leading-[1.08] mb-4">
            How we started &amp; <span className="text-[#C8FF32]">how we grew.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
            Scroll down the road to see how LeadEdge evolved from a two-person desk into a global growth partner.
          </p>
        </div>

        {/* Winding Scroll Road + Milestones */}
        <div className="relative">
          {/* Desktop Center Winding Road SVG (Hidden on small mobile, replaced by clean left road) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-32 pointer-events-none"
          >
            <svg
              viewBox="0 0 120 1000"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              {/* Asphalt Road Bed */}
              <path
                d="M60 0 C 105 140, 15 280, 60 420 C 105 560, 15 720, 60 860 C 82 930, 60 970, 60 1000"
                fill="none"
                stroke="#1E1E22"
                strokeWidth="34"
                strokeLinecap="round"
              />
              {/* Road Outer Shoulder Edges */}
              <path
                d="M60 0 C 105 140, 15 280, 60 420 C 105 560, 15 720, 60 860 C 82 930, 60 970, 60 1000"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="36"
                strokeLinecap="round"
                opacity="0.22"
              />
              {/* Dashed Center Lane Line */}
              <path
                d="M60 0 C 105 140, 15 280, 60 420 C 105 560, 15 720, 60 860 C 82 930, 60 970, 60 1000"
                fill="none"
                stroke="#52525B"
                strokeWidth="2.5"
                strokeDasharray="10 12"
                strokeLinecap="round"
              />
              {/* Scroll-Animated Electric Lime Journey Path */}
              <motion.path
                d="M60 0 C 105 140, 15 280, 60 420 C 105 560, 15 720, 60 860 C 82 930, 60 970, 60 1000"
                fill="none"
                stroke="#C8FF32"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            </svg>

            {/* Traveling Glowing Road Marker */}
            <motion.div
              style={{ top: markerTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#C8FF32] border-4 border-[#0B0B0B] shadow-[0_0_20px_rgba(200,255,50,0.85)]"
            />
          </div>

          {/* Mobile Left Road Line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-4 top-2 bottom-2 w-1.5 rounded-full bg-[#1E1E22] overflow-hidden"
          >
            <motion.div
              className="w-full bg-[#C8FF32] origin-top"
              style={{ height: '100%', scaleY: smoothProgress }}
            />
          </div>

          {/* Milestone Stations */}
          <div className="space-y-12 sm:space-y-20 relative z-10">
            {MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.year}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-20 items-center pl-10 md:pl-0"
                >
                  {/* Mobile Node Dot */}
                  <div
                    aria-hidden="true"
                    className="md:hidden absolute left-[11px] top-7 w-4 h-4 rounded-full bg-[#C8FF32] border-[3px] border-[#0B0B0B]"
                  />

                  {/* Desktop Center Year Node */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#141414] border-2 border-[#C8FF32]/70 items-center justify-center shadow-[0_0_24px_rgba(0,0,0,0.8)] z-20"
                  >
                    <span className="font-display font-extrabold text-xs text-[#C8FF32] tracking-tight">
                      {item.year}
                    </span>
                  </div>

                  {/* Card Column (Alternates Left / Right on Desktop) */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -36 : 36, y: 18 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`${
                      isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
                    }`}
                  >
                    <div className="rounded-[22px] bg-[#141414] border border-white/[0.1] hover:border-[#C8FF32]/45 p-6 sm:p-8 transition-colors shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
                      <div
                        className={`flex items-center gap-2.5 mb-3 ${
                          isLeft ? 'md:justify-end' : 'justify-start'
                        }`}
                      >
                        <span className="md:hidden px-2.5 py-0.5 rounded-full bg-[#C8FF32] text-[#050505] font-display font-extrabold text-[11px]">
                          {item.year}
                        </span>
                        <span className="text-[11px] font-grotesk font-bold uppercase tracking-[0.2em] text-[#C8FF32]">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug mb-3">
                        {item.title}
                      </h3>

                      <p className="font-sans text-sm sm:text-[15px] text-[#A1A1A1] leading-relaxed mb-5">
                        {item.story}
                      </p>

                      <div
                        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B0B0B] border border-white/[0.08] text-xs font-mono text-[#D4D4D4]`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
                        <span>{item.stat}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
