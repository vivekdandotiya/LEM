import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Search,
  Target,
  Zap,
  Share2,
  Video,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Phone,
} from 'lucide-react';
import { ServiceExecutionTree } from '@/components/how-it-works/ServiceExecutionTree';
import { AgencyPhaseTimeline } from '@/components/how-it-works/AgencyPhaseTimeline';
import { AgencyComparisonTable } from '@/components/how-it-works/AgencyComparisonTable';

export const metadata: Metadata = {
  title: 'How It Works — Digital Marketing Execution Architecture | Lead Edge Marketers',
  description:
    'Explore our multi-service execution architecture across Organic Search (SEO), Performance Ads (Meta & Google), Next.js Web Development, Social Media, and Commercial Cinema Video.',
  alternates: {
    canonical: '/how-it-works',
  },
};

export default function HowItWorksPage() {
  return (
    <main className="bg-[#0B0B0B] text-white select-none">
      {/* 1. HERO HEADER */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 bg-[#050505] border-b border-white/[0.09] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#C8FF32]/25 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span className="text-xs font-grotesk font-semibold uppercase tracking-[0.2em] text-[#C8FF32]">
              The Agency Execution Framework
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.02] mb-6">
            How we work. <span className="text-[#C8FF32]">Service by service.</span>
          </h1>

          <p className="font-sans text-lg sm:text-xl text-[#A1A1A1] leading-relaxed max-w-3xl mx-auto mb-10">
            From search engine dominance and high-intent Meta ad funnels to sub-second Next.js web applications and cinematic video creative — see how all 5 disciplines interconnect into a single growth engine.
          </p>

          {/* Quick Pillar Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 max-w-4xl mx-auto mb-10 text-xs font-grotesk font-semibold">
            {['Organic SEO', 'Paid Social & PPC', 'Next.js Code', 'Social Media', 'Cinema Video'].map((pill, idx) => (
              <div
                key={pill}
                className={`p-3 rounded-xl bg-[#171717] border border-white/[0.09] flex items-center justify-center text-[#E5E5E5] ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32] mr-2" />
                <span>{pill}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#execution-tree"
              className="btn-secondary text-sm flex items-center gap-2"
            >
              <span>Explore Execution Tree</span>
              <span className="text-[#C8FF32]">↓</span>
            </a>
            <Link
              href="/contact"
              className="btn-primary text-sm"
            >
              Get a Free Blueprint
            </Link>
          </div>
        </div>
      </section>

      <div id="execution-tree">
        <ServiceExecutionTree />
      </div>

      <AgencyPhaseTimeline />

      <AgencyComparisonTable />

      <section className="py-20 sm:py-28 bg-[#050505] border-t border-white/[0.09] text-white select-none relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171717] border border-[#C8FF32]/25 text-[#C8FF32] text-xs font-grotesk font-semibold uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span>Zero Obligation · Direct Strategy Review</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4">
            Ready to inspect your custom <span className="text-[#C8FF32]">growth blueprint?</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#A1A1A1] max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
            Send your current website address or business name. We audit your search rankings, ad funnels, and conversion bottlenecks.
          </p>

          <div className="max-w-md mx-auto mb-6">
            <Link
              href="/contact"
              className="btn-primary w-full inline-flex items-center justify-center gap-2 text-base"
            >
              <span>Get Your Free Strategy Blueprint</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <p className="text-xs font-sans text-[#777777] flex items-center justify-center gap-2">
            <span>Direct partner review · Confidential briefs transmitted to</span>
            <a
              href="mailto:hello@leadedge.agency"
              className="text-[#C8FF32] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>hello@leadedge.agency</span>
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
