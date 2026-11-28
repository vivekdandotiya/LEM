'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Sparkles, ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import { SERVICE_PACKAGES_DATA } from '@/data/servicePackages';

interface ServicePackagesSectionProps {
  serviceSlug: string;
  serviceTitle: string;
}

export function ServicePackagesSection({
  serviceSlug,
  serviceTitle,
}: ServicePackagesSectionProps) {
  // Normalize slug (e.g. meta-ads maps to ppc)
  const normalizedSlug = serviceSlug === 'meta-ads' ? 'ppc' : serviceSlug;
  const packageData = SERVICE_PACKAGES_DATA[normalizedSlug] || SERVICE_PACKAGES_DATA['seo'];

  const { tier1, tier2, sectionSubtitle } = packageData;

  return (
    <section id="service-packages" className="py-24 sm:py-32 bg-[#0B0B0B] text-white select-none border-b border-white/[0.09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-white/[0.09] mb-14">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 bg-[#C8FF32]" aria-hidden="true" />
              <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#A1A1A1] font-semibold">
                04 / PACKAGES &amp; DELIVERABLES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              What we do differently for{' '}
              <span className="text-[#C8FF32] block sm:inline">
                {serviceTitle}.
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-sans text-[#A1A1A1] max-w-md leading-relaxed">
            {sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Card 1: Foundation */}
          <div className="rounded-[24px] bg-[#171717] border border-white/[0.09] p-6 sm:p-10 flex flex-col justify-between hover:border-white/20 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#242424] text-xs font-grotesk font-semibold uppercase tracking-wider text-[#A1A1A1]">
                  FOUNDATION SCOPE
                </span>
                <span className="text-xs font-mono font-semibold text-[#777777]">
                  TIER 01
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight mb-2">
                {tier1.name}
              </h3>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-xs font-mono text-[#A1A1A1] mb-4">
                <Layers className="w-3.5 h-3.5 text-[#C8FF32]" />
                <span>{tier1.scopeTag}</span>
              </div>

              <p className="text-xs sm:text-sm font-sans text-[#A1A1A1] leading-relaxed pb-6 border-b border-white/[0.08]">
                {tier1.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
                {tier1.pillars.map((pillar, pIdx) => (
                  <div key={pIdx} className="flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-white/[0.08]">
                      <h4 className="font-display font-bold text-sm sm:text-base text-white">
                        {pillar.title}
                      </h4>
                      {pillar.badge && (
                        <span className="text-xs font-mono uppercase px-1.5 py-0.5 rounded bg-[#242424] text-[#A1A1A1]">
                          {pillar.badge}
                        </span>
                      )}
                    </div>
                    <ul className="flex flex-col gap-2">
                      {pillar.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2 text-xs font-sans text-[#A1A1A1] leading-snug">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C8FF32] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.08]">
              <Link
                href="/contact"
                className="btn-secondary w-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <span>Select {tier1.name}</span>
                <ArrowRight className="w-4 h-4 text-[#C8FF32]" />
              </Link>
            </div>
          </div>

          {/* Card 2: Market Dominance (Featured) */}
          <div className="relative rounded-[24px] bg-[#171717] border border-[#C8FF32]/50 p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.45),0_0_24px_rgba(200,255,50,0.08)] text-white flex flex-col justify-between group overflow-hidden">
            <div className="absolute top-6 right-6 z-20">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C8FF32] text-[#050505] text-xs font-grotesk font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-[#050505]" />
                <span>MOST POPULAR</span>
              </span>
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#242424] border border-[#C8FF32]/25 text-xs font-grotesk font-semibold uppercase tracking-wider text-[#C8FF32]">
                  FULL-SCALE DOMINANCE
                </span>
                <span className="text-xs font-mono font-semibold text-[#777777] mr-28 sm:mr-32">
                  TIER 02
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight mb-2">
                {tier2.name}
              </h3>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#242424] border border-[#C8FF32]/30 text-xs font-mono font-semibold text-[#C8FF32] mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8FF32]" />
                <span>{tier2.scopeTag}</span>
              </div>

              <p className="text-xs sm:text-sm font-sans text-[#A1A1A1] leading-relaxed pb-6 border-b border-white/[0.08]">
                {tier2.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
                {tier2.pillars.map((pillar, pIdx) => (
                  <div key={pIdx} className="flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-white/[0.08]">
                      <h4 className="font-display font-bold text-sm sm:text-base text-white">
                        {pillar.title}
                      </h4>
                      {pillar.badge && (
                        <span className="text-xs font-mono font-semibold uppercase px-1.5 py-0.5 rounded bg-[#242424] text-[#C8FF32] border border-white/[0.08]">
                          {pillar.badge}
                        </span>
                      )}
                    </div>
                    <ul className="flex flex-col gap-2">
                      {pillar.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2 text-xs font-sans text-[#A1A1A1] leading-snug">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C8FF32] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/[0.08]">
              <Link
                href="/contact"
                className="btn-primary w-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <span>Select {tier2.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
