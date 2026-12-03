import React from 'react';
import type { Metadata } from 'next';
import { PricingExperience } from '@/components/pricing/PricingExperience';

export const metadata: Metadata = {
  title: 'Pricing — 7-Day Free Trial & Flexible $10/hr Plans | LeadEdge Marketers',
  description:
    'Start with a 7-day free trial to see our creative thinking and quality. Flexible $10/hr weekly plans starting at 5 hours/week across Social Media, SEO, Web Development, Email Marketing, and Paid Ads.',
  alternates: {
    canonical: '/pricing',
  },
};

export default function PricingPage() {
  return <PricingExperience />;
}
