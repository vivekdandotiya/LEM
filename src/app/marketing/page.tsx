import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { MarketingHeroSimulator } from '@/components/marketing/MarketingHeroSimulator';
import { MarketingRoasCalculator } from '@/components/marketing/MarketingRoasCalculator';
import { MarketingChannelPillars } from '@/components/marketing/MarketingChannelPillars';
import { MarketingFaqSection } from '@/components/marketing/MarketingFaqSection';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';

export const metadata: Metadata = {
  title: 'Small Business Marketing — Google Ads, Meta Paid Social & Local SEO | Lead Edge Marketers',
  description:
    'More of the right customers finding, choosing, and booking you. Transparent Google Ads STAG campaigns, Meta Paid Social Reels, Google Maps Local 3-Pack, and Server-Side CAPI tracking.',
  alternates: {
    canonical: '/marketing',
  },
};

export default function MarketingPage() {
  return (
    <main className="bg-[#0B0B0B] text-white select-none">
      {/* 1. Interactive Multi-Channel Simulator Hero */}
      <MarketingHeroSimulator />

      {/* 2. Interactive Return on Ad Spend (ROAS) & Revenue Growth Calculator */}
      <MarketingRoasCalculator />

      {/* 3. The 4 Full-Funnel Acquisition Engines Breakdown */}
      <MarketingChannelPillars />

      {/* 4. Frequently Asked Questions */}
      <MarketingFaqSection />

      {/* 5. Bottom Strategy Consultation Blueprint Banner */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/[0.09] text-white select-none relative overflow-hidden">
        <MetallicEnvironment />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#C8FF32]/25 text-[#C8FF32] text-xs font-grotesk font-semibold uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span>Free 15-Minute Strategy Review · Zero Obligation</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4">
            Ready to capture more <span className="text-[#C8FF32]">high-intent customers?</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#A1A1A1] max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
            Send your current website address or Google Business profile. We audit your search presence, competitor ads, and booking friction, then present a tailored growth roadmap.
          </p>

          <div className="max-w-md mx-auto mb-6">
            <Link
              href="/contact"
              className="btn-primary w-full inline-flex items-center justify-center gap-2 text-base"
            >
              <span>Book Your Free 15-Minute Strategy Call</span>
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
