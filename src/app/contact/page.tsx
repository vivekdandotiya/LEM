import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { ContactForm } from '@/components/contact/ContactForm';
import { LeadEdgeLogo } from '@/components/brand/LeadEdgeLogo';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import {
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact & Executive Consultation — LeadEdge Marketing Agency',
  description:
    'Initiate a strategic consultation with LeadEdge Marketing Agency. Senior partners evaluate your search rankings, ad funnels, and web architecture within 24 business hours.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="pt-28 sm:pt-36 pb-24 sm:pb-32 bg-[#0B0B0B] text-white min-h-screen select-none border-b border-white/[0.09] relative overflow-hidden">
      <MetallicEnvironment />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* HEADER ROW */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#C8FF32]/25 text-xs font-grotesk font-semibold uppercase tracking-[0.18em] text-[#C8FF32] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF32]" />
            <span>Direct Partner Access · 24-Hour Evaluation</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.04] mb-5">
            Start your strategic <span className="text-[#C8FF32]">growth brief.</span>
          </h1>

          <p className="text-base sm:text-xl font-sans text-[#A1A1A1] leading-relaxed">
            Senior partners evaluate every inbound brief within 24 business hours. Receive an objective growth blueprint before committing a single dollar.
          </p>
        </div>

        {/* TWO-COLUMN WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT 5 COLS */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden border border-white/[0.09] bg-[#171717] shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              <Image
                src="/images/pages/P11-contact-hero-4x5.webp"
                alt="LeadEdge executive advisory consultation suite"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 to-transparent pointer-events-none" />

              <div className="absolute top-5 left-5">
                <LeadEdgeLogo variant="horizontal" size="xs" showDescriptor={false} />
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white text-xs font-mono">
                <div>
                  <span className="text-[10px] text-[#C8FF32] uppercase block font-bold tracking-wider">
                    STRATEGY ADVISORY
                  </span>
                  <span className="font-display font-bold text-sm text-white">
                    London · Sydney · Global
                  </span>
                </div>
                <span className="bg-[#171717]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white border border-white/15">
                  Active Practice
                </span>
              </div>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3">
              <div className="p-5 rounded-[20px] bg-[#171717] border border-white/[0.09] flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#242424] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#C8FF32]" />
                </div>
                <div>
                  <span className="text-[10px] font-grotesk uppercase tracking-wider text-[#777777] block font-semibold">
                    Direct Partner Desk
                  </span>
                  <a
                    href="mailto:hello@leadedge.agency"
                    className="text-sm sm:text-base font-sans font-bold text-white hover:text-[#C8FF32] transition-colors"
                  >
                    hello@leadedge.agency
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-[20px] bg-[#171717] border border-white/[0.09] flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#242424] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#C8FF32]" />
                </div>
                <div>
                  <span className="text-[10px] font-grotesk uppercase tracking-wider text-[#777777] block font-semibold">
                    Evaluation SLA &amp; Availability
                  </span>
                  <span className="text-sm font-sans font-semibold text-white">
                    Mon – Fri, 09:00 – 18:00 GMT (24h Review)
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-[20px] bg-[#171717] border border-white/[0.09] flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#242424] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#C8FF32]" />
                </div>
                <div>
                  <span className="text-[10px] font-grotesk uppercase tracking-wider text-[#777777] block font-semibold">
                    Headquarters
                  </span>
                  <span className="text-sm font-sans font-semibold text-white">
                    100 Bishopsgate, London · Barangaroo, Sydney
                  </span>
                </div>
              </div>
            </div>

            {/* Guarantees */}
            <div className="p-6 rounded-[24px] bg-[#171717] border border-white/[0.09] text-white shadow-[0_20px_60px_rgba(0,0,0,0.40)] relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#C8FF32]" />
                  <span className="text-xs font-grotesk font-semibold uppercase tracking-wider text-[#C8FF32]">
                    Our Consultation Standards
                  </span>
                </div>

                <div className="space-y-3 text-xs font-sans">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C8FF32] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">100% Unconditional Ownership</span>
                      <span className="text-[#A1A1A1]">
                        All audit findings, competitor data, and keyword taxonomies remain yours to keep.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C8FF32] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Zero Sales Rep Pressure</span>
                      <span className="text-[#A1A1A1]">
                        You communicate directly with senior growth practitioners, never commissioned callers.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C8FF32] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Rapid 14-Day Launch Speed</span>
                      <span className="text-[#A1A1A1]">
                        When approved, your campaigns and web infrastructure go live in two weeks flat.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Consultation Brief Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
