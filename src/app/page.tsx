import React from 'react';
import type { Metadata } from 'next';
import { HomeHero } from '@/components/hero/HomeHero';
import { HomeServicesCards } from '@/components/home/HomeServicesCards';
import { Testimonials } from '@/components/shared/Testimonials';
import { BrandPartnerMarquee } from '@/components/home/BrandPartnerMarquee';
import { AiQuerySection } from '@/components/home/AiQuerySection';

export const metadata: Metadata = {
  title: 'LeadEdge — MARKETING AGENCY | Strategy, Creativity & Growth',
  description:
    'Built to Lead. Made to Grow. LeadEdge Marketing Agency combines strategy, creativity, and technology to build brands, generate leads, and deliver measurable business growth.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#0B0B0B] text-white">
      <HomeHero />
      <HomeServicesCards />
      <Testimonials theme="dark" />
      <BrandPartnerMarquee />
      <AiQuerySection />
    </main>
  );
}
