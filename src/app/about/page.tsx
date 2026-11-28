import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { VideoHero } from '@/components/shared/VideoHero';
import { AboutTeamCards } from '@/components/about/AboutTeamCards';
import { Testimonials } from '@/components/shared/Testimonials';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import { WhiteDotPattern } from '@/components/ui/WhiteDotPattern';
import { UI_STRINGS } from '@/data/ui-strings';
import { ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — LeadEdge Marketing Agency',
  description:
    'We build practical digital growth where search, creative media, and web development work together.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#0B0B0B] text-white select-none">
      {/* 1. Full-Bleed Studio Hero */}
      <VideoHero
        posterSrc="/images/about/about-hero.webp"
        posterAlt="LeadEdge Marketing Agency Studio"
        heightClass="min-h-[100svh]"
        overlayClass="bg-[#050505]/75"
        staticOnly={true}
      >
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#171717]/90 backdrop-blur-md border border-[#C8FF32]/30 text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] mb-6 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C8FF32]" />
            <span>WHO WE ARE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[0.96] mb-6">
            Built on solid engineering and{' '}
            <span className="text-[#C8FF32]">focus.</span>
          </h1>

          <p className="text-lg sm:text-xl font-sans text-[#A1A1A1] max-w-2xl leading-[1.6] mb-8 font-normal">
            We build digital growth where search, creative media, and code work together.
          </p>

          <a
            href="#our-description"
            className="btn-primary text-sm px-7 py-3.5 rounded-full font-semibold"
          >
            {UI_STRINGS.buttons.ourStory}
          </a>
        </div>
      </VideoHero>

      {/* 2. Our Description — White Micro-Dot Canvas */}
      <section id="our-description" className="relative py-24 sm:py-32 bg-[#FFFFFF] text-[#0B0B0B] border-b border-black/[0.08] overflow-hidden">
        <WhiteDotPattern />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
                <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-[#52525B] font-bold">
                  01 / OUR APPROACH
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#0B0B0B] tracking-tight leading-[1.08] mb-6">
                Growth is not an accident of{' '}
                <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                  vanity metrics.
                </span>
              </h2>

              <p className="text-base sm:text-lg font-sans text-[#52525B] leading-relaxed mb-4">
                We believe durable market leadership is engineered through topical search authority, creative hook diversity, and high-conversion web infrastructure.
              </p>

              <p className="text-sm sm:text-base font-sans text-[#71717A] leading-relaxed">
                By housing search architects, performance media buyers, and full-stack software engineers in one room, we eliminate the friction between strategy and technical execution.
              </p>

              <div className="pt-8 flex items-center gap-6">
                <div>
                  <div className="font-display font-extrabold text-2xl text-[#0B0B0B]">6</div>
                  <div className="font-grotesk text-xs text-[#52525B] uppercase tracking-wider font-semibold">Services</div>
                </div>
                <div className="w-px h-10 bg-black/10" />
                <div>
                  <div className="font-display font-extrabold text-2xl text-[#0B0B0B]">100%</div>
                  <div className="font-grotesk text-xs text-[#52525B] uppercase tracking-wider font-semibold">Custom Code</div>
                </div>
                <div className="w-px h-10 bg-black/10" />
                <div>
                  <div className="inline-block px-2 py-0.5 rounded bg-[#0B0B0B] text-[#C8FF32] font-display font-extrabold text-xl">Zero</div>
                  <div className="font-grotesk text-xs text-[#52525B] uppercase tracking-wider font-semibold mt-0.5">Vanity Fluff</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-[24px] overflow-hidden bg-[#141414] border border-black/15 shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
                <Image
                  src="/images/about/about-team-table.webp"
                  alt="LeadEdge strategy table in natural light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-[16px] bg-[#171717]/90 backdrop-blur-md border border-white/[0.09]">
                  <div className="text-xs font-grotesk uppercase text-[#C8FF32] tracking-wider font-semibold">
                    How We Work
                  </div>
                  <div className="text-xs font-display font-bold text-white mt-0.5">
                    Cross-functional planning session
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How Our Team Works */}
      <AboutTeamCards />

      {/* 4. Testimonials */}
      <Testimonials theme="white-dotted" />

      {/* 5. Final CTA Banner */}
      <section className="relative py-20 sm:py-28 bg-[#0B0B0B] border-t border-white/[0.09] text-center overflow-hidden">
        <MetallicEnvironment />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] font-semibold block mb-3">
            NEXT STEPS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
            Ready to grow your digital presence?
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#A1A1A1] max-w-lg mx-auto mb-8 leading-relaxed">
            Schedule a confidential technical audit and commercial strategy consultation.
          </p>
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2 text-xs px-7 py-3.5 rounded-full font-semibold group"
          >
            <span>{UI_STRINGS.buttons.bookCall}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
