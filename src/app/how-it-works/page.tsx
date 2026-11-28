import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import { CaseStudiesShowcase } from '@/components/how-it-works/CaseStudiesShowcase';
import { Testimonials } from '@/components/shared/Testimonials';

export const metadata: Metadata = {
  title: 'Case Studies & Client Results — LeadEdge Marketing Agency',
  description:
    'Explore real digital marketing results: +342% local search calls, 4.8x paid ad ROAS, and 0.4s Next.js websites built to convert.',
  alternates: {
    canonical: '/how-it-works',
  },
};

const SIMPLE_STEPS = [
  {
    step: '01',
    time: '48 Hours',
    title: 'Free Growth Audit',
    desc: 'We review your website, ads, and search rankings and show you exact revenue leaks — zero cost.',
  },
  {
    step: '02',
    time: '14 Days',
    title: 'Custom Build & Launch',
    desc: 'Our specialists launch your tailored SEO, paid funnels, creative assets, and fast landing pages.',
  },
  {
    step: '03',
    time: 'Month-to-Month',
    title: 'Compound & Scale',
    desc: 'Clear weekly results backed by live revenue attribution. Stay for ROI, with zero lock-in contracts.',
  },
];

export default function CaseStudiesPage() {
  return (
    <main className="bg-[#0B0B0B] text-white select-none overflow-hidden">
      {/* 1. HERO WITH OBSIDIAN METALLIC ENVIRONMENT */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 bg-[#0B0B0B] border-b border-white/[0.09] relative overflow-hidden">
        <MetallicEnvironment />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141414]/85 backdrop-blur-md border border-[#C8FF32]/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span className="text-xs font-grotesk font-semibold uppercase tracking-[0.2em] text-[#C8FF32]">
              PROVEN CLIENT RESULTS
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.03] mb-6">
            Real brands. <span className="text-[#C8FF32]">Measurable growth.</span>
          </h1>

          <p className="font-sans text-base sm:text-xl text-[#A1A1A1] leading-relaxed max-w-2xl mx-auto mb-10">
            See how ambitious businesses turn flat search visibility and ad spend into compounding, trackable revenue.
          </p>

          {/* 3 Clean Proof Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
            <div className="p-5 rounded-2xl bg-[#141414]/85 backdrop-blur-md border border-white/[0.09]">
              <div className="font-display font-extrabold text-3xl text-[#C8FF32]">4.9x</div>
              <div className="text-xs font-sans text-[#A1A1A1] mt-1">Average Blended ROAS</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#141414]/85 backdrop-blur-md border border-white/[0.09]">
              <div className="font-display font-extrabold text-3xl text-white">+184%</div>
              <div className="text-xs font-sans text-[#A1A1A1] mt-1">Organic Pipeline Uplift</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#141414]/85 backdrop-blur-md border border-white/[0.09]">
              <div className="font-display font-extrabold text-3xl text-[#C8FF32]">14 Days</div>
              <div className="text-xs font-sans text-[#A1A1A1] mt-1">Audit to Live Launch</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#case-studies" className="btn-secondary text-sm">
              Browse Case Studies ↓
            </a>
            <Link href="/contact" className="btn-primary text-sm inline-flex items-center gap-2">
              <span>Get Your Free Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STREAMLINED CASE STUDIES GRID (WHITE MICRO-DOT CANVAS) */}
      <CaseStudiesShowcase />

      {/* 3. SIMPLE 3-STEP CLIENT PROMISE (OBSIDIAN) */}
      <section className="py-20 sm:py-24 bg-[#0B0B0B] border-b border-white/[0.09]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-grotesk font-bold uppercase tracking-[0.2em] text-[#C8FF32] block mb-2">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Three steps to predictable growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SIMPLE_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-[20px] bg-[#141414] border border-white/[0.09] hover:border-[#C8FF32]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C8FF32] text-[#050505] text-xs font-grotesk font-bold">
                      STEP {item.step}
                    </span>
                    <span className="text-xs font-mono text-[#777777]">{item.time}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm font-sans text-[#A1A1A1] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLIENT REVIEWS */}
      <Testimonials theme="white-dotted" />

      {/* 5. BOTTOM CTA WITH OBSIDIAN METALLIC ENVIRONMENT */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] text-white select-none relative overflow-hidden">
        <MetallicEnvironment />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4">
            Want to be our next <span className="text-[#C8FF32]">case study?</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#A1A1A1] max-w-xl mx-auto mb-8 leading-relaxed">
            Send your website URL. We prepare a tailored growth plan and walk through your numbers in 15 minutes.
          </p>
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold"
          >
            <span>Get Your Free Growth Plan</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
