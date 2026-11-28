'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ServiceItem } from '@/data/services';
import { HeroTextAnimation, HeroAnimationVariant } from '@/components/shared/HeroTextAnimation';
import { ServiceApproachSection } from '@/components/services/ServiceApproachSection';
import { WorkCard } from '@/components/shared/WorkCard';
import { Lightbox, LightboxItem } from '@/components/shared/Lightbox';
import { ServiceFaqSection } from '@/components/services/ServiceFaqSection';
import { MetallicEnvironment } from '@/components/hero/MetallicEnvironment';
import { WhiteDotPattern } from '@/components/ui/WhiteDotPattern';
import { getServiceFaqs } from '@/data/content/faqs';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface ServicePageTemplateProps {
  service: ServiceItem;
}

interface StepPreviewItem {
  number: string;
  name: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  deliverable: string;
}

interface ServiceConfig {
  animationVariant: HeroAnimationVariant;
  stepTransitionStyle: string;
  heroHeadline: string;
  heroItalicWord?: string;
  heroTagline: string;
  heroImage: string;
  heroImageAlt: string;
  statementHeading: string;
  statementText: string;
  steps: StepPreviewItem[];
  relatedWorks: LightboxItem[];
}

const SERVICE_CONFIGS: Record<string, ServiceConfig> = {
  seo: {
    animationVariant: 'split-reveal',
    stepTransitionStyle: 'lens',
    heroHeadline: 'Turn search visibility into sustainable business',
    heroItalicWord: 'growth.',
    heroTagline: 'Topical authority maps and technical crawl architecture compounding organic revenue.',
    heroImage: '/images/subservices/seo/on-page-seo-after.jpg',
    heroImageAlt: 'LeadEdge technical SEO and crawl analytics workstation',
    statementHeading: 'Compounding search equity beats transactional keywords.',
    statementText:
      "We build comprehensive topical entity maps, resolve technical crawl bottlenecks, and compound organic revenue visibility.",
    steps: [
      {
        number: '01',
        name: 'Technical Crawl Audit',
        description: 'Comprehensive audit of server response headers, crawl efficiency, and Core Web Vitals bottlenecks.',
        image: {
          src: '/images/services/seo/seo-audit.webp',
          alt: 'Technical SEO crawl analysis interface',
        },
        deliverable: 'Crawl Architecture Report',
      },
      {
        number: '02',
        name: 'Topical Entity Mapping',
        description: 'Semantic entity graphs and keyword clusters engineered to establish domain topical dominance.',
        image: {
          src: '/images/subservices/seo/on-page-seo-after.jpg',
          alt: 'Topical entity authority cluster architecture',
        },
        deliverable: 'Topical Entity Schema',
      },
      {
        number: '03',
        name: 'Editorial Authority Links',
        description: 'High-tier digital PR and organic editorial placements that build genuine domain trust.',
        image: {
          src: '/images/subservices/seo/off-page-seo-after.jpg',
          alt: 'Editorial outreach network and digital PR roadmap',
        },
        deliverable: 'Editorial Placements',
      },
      {
        number: '04',
        name: 'Revenue Analytics Tracking',
        description: 'Transparent attribution pipelines connecting organic search impressions directly to closed revenue.',
        image: {
          src: '/images/services/seo/seo-reporting.webp',
          alt: 'Organic search revenue attribution dashboard',
        },
        deliverable: 'Revenue Attribution Model',
      },
    ],
    relatedWorks: [
      {
        id: 'w-seo-1',
        brand: 'Quollhill Commercial',
        title: 'Local Map Pack Conquest',
        category: 'SEO / Local Search',
        image: '/images/subservices/seo/local-seo-after.jpg',
        description: 'Captured #1 Google Maps dominance across 12 commercial service zones in 90 days.',
        year: '2026',
      },
      {
        id: 'w-seo-2',
        brand: 'Vanguard Health',
        title: 'Topical Authority Architecture',
        category: 'SEO / Technical',
        image: '/images/subservices/seo/on-page-seo-after.jpg',
        description: 'Sub-second rendering optimization and crawl bottleneck elimination.',
        year: '2026',
      },
      {
        id: 'w-seo-3',
        brand: 'Equinox Retail',
        title: 'Editorial Link Strategy',
        category: 'SEO / Digital PR',
        image: '/images/subservices/seo/off-page-seo-after.jpg',
        description: 'High-tier digital PR placements establishing compounding organic search equity.',
        year: '2026',
      },
    ],
  },

  ppc: {
    animationVariant: 'kinetic-counter',
    stepTransitionStyle: 'feed',
    heroHeadline: "Stop wasting money on ads that don't",
    heroItalicWord: 'convert.',
    heroTagline: 'High-converting paid acquisition funnels powered by algorithmic bidding and creative diversity.',
    heroImage: '/images/subservices/ppc/campaign-strategy-after.jpg',
    heroImageAlt: 'Performance paid acquisition funnel architecture',
    statementHeading: 'Algorithmic targeting demands creative hook diversity.',
    statementText:
      "We engineer high-converting paid funnels across Google and Meta powered by algorithmic audience modeling and hook diversity.",
    steps: [
      {
        number: '01',
        name: 'Algorithmic Audience Modeling',
        description: 'First-party data modeling and predictive lookalikes aligned to buyer lifetime value.',
        image: {
          src: '/images/services/meta-ads/meta-testing.webp',
          alt: 'Predictive audience modeling matrix',
        },
        deliverable: 'Audience Strategy Matrix',
      },
      {
        number: '02',
        name: 'Creative Hook Diversity',
        description: 'Multi-angle video hooks and static creatives engineered for rapid algorithmic testing.',
        image: {
          src: '/images/services/meta-ads/meta-creative.webp',
          alt: 'High-performance video hook creative',
        },
        deliverable: 'Creative Hook Matrix',
      },
      {
        number: '03',
        name: 'Bid & Budget Optimization',
        description: 'Automated bidding rules and flexible budget allocation scaling high-performing ad sets.',
        image: {
          src: '/images/subservices/ppc/campaign-strategy-after.jpg',
          alt: 'Flexible budget allocation and bidding rules',
        },
        deliverable: 'Bidding Engine Rules',
      },
      {
        number: '04',
        name: 'First-Party Conversion API',
        description: 'Server-side tracking and transparent ROAS attribution avoiding signal loss.',
        image: {
          src: '/images/hero/hero-13-northpath-laptop-code-9x16.webp',
          alt: 'Server-side conversion API telemetry',
        },
        deliverable: 'Server-Side CAPI Setup',
      },
    ],
    relatedWorks: [
      {
        id: 'w-ppc-1',
        brand: 'StrideFit Athletic',
        title: 'High-Retention Vertical Video Ad',
        category: 'PPC / Paid Social',
        image: '/images/hero/hero-04-stridefit-runner-4x5.webp',
        description: 'Targeted Meta campaign driving qualified customer acquisition at scale.',
        year: '2026',
      },
      {
        id: 'w-ppc-2',
        brand: 'Lumen Fine Jewelry',
        title: 'Luxury E-Commerce Direct Response',
        category: 'PPC / Google & Meta',
        image: '/images/hero/hero-17-lumen-gold-ring-4x5.webp',
        description: 'High-intent shopping and social retargeting matrix.',
        year: '2026',
      },
      {
        id: 'w-ppc-3',
        brand: 'KROMA Botanical Skincare',
        title: 'Editorial Multi-Angle Creative',
        category: 'PPC / Creative',
        image: '/images/home/showcase-06-botanical-brand.webp',
        description: 'Multi-variant ad creatives optimized for conversion.',
        year: '2026',
      },
    ],
  },

  'social-media': {
    animationVariant: 'blur-dissolve',
    stepTransitionStyle: 'stories',
    heroHeadline: 'Turn passive scrollers into passionate brand',
    heroItalicWord: 'advocates.',
    heroTagline: 'Structured editorial calendars, high-retention vertical reels, and proactive community engagement.',
    heroImage: '/images/subservices/social/account-profile-after.jpg',
    heroImageAlt: 'Social media editorial production suite',
    statementHeading: 'Authentic engagement builds lasting brand gravity.',
    statementText:
      'Transform passive scrollers into loyal brand advocates through structured editorial calendars, high-retention vertical video, and proactive community engagement.',
    steps: [
      {
        number: '01',
        name: 'Editorial Content Blueprint',
        description: 'Monthly content architecture aligning brand storytelling with cultural micro-trends.',
        image: {
          src: '/images/services/social-media/social-calendar.webp',
          alt: 'Monthly social editorial calendar',
        },
        deliverable: 'Editorial Monthly Blueprint',
      },
      {
        number: '02',
        name: 'High-Retention Vertical Video',
        description: 'Cinematic 9:16 reels engineered with strong hooks and engaging pacing.',
        image: {
          src: '/images/services/social-media/social-production.webp',
          alt: 'Vertical reel production workflow',
        },
        deliverable: 'Reels Production Pipeline',
      },
      {
        number: '03',
        name: 'Community Care & Moderation',
        description: 'Proactive comment response, DM triage, and real-time social community management.',
        image: {
          src: '/images/services/social-media/social-community.webp',
          alt: 'Real-time community engagement interface',
        },
        deliverable: 'Community Care Protocol',
      },
      {
        number: '04',
        name: 'Organic Engagement Analytics',
        description: 'Monthly engagement analytics and follower sentiment tracking.',
        image: {
          src: '/images/services/social-media/social-growth.webp',
          alt: 'Social sentiment analytics report',
        },
        deliverable: 'Sentiment & Growth Report',
      },
    ],
    relatedWorks: [
      {
        id: 'w-soc-1',
        brand: 'Ember Coffee Roasters',
        title: 'Warm Editorial Social Campaign',
        category: 'Social / Video',
        image: '/images/services/social-media/social-calendar.webp',
        description: 'Organic Instagram reel campaign celebrating artisanal coffee craftsmanship.',
        year: '2026',
      },
      {
        id: 'w-soc-2',
        brand: 'Zenith Audio',
        title: 'Acoustic Product Launch Series',
        category: 'Social / Creative',
        image: '/images/services/social-media/social-production.webp',
        description: 'Tactile editorial stills and short-form video series.',
        year: '2026',
      },
      {
        id: 'w-soc-3',
        brand: 'Solace Botanicals',
        title: 'Skincare Minimalist Aesthetics',
        category: 'Social / Stills',
        image: '/images/services/social-media/social-community.webp',
        description: 'Clean botanical aesthetic campaign generating community resonance.',
        year: '2026',
      },
    ],
  },

  'web-development': {
    animationVariant: 'wipe-up',
    stepTransitionStyle: 'browser',
    heroHeadline: 'Sub-second speed engineered for modern digital',
    heroItalicWord: 'conversion.',
    heroTagline: 'Custom Next.js web applications delivering sub-second load times and fluid geometry.',
    heroImage: '/images/subservices/web/nextjs-apps-after.jpg',
    heroImageAlt: 'Next.js custom engineering workspace',
    statementHeading: 'Engineered performance is the greatest conversion lever.',
    statementText:
      'Custom, high-performance web applications built on Next.js. Engineered for sub-second load times, fluid device geometry, and clean conversion funnels.',
    steps: [
      {
        number: '01',
        name: 'Information Architecture',
        description: 'Component mapping, schema design, and user conversion pathway blueprinting.',
        image: {
          src: '/images/pages/P07-services-web-hero-16x9.webp',
          alt: 'Web architecture component blueprint',
        },
        deliverable: 'System Architecture Blueprint',
      },
      {
        number: '02',
        name: 'Next.js Frontend Engineering',
        description: 'TypeScript architecture, server components, and Tailwind styling with zero template bloat.',
        image: {
          src: '/images/subservices/web/nextjs-apps-after.jpg',
          alt: 'High-performance Next.js code interface',
        },
        deliverable: 'Production Next.js Codebase',
      },
      {
        number: '03',
        name: 'Core Web Vitals Optimization',
        description: 'Strict asset optimization, script lazy loading, and sub-second Largest Contentful Paint.',
        image: {
          src: '/images/services/seo/seo-network.webp',
          alt: 'Global edge CDN and Core Web Vitals architecture',
        },
        deliverable: 'Core Vitals Scorecard',
      },
      {
        number: '04',
        name: 'Zero-Downtime Deployment',
        description: 'Automated CI/CD pipelines, edge CDN caching, and automated regression testing.',
        image: {
          src: '/images/services/web-development/web-deployment.webp',
          alt: 'Automated deployment and testing dashboard',
        },
        deliverable: 'Edge Production Deployment',
      },
    ],
    relatedWorks: [
      {
        id: 'w-web-1',
        brand: 'Northpath Studio',
        title: 'Custom Next.js 15 Flagship',
        category: 'Web / Architecture',
        image: '/images/hero/hero-13-northpath-laptop-code-9x16.webp',
        description: 'Next.js commerce platform engineered for sub-second interactions.',
        year: '2026',
      },
      {
        id: 'w-web-2',
        brand: 'Hillcrest Architectural Homes',
        title: 'Luxury Residential Showcase',
        category: 'Web / Platform',
        image: '/images/hero/hero-02-hillcrest-homes-4x5.webp',
        description: 'Multi-device editorial showcase with custom consultation booking funnel.',
        year: '2026',
      },
      {
        id: 'w-web-3',
        brand: 'Vellum & Press Publishing',
        title: 'Editorial UX Blueprint',
        category: 'Web / Conversion UX',
        image: '/images/pages/P08-services-web-devices-16x9.webp',
        description: 'Refined typography-first digital reader and archival bookstore.',
        year: '2026',
      },
    ],
  },

  'video-photo': {
    animationVariant: 'iris-fade',
    stepTransitionStyle: 'iris',
    heroHeadline: 'Cinematic visual storytelling that commands customer',
    heroItalicWord: 'attention.',
    heroTagline: 'High-impact video and photography crafted to build brand trust and conversions.',
    heroImage: '/images/services/video-photo/video-photo-hero.webp',
    heroImageAlt: 'Cinema camera rig with precision prime lens in production studio',
    statementHeading: 'Visual craft commands attention in crowded markets.',
    statementText:
      'Full-service studio production delivering cinematic brand commercials, high-retention social reels, and high-resolution editorial product photography that commands attention.',
    steps: [
      {
        number: '01',
        name: 'Storyboard & Creative Concept',
        description: 'Visual hooks, narrative pacing, and moodboards aligned with your brand identity.',
        image: {
          src: '/images/services/video-photo/video-photo-concept.webp',
          alt: 'Creative storyboard treatment',
        },
        deliverable: 'Creative Treatment Blueprint',
      },
      {
        number: '02',
        name: 'Studio & Location Capture',
        description: 'High-resolution cinema camera capture and precision architectural studio lighting.',
        image: {
          src: '/images/services/video-photo/video-photo-shoot.webp',
          alt: 'Cinema camera on studio rig',
        },
        deliverable: 'Raw 4K Cinema Footage',
      },
      {
        number: '03',
        name: 'Editorial Cut & Sound Design',
        description: 'Narrative rhythm, sound design, and motion graphics sculpted into polished edits.',
        image: {
          src: '/images/services/video-photo/video-photo-edit.webp',
          alt: 'Editorial timeline and sound design',
        },
        deliverable: 'Master Timeline Assembly',
      },
      {
        number: '04',
        name: 'Color Grading & Film Finish',
        description: 'Color harmony, custom LUTs, and film finish delivering elevated visual elegance.',
        image: {
          src: '/images/services/video-photo/video-photo-color.webp',
          alt: 'Precision color grading monitor suite',
        },
        deliverable: 'Final Color-Graded Masters',
      },
    ],
    relatedWorks: [
      {
        id: 'w-vid-1',
        brand: 'Studio Cinematics',
        title: 'Behind the Scenes Studio Film',
        category: 'Video / Production',
        image: '/images/services/video-photo/video-photo-shoot.webp',
        description: 'Inside our production workflow capturing cinema camera footage and high-end lighting.',
        year: '2026',
      },
      {
        id: 'w-vid-2',
        brand: 'Ember Roasters',
        title: 'Artisanal Roaster Documentary',
        category: 'Video / Commercial',
        image: '/images/hero/hero-07-ember-roasters-coffee-4x5.webp',
        description: 'High-retention cinematic social reel celebrating coffee roasting craft.',
        year: '2026',
      },
      {
        id: 'w-vid-3',
        brand: 'Apex Vision',
        title: 'Product Commercial Campaign',
        category: 'Photo / Stills',
        image: '/images/services/video-photo/video-photo-concept.webp',
        description: 'Multi-platform commercial stills and short-form visual campaign.',
        year: '2026',
      },
    ],
  },

  'email-marketing': {
    animationVariant: 'split-reveal',
    stepTransitionStyle: 'feed',
    heroHeadline: 'Turn your email list into steady, predictable',
    heroItalicWord: 'revenue.',
    heroTagline: 'Automated email flows and targeted campaigns that turn subscribers into repeat buyers.',
    heroImage: '/images/subservices/email/targeted-campaigns-after.jpg',
    heroImageAlt: 'Email marketing automation and segmentation dashboard',
    statementHeading: 'Your email list is the only marketing channel you own 100%.',
    statementText:
      'We create automated welcome flows, cart recovery sequences, and regular targeted campaigns that generate consistent sales without paid ad spend.',
    steps: [
      {
        number: '01',
        name: 'Account & Deliverability Setup',
        description: 'Clean DNS configuration, domain warming, and platform migration to protect your inbox placement.',
        image: {
          src: '/images/services/web-development/web-deployment.webp',
          alt: 'Email deliverability and DNS setup',
        },
        deliverable: 'Deliverability & Domain Audit',
      },
      {
        number: '02',
        name: 'Automated Revenue Flows',
        description: 'Always-on welcome series, cart abandonment recovery, and post-purchase customer win-backs.',
        image: {
          src: '/images/subservices/email/automated-flows-after.jpg',
          alt: 'Automated lifecycle email flow builder',
        },
        deliverable: 'Core Lifecycle Flow Engine',
      },
      {
        number: '03',
        name: 'Template Design & Testing',
        description: 'Clean, mobile-responsive email templates built to look great in Apple Mail, Gmail, and Outlook.',
        image: {
          src: '/images/pages/P12-blog-featured-16x9.webp',
          alt: 'Mobile responsive email layout design',
        },
        deliverable: 'Branded Master Email Kit',
      },
      {
        number: '04',
        name: 'Targeted Broadcast Campaigns',
        description: 'Promotional launches, product drops, and educational newsletters sent to segmented buyer lists.',
        image: {
          src: '/images/subservices/email/targeted-campaigns-after.jpg',
          alt: 'Segmented campaign revenue analytics',
        },
        deliverable: 'Monthly Campaign Calendar',
      },
    ],
    relatedWorks: [
      {
        id: 'w-em-1',
        brand: 'Lumina Home',
        title: 'Automated Flow Revenue Engine',
        category: 'Email / E-Commerce',
        image: '/images/subservices/email/automated-flows-after.jpg',
        description: 'Generated 34% of total shop revenue from automated email sequences within 60 days.',
        year: '2026',
      },
      {
        id: 'w-em-2',
        brand: 'Aura Skincare',
        title: 'VIP Segment Retention Campaign',
        category: 'Email / Retention',
        image: '/images/subservices/email/targeted-campaigns-after.jpg',
        description: 'Custom segmented product drop series delivering 6.8x revenue per recipient.',
        year: '2026',
      },
      {
        id: 'w-em-3',
        brand: 'Oak & Thread',
        title: 'Brand Launch Lifecycle Series',
        category: 'Email / Apparel',
        image: '/images/hero/hero-05-oak-thread-apparel-4x5.webp',
        description: 'High-retention lookbook series engineered for repeat direct-to-consumer purchases.',
        year: '2026',
      },
    ],
  },
};

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const config =
    SERVICE_CONFIGS[service.slug] ||
    (service.slug === 'meta-ads' ? SERVICE_CONFIGS['ppc'] : SERVICE_CONFIGS['seo']);

  const displayChips =
    service.deliverables && service.deliverables.length > 0
      ? service.deliverables.slice(0, 5)
      : ['Strategy', 'Execution', 'Optimization', 'Analytics', 'Reporting'];

  return (
    <main className="overflow-hidden bg-[#0B0B0B] text-white select-none">
      {/* 1. Hero Section */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-white/[0.09] bg-[#0B0B0B] overflow-hidden">
        <MetallicEnvironment />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#C8FF32]/25 text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] w-fit">
                <Sparkles className="w-3.5 h-3.5 text-[#C8FF32]" />
                <span>Discipline · {service.number}</span>
              </div>

              <HeroTextAnimation
                headline={config.heroHeadline}
                italicWord={config.heroItalicWord}
                variant={config.animationVariant}
              />

              <p className="text-base sm:text-lg font-sans text-[#A1A1A1] max-w-xl leading-relaxed">
                {config.heroTagline}
              </p>

              <div className="pt-2">
                <span className="text-xs font-grotesk uppercase tracking-[0.2em] text-[#777777] block mb-3 font-semibold">
                  Core Deliverables
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {displayChips.map((chip, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-white/[0.09] text-xs font-sans font-medium text-[#E5E5E5] hover:border-[#C8FF32]/50 transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C8FF32]" />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="btn-primary inline-flex items-center gap-2.5 text-sm font-semibold"
                >
                  <span>Book Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[4/5] rounded-[24px] overflow-hidden border border-white/[0.09] shadow-[0_20px_60px_rgba(0,0,0,0.45)] bg-[#171717]">
              <Image
                src={config.heroImage}
                alt={config.heroImageAlt}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 550px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white text-xs font-mono">
                <span className="uppercase tracking-widest font-semibold">{service.shortTitle} Engine</span>
                <span className="text-[#C8FF32] font-semibold">Active Practice</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Value Highlights */}
      {service.features && service.features.length >= 3 && (
        <section className="py-12 sm:py-16 bg-[#0B0B0B] border-b border-white/[0.09]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {service.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-[20px] bg-[#171717] border border-white/[0.09] flex flex-col justify-between hover:border-[#C8FF32]/40 transition-all hover:-translate-y-1 shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
                >
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#C8FF32] flex items-center justify-center text-xs font-grotesk font-bold text-[#050505] mb-4">
                      0{idx + 1}
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-2 leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-sans text-[#A1A1A1] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                  {feat.metric && (
                    <div className="mt-4 pt-3 border-t border-white/[0.08] text-[11px] font-mono font-semibold text-[#C8FF32]">
                      {feat.metric}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2b. Core Subservices Grid — White Micro-Dot Canvas */}
      {service.processSteps && service.processSteps.length > 0 && (
        <section className="relative py-16 sm:py-24 bg-[#FFFFFF] text-[#0B0B0B] border-b border-black/[0.08] overflow-hidden">
          <WhiteDotPattern />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-black/10">
              <div>
                <div className="inline-flex items-center gap-2.5 mb-2">
                  <span className="w-2 h-2 bg-[#0B0B0B] ring-2 ring-[#C8FF32]" aria-hidden="true" />
                  <span className="text-xs font-grotesk uppercase tracking-[0.2em] text-[#52525B] font-bold">
                    Dedicated Sub-Disciplines
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#0B0B0B] tracking-tight">
                  Types of{' '}
                  <span className="inline-block px-2 py-0.5 bg-[#C8FF32] text-[#050505] rounded-lg">
                    {service.shortTitle}
                  </span>{' '}
                  Services We Offer
                </h2>
              </div>
              <span className="text-xs font-mono text-[#0B0B0B] bg-[#0B0B0B]/5 px-3 py-1 rounded-full border border-black/10 font-semibold">
                4 Core Sub-Pages Available →
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.processSteps.map((step, idx) => {
                const subSlugs: Record<string, string[]> = {
                  seo: ['on-page-seo', 'off-page-seo', 'local-seo', 'technical-seo'],
                  ppc: ['campaign-strategy', 'ad-creative-copy', 'tracking-pixel-capi', 'budget-scaling'],
                  'social-media': [
                    'account-profile-management',
                    'content-planning-adaptation',
                    'community-engagement-inbox',
                    'performance-tracking-adjustments',
                  ],
                  'email-marketing': [
                    'targeted-email-campaigns',
                    'automated-email-flows',
                    'template-design-testing',
                    'platform-setup-deliverability',
                  ],
                  'web-development': [
                    'nextjs-15-applications',
                    'conversion-rate-optimization',
                    'speed-edge-infrastructure',
                    'custom-booking-funnels',
                  ],
                };
                const currentSlugs = subSlugs[service.slug] || ['on-page-seo', 'off-page-seo', 'local-seo', 'technical-seo'];
                const targetSlug = currentSlugs[idx % currentSlugs.length];
                const href = `/services/${service.slug}/${targetSlug}`;

                return (
                  <Link
                    key={idx}
                    href={href}
                    className="group p-6 sm:p-8 rounded-[20px] bg-[#141414] border border-black/15 hover:border-[#C8FF32]/60 transition-all hover:-translate-y-1 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.12)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-wider">
                          Phase 0{idx + 1}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-[#242424] border border-white/[0.08] flex items-center justify-center text-white group-hover:bg-[#C8FF32] group-hover:text-[#050505] transition-colors">
                          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-3 leading-snug group-hover:text-[#C8FF32] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-sans text-[#A1A1A1] leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-medium text-[#A1A1A1]">
                      <span>View full breakdown</span>
                      <span className="text-[#C8FF32] font-mono">Explore →</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 2c. Fit Matrix */}
      {service.slug === 'ppc' && (
        <section className="py-16 sm:py-20 bg-[#050505] border-b border-white/[0.09]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-[0.2em] block mb-2">
                Strategic Fit Matrix
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Which Paid Media Setup Fits Your Business?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-[20px] bg-[#171717] border border-white/[0.09] flex flex-col justify-between">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-[10px] font-mono font-bold text-white uppercase mb-3 inline-block">
                    Option 01
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    Lead Generation &amp; Calls
                  </h3>
                  <p className="text-xs text-[#A1A1A1] leading-relaxed mb-4">
                    Best for clinics, accountants, contractors, and local services wanting qualified inbound inquiries directly into CRM.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono font-semibold text-[#C8FF32]">
                  Target: High-Intent Inquiries
                </div>
              </div>

              <div className="p-6 rounded-[20px] bg-[#171717] border border-[#C8FF32]/50 shadow-[0_0_24px_rgba(200,255,50,0.08)] flex flex-col justify-between relative">
                <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-[#C8FF32] text-[10px] font-grotesk font-bold text-[#050505] uppercase">
                  Most Popular
                </span>
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-[10px] font-mono font-bold text-white uppercase mb-3 inline-block">
                    Option 02
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    E-Commerce Sales &amp; Scale
                  </h3>
                  <p className="text-xs text-[#A1A1A1] leading-relaxed mb-4">
                    Best for DTC brands and online retailers requiring dynamic product ads, catalog retargeting, and scalable purchase ROAS.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono font-semibold text-[#C8FF32]">
                  Target: Scalable Purchase ROAS
                </div>
              </div>

              <div className="p-6 rounded-[20px] bg-[#171717] border border-white/[0.09] flex flex-col justify-between">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-[10px] font-mono font-bold text-white uppercase mb-3 inline-block">
                    Option 03
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    Event &amp; Local Awareness
                  </h3>
                  <p className="text-xs text-[#A1A1A1] leading-relaxed mb-4">
                    Best for grand openings, webinars, seasonal ticket sales, and time-sensitive geographic promotions.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono font-semibold text-[#C8FF32]">
                  Target: Geographic Density
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.slug === 'email-marketing' && (
        <section className="py-16 sm:py-20 bg-[#050505] border-b border-white/[0.09]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-grotesk font-semibold text-[#C8FF32] uppercase tracking-[0.2em] block mb-2">
                Email Strategic Approach
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Which Email Approach Fits Your Goal?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-[20px] bg-[#171717] border border-white/[0.09] flex flex-col justify-between">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-[10px] font-mono font-bold text-white uppercase mb-3 inline-block">
                    Approach 01
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    Targeted Broadcast Campaigns
                  </h3>
                  <p className="text-xs text-[#A1A1A1] leading-relaxed mb-4">
                    Periodic newsletters, product drops, holiday sales, and company announcements sent to curated segments.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono font-semibold text-[#C8FF32]">
                  Deliverable: High-Impact Broadcasts
                </div>
              </div>

              <div className="p-6 rounded-[20px] bg-[#171717] border border-[#C8FF32]/50 shadow-[0_0_24px_rgba(200,255,50,0.08)] flex flex-col justify-between relative">
                <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-[#C8FF32] text-[10px] font-grotesk font-bold text-[#050505] uppercase">
                  Highest ROI
                </span>
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-[10px] font-mono font-bold text-white uppercase mb-3 inline-block">
                    Approach 02
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    Automated Behavioral Flows
                  </h3>
                  <p className="text-xs text-[#A1A1A1] leading-relaxed mb-4">
                    Always-on welcome sequences, abandoned cart triggers, browse abandonment, and customer win-back flows.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono font-semibold text-[#C8FF32]">
                  Deliverable: Compounding Automation
                </div>
              </div>

              <div className="p-6 rounded-[20px] bg-[#171717] border border-white/[0.09] flex flex-col justify-between">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-[10px] font-mono font-bold text-white uppercase mb-3 inline-block">
                    Approach 03
                  </span>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    Full Lifecycle Retention Engine
                  </h3>
                  <p className="text-xs text-[#A1A1A1] leading-relaxed mb-4">
                    Complete subscriber migration, deliverability warming, VIP tiering, and ongoing conversion split testing.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.08] text-xs font-mono font-semibold text-[#C8FF32]">
                  Deliverable: End-to-End Retention
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Editorial Statement */}
      <section className="py-20 sm:py-24 bg-[#171717] border-b border-white/[0.09]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] block mb-3 font-semibold">
                Strategic Foundation
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight leading-snug">
                {config.statementHeading}
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-base sm:text-lg font-sans text-[#A1A1A1] leading-relaxed">
                {config.statementText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Signature Radial Methodology Diagram */}
      <ServiceApproachSection slug={service.slug} />

      {/* 5. Three Selected Concept Work Cards */}
      <section className="py-20 sm:py-28 bg-[#0B0B0B] border-b border-white/[0.09]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/[0.09] mb-12">
            <div>
              <span className="text-xs font-grotesk uppercase tracking-[0.2em] text-[#A1A1A1] block mb-2 font-semibold">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Related concept{' '}
                <span className="text-[#C8FF32]">
                  executions.
                </span>
              </h2>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-[#171717] border border-white/[0.09] text-xs font-grotesk uppercase tracking-widest text-[#A1A1A1]">
              Direct Production
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.relatedWorks.map((work) => (
              <WorkCard
                key={work.id}
                item={work}
                aspectRatio="4/5"
                onSelect={(selected) => setLightboxItem(selected)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Scalable FAQs Section */}
      <ServiceFaqSection
        theme="white-dotted"
        items={
          getServiceFaqs(service.slug).length > 0
            ? getServiceFaqs(service.slug)
            : (service.faqs || []).map((f, i) => ({
                id: `${service.slug}-${i + 1}`,
                question: f.question,
                answer: f.answer,
              }))
        }
        serviceTitle={service.title}
      />

      {/* 6. Final CTA Banner */}
      <section className="py-24 sm:py-32 bg-[#0B0B0B] text-white relative overflow-hidden" data-surface="dark">
        <MetallicEnvironment />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] text-xs font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] mb-6 border border-[#C8FF32]/25">
            <Sparkles className="w-3.5 h-3.5 text-[#C8FF32]" />
            <span>Next Steps</span>
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight mb-6 text-white">
            Ready to scale your <span className="text-[#C8FF32]">growth?</span>
          </h2>

          <p className="text-[#A1A1A1] text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Schedule a confidential 30-minute growth architecture session with our directors.
          </p>

          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-3 px-10 py-4 rounded-full font-semibold text-base"
          >
            <span>Book Strategy Call</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Lightbox
        item={lightboxItem}
        isOpen={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
      />
    </main>
  );
}
