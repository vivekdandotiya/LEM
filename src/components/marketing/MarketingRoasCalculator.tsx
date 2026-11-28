'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Calculator,
  TrendingUp,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

interface IndustryMetric {
  name: string;
  icon: string;
  avgConversionRate: number; // e.g. 0.10 for 10%
  avgClientValue: number; // in AUD
  cpc: number; // avg Cost Per Click
  targetRoas: string;
}

const INDUSTRIES: IndustryMetric[] = [
  {
    name: 'Allied Health & Clinics',
    icon: '🩺',
    avgConversionRate: 0.118,
    avgClientValue: 195,
    cpc: 2.85,
    targetRoas: '4.8x – 6.2x',
  },
  {
    name: 'Trades & Home Services',
    icon: '⚡',
    avgConversionRate: 0.134,
    avgClientValue: 1250,
    cpc: 4.2,
    targetRoas: '5.5x – 8.4x',
  },
  {
    name: 'Professional & Legal',
    icon: '⚖️',
    avgConversionRate: 0.082,
    avgClientValue: 2400,
    cpc: 5.8,
    targetRoas: '4.5x – 7.0x',
  },
  {
    name: 'Childcare & Education',
    icon: '🎒',
    avgConversionRate: 0.095,
    avgClientValue: 3200,
    cpc: 3.1,
    targetRoas: '6.0x – 9.2x',
  },
  {
    name: 'E-Commerce & Retail',
    icon: '🛍️',
    avgConversionRate: 0.042,
    avgClientValue: 110,
    cpc: 1.25,
    targetRoas: '3.8x – 5.4x',
  },
];

export function MarketingRoasCalculator() {
  const [adSpend, setAdSpend] = useState<number>(3000);
  const [selectedIndustry, setSelectedIndustry] = useState<number>(0);

  const ind = INDUSTRIES[selectedIndustry];

  // Dynamic calculations based on spend & industry
  const estimatedClicks = Math.round(adSpend / ind.cpc);
  const estimatedInquiries = Math.round(estimatedClicks * ind.avgConversionRate);
  const estimatedRevenue = Math.round(estimatedInquiries * ind.avgClientValue * 0.45); // Assuming 45% close rate on qualified leads
  const calculatedRoas = (estimatedRevenue / adSpend).toFixed(1);

  return (
    <section className="py-20 sm:py-32 bg-[#050505] text-white select-none border-b border-white/[0.09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#C8FF32]/25 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span className="text-xs font-grotesk font-semibold uppercase tracking-[0.2em] text-[#C8FF32]">
              Interactive Return On Ad Spend Simulator
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4">
            Calculate your projected <span className="text-[#C8FF32]">growth volume.</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            See realistic monthly traffic, customer booking volume, and gross revenue projections based on verified industry benchmark performance.
          </p>
        </div>

        <div className="rounded-[24px] bg-[#171717] border border-white/[0.09] p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="mb-8">
                  <label className="text-xs font-grotesk font-semibold uppercase text-[#A1A1A1] tracking-wider block mb-3">
                    Step 1: Select Your Industry Sector
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {INDUSTRIES.map((industry, idx) => {
                      const isSelected = selectedIndustry === idx;
                      return (
                        <button
                          key={industry.name}
                          type="button"
                          onClick={() => setSelectedIndustry(idx)}
                          className={`p-3 rounded-xl text-left border transition-all text-xs font-sans font-semibold flex items-center gap-2 ${
                            isSelected
                              ? 'bg-[#C8FF32] text-[#050505] border-[#C8FF32]'
                              : 'bg-[#0B0B0B] text-[#A1A1A1] border-white/[0.09] hover:border-white/25'
                          }`}
                        >
                          <span className="leading-tight">{industry.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-xs font-grotesk font-semibold uppercase text-[#A1A1A1] tracking-wider">
                      Step 2: Monthly Paid Ad Budget
                    </label>
                    <span className="text-2xl sm:text-3xl font-display font-extrabold text-[#C8FF32]">
                      ${adSpend.toLocaleString('en-AU')}{' '}
                      <span className="text-xs font-sans font-normal text-[#777777]">/ mo</span>
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1000"
                    max="20000"
                    step="500"
                    value={adSpend}
                    onChange={(e) => setAdSpend(Number(e.target.value))}
                    className="w-full h-2.5 bg-[#242424] rounded-lg appearance-none cursor-pointer accent-[#C8FF32]"
                  />

                  <div className="flex items-center justify-between text-[11px] font-mono text-[#777777] mt-2">
                    <span>$1,000 / mo</span>
                    <span>$5,000 / mo</span>
                    <span>$10,000 / mo</span>
                    <span>$20,000 / mo</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0B0B0B] border border-white/[0.08] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-sans text-[#A1A1A1]">
                    <CheckCircle2 className="w-4 h-4 text-[#C8FF32] shrink-0" />
                    <span>0% markup on ad spend. Direct billing via Google &amp; Meta.</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-sans text-[#A1A1A1]">
                    <CheckCircle2 className="w-4 h-4 text-[#C8FF32] shrink-0" />
                    <span>Projections assume conservative 45% closing rates on qualified leads.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="p-8 sm:p-10 rounded-[24px] bg-[#0B0B0B] border border-white/[0.09] text-white relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
                    <span className="text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-wider">
                      Forecasted Monthly Outcomes
                    </span>
                    <span className="text-xs font-mono text-[#777777]">
                      {ind.name}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.08]">
                      <span className="text-[10px] font-mono text-[#777777] uppercase block mb-1">
                        High-Intent Clicks
                      </span>
                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                        {estimatedClicks.toLocaleString('en-AU')}
                      </div>
                      <span className="text-[10px] font-sans text-[#777777]">
                        Avg CPC: ${ind.cpc.toFixed(2)}
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.08]">
                      <span className="text-[10px] font-mono text-[#C8FF32] uppercase block mb-1">
                        Qualified Inquiries
                      </span>
                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#C8FF32]">
                        {estimatedInquiries.toLocaleString('en-AU')}
                      </div>
                      <span className="text-[10px] font-sans text-[#777777]">
                        {(ind.avgConversionRate * 100).toFixed(1)}% Conv Rate
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.08]">
                      <span className="text-[10px] font-mono text-[#777777] uppercase block mb-1">
                        Est. Gross Revenue
                      </span>
                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                        ${estimatedRevenue.toLocaleString('en-AU')}
                      </div>
                      <span className="text-[10px] font-sans text-[#777777]">
                        Avg client value
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.08]">
                      <span className="text-[10px] font-mono text-[#C8FF32] uppercase block mb-1">
                        Estimated ROAS
                      </span>
                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#C8FF32]">
                        {calculatedRoas}x
                      </div>
                      <span className="text-[10px] font-sans text-[#777777]">
                        Target: {ind.targetRoas}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="btn-primary w-full inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <span>Receive This Custom Forecast Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
