'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Award } from 'lucide-react';

export function HomeHero() {
  const router = useRouter();
  const [websiteUrl, setWebsiteUrl] = useState('');

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteUrl.trim()) {
      router.push(`/contact?url=${encodeURIComponent(websiteUrl.trim())}`);
    } else {
      router.push('/contact');
    }
  };

  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen flex flex-col justify-between bg-[#000000] text-white overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-12 select-none">
      {/* Subtle Studio Ambient Lighting (Warm Amber & Graphite Refraction) */}
      <div
        className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[600px] h-[450px] rounded-full blur-[150px] bg-[#FFAD49]/[0.06] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-[8%] -translate-y-1/2 w-[520px] h-[420px] rounded-full blur-[130px] bg-[#FFAD49]/[0.10] pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Split Stage */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 w-full my-auto py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* =========================================================
              LEFT COLUMN: Editorial Headline, Copy, Audit Bar & Trust
              ========================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 text-left flex flex-col items-start">
            {/* Senior Studio Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md mb-6 sm:mb-7 transition-transform hover:scale-105 duration-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-sans font-medium text-white/90 tracking-tight">
                Sydney HQ &amp; Worldwide · Q4 Growth Partnerships Open
              </span>
            </div>

            {/* Primary Editorial Headline */}
            <h1 className="text-[2.75rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem] font-sans font-black tracking-[-0.04em] leading-[0.96] mb-5">
              <span className="text-[#FFFFFF] block sm:whitespace-nowrap">Marketing that</span>
              <span className="text-[#FFAD49] block sm:whitespace-nowrap">brings more.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-xl text-[#A0A0A0] font-sans font-normal tracking-tight max-w-lg mb-8 leading-relaxed">
              More visibility. More customers. More growth. Where strategy, creative, and performance collide to scale your brand.
            </p>

            {/* Interactive Growth Audit Bar & Primary Action */}
            <div className="w-full max-w-lg mb-6">
              <form
                onSubmit={handleAuditSubmit}
                className="flex flex-col sm:flex-row items-center gap-2 p-1.5 rounded-2xl sm:rounded-full bg-white/[0.07] border border-white/[0.14] backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] focus-within:border-[#FFAD49]/80 focus-within:ring-2 focus-within:ring-[#FFAD49]/20 transition-all duration-200"
              >
                <input
                  type="text"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="Enter your website (e.g. yourbrand.com)"
                  className="w-full sm:flex-1 bg-transparent px-4 py-3 text-white placeholder-white/40 text-sm font-sans font-medium focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl sm:rounded-full bg-[#FFAD49] hover:bg-[#ffbe6a] text-[#000000] font-sans font-bold text-sm tracking-tight transition-all duration-200 active:scale-95 shadow-[0_10px_30px_-5px_rgba(255,173,73,0.45)] shrink-0 group cursor-pointer"
                >
                  <span>Let&apos;s grow together</span>
                  <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </form>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs text-[#8c887f] font-sans font-medium">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FFAD49]" />
                100% Free Strategy Blueprint
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFAD49]" />
                No Lock-In Contracts
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Award className="w-3.5 h-3.5 text-[#FFAD49]" />
                Google Premier Partner
              </span>
            </div>
          </div>

          {/* =========================================================
              RIGHT COLUMN: Two Overlapping Tilted Editorial Cards
              ========================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end pt-4 lg:pt-0">
            <div className="relative w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[480px] aspect-[1.22/1] flex items-center justify-center">
              {/* Hand-Drawn Amber Energy Bolt Accent (Positioned between text & visual stack) */}
              <svg
                viewBox="0 0 64 72"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hidden sm:block absolute -left-8 lg:-left-10 top-[26%] z-20 w-11 h-12 lg:w-12 lg:h-14 text-[#FFAD49] drop-shadow-[0_4px_16px_rgba(255,173,73,0.35)] pointer-events-none -rotate-12"
                aria-hidden="true"
              >
                <path
                  d="M42 6L12 37.5L32 38.5L18 66L52 31.5L31.5 30.5L42 6Z"
                  stroke="currentColor"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="currentColor"
                />
              </svg>

              {/* Back Card (Top-Right, Smaller, Tilted Clockwise) */}
              <div className="group absolute -top-2 sm:-top-3 right-0 sm:right-2 w-[54%] sm:w-[53%] aspect-[4/3] rounded-[20px] sm:rounded-[22px] rotate-[6deg] hover:rotate-[3deg] hover:scale-[1.03] transition-all duration-500 ease-out border-[2.5px] border-white/25 bg-[#121212] shadow-[0_24px_55px_-12px_rgba(0,0,0,0.9)] overflow-hidden z-0">
                <Image
                  src="/images/hero/hero-editorial-back.jpg"
                  alt="Lead Edge creative vision silhouettes"
                  fill
                  sizes="(max-width: 768px) 50vw, 280px"
                  className="object-cover object-[center_72%] transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/[0.06] pointer-events-none" />
              </div>

              {/* Front Card (Main, Tilted Counter-Clockwise, Overlapping Back Card) */}
              <div className="group relative z-10 w-[80%] sm:w-[78%] aspect-[4/3] -ml-6 sm:-ml-10 mt-16 sm:mt-20 rounded-[24px] sm:rounded-[26px] -rotate-[4deg] hover:-rotate-[2deg] hover:scale-[1.02] transition-all duration-500 ease-out border-[2.5px] border-white/30 bg-[#121212] shadow-[0_32px_75px_-12px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)] overflow-hidden">
                <Image
                  src="/images/hero/hero-editorial-main.jpg"
                  alt="Lead Edge creative direction motion portrait"
                  fill
                  sizes="(max-width: 768px) 80vw, 400px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/[0.06] pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Performance Metrics Ribbon */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 border-t border-white/[0.08] pt-6 sm:pt-7">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="font-sans font-black text-2xl sm:text-3xl text-white tracking-tight">
              94.8%
            </span>
            <span className="text-xs sm:text-sm text-[#8c887f] font-sans mt-0.5">
              Client Retention Rate
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans font-black text-2xl sm:text-3xl text-[#FFAD49] tracking-tight">
              $42M+
            </span>
            <span className="text-xs sm:text-sm text-[#8c887f] font-sans mt-0.5">
              Tracked Client Revenue
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans font-black text-2xl sm:text-3xl text-white tracking-tight">
              3.8x
            </span>
            <span className="text-xs sm:text-sm text-[#8c887f] font-sans mt-0.5">
              Avg Blended ROAS
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-sans font-black text-2xl sm:text-3xl text-[#FFAD49] tracking-tight">
              Top 3%
            </span>
            <span className="text-xs sm:text-sm text-[#8c887f] font-sans mt-0.5">
              Google Premier Partner
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
