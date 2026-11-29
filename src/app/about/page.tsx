import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { VideoHero } from '@/components/shared/VideoHero';
import { AboutGrowthRoad } from '@/components/about/AboutGrowthRoad';
import { Testimonials } from '@/components/shared/Testimonials';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import { ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — Our Story & Growth | LeadEdge Marketing Agency',
  description:
    'See how LeadEdge Marketing Agency started in 2019 with two laptops and grew into a global digital growth partner.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#0B0B0B] text-white select-none">
      {/* 1. Authentic Story Hero */}
      <VideoHero
        posterSrc="/images/about/about-hero.webp"
        posterAlt="LeadEdge Marketing Agency Studio"
        heightClass="min-h-[88svh]"
        overlayClass="bg-[#050505]/75"
        staticOnly={true}
      >
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#171717]/90 backdrop-blur-md border border-[#C8FF32]/30 text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] mb-6 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C8FF32]" />
            <span>OUR STORY</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[0.98] mb-6">
            How LeadEdge Started &amp;{' '}
            <span className="text-[#C8FF32]">Grew.</span>
          </h1>

          <p className="text-lg sm:text-xl font-sans text-[#A1A1A1] max-w-2xl leading-[1.6] mb-8 font-normal">
            From a two-person desk in 2019 helping local shops get more calls to a unified team trusted by brands worldwide.
          </p>

          <a
            href="#growth-journey"
            className="btn-primary text-sm px-7 py-3.5 rounded-full font-semibold"
          >
            Follow Our Journey ↓
          </a>
        </div>
      </VideoHero>

      {/* 2. Scroll-Animated Winding Road Growth Timeline */}
      <AboutGrowthRoad />

      {/* 3. Client Reviews */}
      <Testimonials theme="white-dotted" />

      {/* 4. Bottom CTA Banner */}
      <section className="relative py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/[0.09] text-center overflow-hidden">
        <MetallicEnvironment />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] font-semibold block mb-3">
            NEXT CHAPTER
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
            Want to be part of our next milestone?
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#A1A1A1] max-w-lg mx-auto mb-8 leading-relaxed">
            Tell us where your business is today and where you want to take it next.
          </p>
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2 text-xs px-7 py-3.5 rounded-full font-semibold group"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
