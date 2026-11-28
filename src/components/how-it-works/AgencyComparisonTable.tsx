'use client';

import React from 'react';
import { Check, X, Sparkles, HelpCircle } from 'lucide-react';
import Link from 'next/link';

interface ComparisonRow {
  dimension: string;
  traditional: string;
  freelancer: string;
  leadEdge: string;
  isLeadEdgeSuperior?: boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Turnaround to Live Launch',
    traditional: '8–16 weeks of endless onboarding & meetings',
    freelancer: '3–6 weeks depending on availability',
    leadEdge: '14 Days flat from kickoff to live campaigns & web',
    isLeadEdgeSuperior: true,
  },
  {
    dimension: 'Commercial Terms',
    traditional: 'Hidden ad spend markups & restrictive 12-month lock-ins',
    freelancer: 'Hourly billing with unpredictable scope creep',
    leadEdge: 'Transparent agreement with 0% ad spend markup & zero lock-ins',
    isLeadEdgeSuperior: true,
  },
  {
    dimension: 'Multi-Service Integration',
    traditional: 'Siloed departments that rarely coordinate',
    freelancer: 'Single discipline only (Web only or Ads only)',
    leadEdge: 'Interconnected tree: SEO + Ads + Code + Cinema Video',
    isLeadEdgeSuperior: true,
  },
  {
    dimension: 'Tech Stack & Page Speed',
    traditional: 'Bloated WordPress or Webflow templates (Lighthouse 30-50)',
    freelancer: 'Generic templates or unoptimized builder themes',
    leadEdge: 'Next.js 15 React Server Components at the Edge (0.4s load)',
    isLeadEdgeSuperior: true,
  },
  {
    dimension: 'Conversion Tracking & Attribution',
    traditional: 'Basic browser pixel prone to 35% iOS data loss',
    freelancer: 'Usually not configured or broken',
    leadEdge: 'Server-Side CAPI (Meta & Google) with 9.8/10 match score',
    isLeadEdgeSuperior: true,
  },
  {
    dimension: 'Creative Hook Testing',
    traditional: '1–2 static image assets per quarter',
    freelancer: 'Stock imagery with generic Canva text overlays',
    leadEdge: '10+ weekly vertical video hooks, UGC & 4K cinematic assets',
    isLeadEdgeSuperior: true,
  },
  {
    dimension: 'Account & Asset Ownership',
    traditional: 'Locked in proprietary agency ad accounts or CMS',
    freelancer: 'Personal accounts with transfer risks',
    leadEdge: '100% Client Ownership. Full code, domain & ad accounts',
    isLeadEdgeSuperior: true,
  },
  {
    dimension: 'Contract Lock-In',
    traditional: '6–12 month binding contracts with heavy exit penalties',
    freelancer: 'Informal or hourly commitments',
    leadEdge: 'Month-to-month. Cancel anytime with zero exit penalties',
    isLeadEdgeSuperior: true,
  },
];

export function AgencyComparisonTable() {
  return (
    <section className="py-20 sm:py-32 bg-[#0B0B0B] text-white select-none border-b border-white/[0.09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171717] border border-[#C8FF32]/25 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span className="text-xs font-grotesk font-semibold uppercase tracking-[0.2em] text-[#C8FF32]">
              The Agency Landscape
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4">
            Why growth brands switch to <span className="text-[#C8FF32]">LeadEdge.</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            See how our multi-service execution architecture compares to traditional agencies and fragmented solo freelancers.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[24px] border border-white/[0.09] bg-[#171717] shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/[0.09]">
                <th className="p-6 sm:p-8 font-grotesk text-xs uppercase tracking-wider text-[#777777] font-semibold w-1/4">
                  Evaluation Dimension
                </th>
                <th className="p-6 sm:p-8 font-sans font-semibold text-base text-[#777777] bg-white/[0.02] w-1/4">
                  Traditional Agencies
                </th>
                <th className="p-6 sm:p-8 font-sans font-semibold text-base text-[#777777] w-1/4">
                  Solo Freelancers
                </th>
                <th className="p-6 sm:p-8 font-display font-extrabold text-base sm:text-lg text-white bg-[#C8FF32]/[0.06] w-1/4 border-l border-r border-[#C8FF32]/20 relative">
                  <div className="flex items-center gap-1.5 text-[#C8FF32] text-xs font-grotesk font-semibold uppercase mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Interconnected Model</span>
                  </div>
                  LeadEdge
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08] text-xs sm:text-sm">
              {COMPARISON_ROWS.map((row, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-6 sm:p-8 font-sans font-semibold text-white">
                    {row.dimension}
                  </td>

                  <td className="p-6 sm:p-8 text-[#A1A1A1] bg-white/[0.01]">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-[#777777] shrink-0 mt-0.5" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>

                  <td className="p-6 sm:p-8 text-[#A1A1A1]">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-[#777777] shrink-0 mt-0.5" />
                      <span>{row.freelancer}</span>
                    </div>
                  </td>

                  <td className="p-6 sm:p-8 font-sans font-medium text-white bg-[#C8FF32]/[0.04] border-l border-r border-[#C8FF32]/15">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#C8FF32] shrink-0 mt-0.5" />
                      <span className="font-semibold">{row.leadEdge}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2 text-sm sm:text-base"
          >
            <span>Compare Your Current Agency Stack</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
