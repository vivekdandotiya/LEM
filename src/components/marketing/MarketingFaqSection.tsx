'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import Link from 'next/link';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'Why do you charge a flat monthly fee instead of a percentage of ad spend?',
    answer:
      'When agencies charge 15–20% of your ad spend, their incentive is to encourage you to spend more money, regardless of whether it increases your profitability. With Lead Edge, you pay Google and Meta directly from your own credit card at cost. Our flat management fee aligns our incentives with yours: driving the maximum number of booked customers at the lowest possible acquisition cost.',
  },
  {
    question: 'How quickly will our Google Ads and Meta Ads start generating customer inquiries?',
    answer:
      'Google Search campaigns often produce inbound inquiries within the first 48 to 72 hours of going live, because they target active buyers searching right now. Meta Paid Social reels typically require 5 to 7 days of algorithmic learning to optimize audience delivery and test the winning creative hooks. In our 14-day sprint, all tracking and campaigns are fully firing by Day 14.',
  },
  {
    question: 'Do I own my Google Ads account, Meta Business Manager, and creative assets?',
    answer:
      'Yes, 100%. Many agencies build campaigns inside proprietary master accounts, effectively holding your data hostage if you ever leave. With Lead Edge, everything is set up inside your own business accounts. You retain full administrative access, conversion pixels, domain verification, and copyright over all video and design assets unconditionally.',
  },
  {
    question: 'How do you accurately track return on ad spend after Apple’s iOS 14+ privacy updates?',
    answer:
      'Browser cookies now lose up to 35% of conversion events due to mobile ad-blockers and Safari ITP. We solve this by engineering server-to-server Conversions API (CAPI) pipelines on Cloudflare and AWS. Customer actions are encrypted and sent directly from our cloud server to Meta and Google, delivering a 9.8/10 Event Match Quality score and pristine attribution in Looker Studio.',
  },
  {
    question: 'What is the minimum recommended monthly ad budget for an Australian small business?',
    answer:
      'For local Australian businesses (such as trades, clinics, and professional services), we typically recommend starting with $1,000 to $2,500 per month in direct Google & Meta spend. This provides enough daily click volume for the algorithms to optimize bidding and deliver steady customer inquiries without overextending capital.',
  },
  {
    question: 'Is there a long-term contract lock-in?',
    answer:
      'Never. All Lead Edge marketing retainers operate on month-to-month terms. We earn your business every 30 days through verified conversion data and booked revenue. If you ever need to pause or cancel, you can do so with zero exit penalties.',
  },
];

export function MarketingFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 sm:py-32 bg-[#0B0B0B] text-white select-none border-b border-white/[0.09]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171717] border border-[#C8FF32]/25 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span className="text-xs font-grotesk font-semibold uppercase tracking-[0.2em] text-[#C8FF32]">
              Straight Answers
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4">
            Frequently asked questions.
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            Everything you need to know about our transparent retainers, tracking, and ownership.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-[18px] bg-[#171717] border overflow-hidden transition-all ${
                  isOpen ? 'border-[#C8FF32]/40' : 'border-white/[0.09]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-white hover:text-[#C8FF32] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C8FF32] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 text-xs sm:text-sm font-sans text-[#A1A1A1] leading-relaxed border-t border-white/[0.08] pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm font-sans text-[#A1A1A1]">
            Have a specific scenario or multi-location requirement?{' '}
            <Link href="/contact" className="text-[#C8FF32] font-semibold underline hover:text-white">
              Ask us on a 15-minute call
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
