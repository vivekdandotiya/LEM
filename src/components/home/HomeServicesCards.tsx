'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  TrendingUp,
  Sparkles,
  ShoppingBag,
  Zap,
  Mail,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

interface ServiceShowcaseItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  icon: React.ReactNode;
  featured?: boolean;
}

const SERVICES: ServiceShowcaseItem[] = [
  {
    id: 'digital-marketing',
    index: '01',
    tag: 'STRATEGY & GROWTH',
    title: 'Full-Funnel Digital Growth',
    description:
      'Unified search, creative, and conversion architecture built to turn attention into compounding pipeline revenue.',
    metric: '+340%',
    metricLabel: 'Qualified Organic Pipeline',
    href: '/services',
    imageSrc: '/images/about/team-1.webp',
    imageAlt: 'LeadEdge full-funnel growth strategy',
    icon: <TrendingUp className="w-5 h-5 text-[#C8FF32]" />,
    featured: true,
  },
  {
    id: 'paid-ads',
    index: '02',
    tag: 'PAID ACQUISITION',
    title: 'Performance Paid Media',
    description:
      'High-intent Google Search and creative-first Meta campaigns engineered strictly around verified return on ad spend.',
    metric: '3.8x',
    metricLabel: 'Average Blended ROAS',
    href: '/services/ppc',
    imageSrc: '/images/subservices/ppc/campaign-strategy-after.jpg',
    imageAlt: 'Performance paid media funnel architecture',
    icon: <Zap className="w-5 h-5 text-[#C8FF32]" />,
  },
  {
    id: 'local-seo',
    index: '03',
    tag: 'SEARCH AUTHORITY',
    title: 'Technical & Local SEO',
    description:
      'Clean semantic site architecture, Core Web Vitals speed, and Google Map Pack dominance for high-intent buyers.',
    metric: '#1',
    metricLabel: 'Map Pack & Category Rank',
    href: '/services/seo',
    imageSrc: '/images/subservices/seo/local-seo-after.jpg',
    imageAlt: 'Local SEO store ranking and 5-star map authority',
    icon: <MapPin className="w-5 h-5 text-[#C8FF32]" />,
  },
  {
    id: 'social-media',
    index: '04',
    tag: 'CREATIVE STUDIO',
    title: 'Social Media & Video Craft',
    description:
      'Scroll-stopping vertical storytelling, founder-led reels, and editorial creative systems that build category trust.',
    metric: '10+',
    metricLabel: 'Weekly Creative Tests',
    href: '/services/social-media',
    imageSrc: '/images/subservices/social/content-planning-after.jpg',
    imageAlt: 'Social media editorial studio production',
    icon: <Sparkles className="w-5 h-5 text-[#C8FF32]" />,
  },
  {
    id: 'ecommerce',
    index: '05',
    tag: 'WEB & COMMERCE',
    title: 'High-Converting Web Platforms',
    description:
      'Custom Next.js web builds and ecommerce storefronts engineered for sub-second speed and frictionless checkout.',
    metric: '0.4s',
    metricLabel: 'Median Mobile Load Time',
    href: '/services/web-development',
    imageSrc: '/images/subservices/web/nextjs-apps-after.jpg',
    imageAlt: 'Custom high-converting Next.js web architecture',
    icon: <ShoppingBag className="w-5 h-5 text-[#C8FF32]" />,
    featured: true,
  },
  {
    id: 'retention',
    index: '06',
    tag: 'LIFECYCLE CRM',
    title: 'Lifecycle & Email Retention',
    description:
      'Automated segmentation flows and behavioral retention sequences that maximize lifetime customer value.',
    metric: '99.4%',
    metricLabel: 'Inbox Deliverability Rate',
    href: '/services/email-marketing',
    imageSrc: '/images/subservices/email/automated-flows-after.jpg',
    imageAlt: 'Lifecycle retention automation workflows',
    icon: <Mail className="w-5 h-5 text-[#C8FF32]" />,
  },
];

export function HomeServicesCards() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#FFFFFF] text-[#0B0B0B] select-none border-t border-black/[0.08] overflow-hidden">
      {/* Subtle White-Canvas Architectural Micro-Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, rgba(11, 11, 11, 0.12) 1px, transparent 1.2px)',
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
              <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-[#52525B]">
                WHAT WE DO
              </span>
            </div>
            <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#0B0B0B] leading-[1.08] text-[clamp(2.25rem,4.2vw,3.85rem)]">
              Simple services to{' '}
              <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                grow your business.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="font-sans text-sm sm:text-base text-[#52525B] max-w-sm lg:text-right leading-relaxed">
              Here is everything our team handles for you—from getting found on Google and running ads to building your website.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 text-sm font-sans font-bold text-[#0B0B0B] hover:opacity-80 transition-opacity group"
            >
              <span>Explore All Services</span>
              <span className="w-7 h-7 rounded-full bg-[#0B0B0B] text-[#C8FF32] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {SERVICES.map((service) => {
            const colSpan = service.featured
              ? 'md:col-span-12 lg:col-span-7'
              : 'md:col-span-6 lg:col-span-5';

            return (
              <Link
                key={service.id}
                href={service.href}
                className={`${colSpan} group relative rounded-[20px] bg-[#141414] border border-black/15 hover:border-[#C8FF32]/60 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ease-editorial hover:-translate-y-1 shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_24px_56px_rgba(0,0,0,0.22)] overflow-hidden min-h-[340px] sm:min-h-[360px]`}
              >
                {/* Top Row: Index + Line Icon + Tag */}
                <div className="relative z-10 flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#242424] border border-white/[0.09] group-hover:border-[#C8FF32]/40 flex items-center justify-center transition-colors">
                      {service.icon}
                    </div>
                    <span className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] group-hover:text-[#A1A1A1] transition-colors">
                      {service.index} / {service.tag}
                    </span>
                  </div>

                  <span className="w-9 h-9 rounded-full bg-[#242424] border border-white/[0.09] group-hover:bg-[#C8FF32] group-hover:border-[#C8FF32] text-white group-hover:text-[#050505] flex items-center justify-center transition-all duration-200">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Middle Split / Editorial Content */}
                <div
                  className={`relative z-10 grid gap-6 items-end ${
                    service.featured ? 'grid-cols-1 sm:grid-cols-12' : 'grid-cols-1'
                  }`}
                >
                  <div className={service.featured ? 'sm:col-span-7' : ''}>
                    <h3 className="font-display font-bold text-2xl sm:text-[1.65rem] text-white tracking-tight leading-snug mb-3 group-hover:text-[#C8FF32] transition-colors">
                      {service.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-[15px] text-[#A1A1A1] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {service.featured && (
                    <div className="sm:col-span-5 relative h-40 sm:h-44 rounded-xl overflow-hidden border border-white/[0.09] bg-[#0B0B0B]">
                      <Image
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        fill
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover grayscale-[35%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
                    </div>
                  )}
                </div>

                {/* Bottom Metric Hairline */}
                <div className="relative z-10 mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display font-extrabold text-xl sm:text-2xl text-[#C8FF32] tracking-tight">
                      {service.metric}
                    </span>
                    <span className="text-xs font-sans text-[#777777]">
                      {service.metricLabel}
                    </span>
                  </div>
                  <span className="text-xs font-sans font-medium text-[#A1A1A1] group-hover:text-white transition-colors">
                    Learn more
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
