'use client';

import React from 'react';

export interface ApproachTenet {
  titlePrimary: string;
  titleSecondary: string;
  description: string;
}

export interface ApproachData {
  centerTop: string;
  centerBottom: string;
  tenets: {
    topLeft: ApproachTenet;
    topRight: ApproachTenet;
    bottomLeft: ApproachTenet;
    bottomRight: ApproachTenet;
  };
}

export const APPROACH_DATA: Record<string, ApproachData> = {
  // =========================================================================
  // HUB & TOP-LEVEL SERVICE CATEGORIES
  // =========================================================================
  'all-services': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO DIGITAL GROWTH',
    tenets: {
      topLeft: {
        titlePrimary: 'RESEARCH,',
        titleSecondary: 'NOT GUESSWORK',
        description:
          'We study your customers, competitors, and search demand before launching—so every campaign starts with clear direction.',
      },
      topRight: {
        titlePrimary: 'EXECUTION,',
        titleSecondary: 'NOT COMPLEXITY',
        description:
          'Design, web engineering, search, and paid ads work together in one unified plan instead of disconnected freelancers.',
      },
      bottomLeft: {
        titlePrimary: 'CLARITY,',
        titleSecondary: 'NOT JARGON',
        description:
          'You receive straightforward explanations and transparent reporting you can read in two minutes—never confusing buzzwords.',
      },
      bottomRight: {
        titlePrimary: 'RESULTS,',
        titleSecondary: 'NOT VANITY METRICS',
        description:
          'We measure success by qualified leads, booked calls, and real revenue growth rather than empty impressions.',
      },
    },
  },

  seo: {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO SEARCH & SEO',
    tenets: {
      topLeft: {
        titlePrimary: 'BUYER INTENT,',
        titleSecondary: 'NOT RANDOM KEYWORDS',
        description:
          'We target the exact searches your customers type when they are ready to compare options, call, or request a quote.',
      },
      topRight: {
        titlePrimary: 'TECHNICAL HEALTH,',
        titleSecondary: 'NOT QUICK TRICKS',
        description:
          'Fast page loads, clean mobile layouts, and clear site structure help Google and AI search engines trust your website.',
      },
      bottomLeft: {
        titlePrimary: 'HELPFUL CONTENT,',
        titleSecondary: 'NOT KEYWORD STUFFING',
        description:
          'Every service page and guide is written in clear human language that answers real customer questions and earns trust.',
      },
      bottomRight: {
        titlePrimary: 'ORGANIC LEADS,',
        titleSecondary: 'NOT VANITY TRAFFIC',
        description:
          'We track phone calls, form submissions, and search revenue—never meaningless visitor counts that do not convert.',
      },
    },
  },

  ppc: {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO PAID ADS',
    tenets: {
      topLeft: {
        titlePrimary: 'CLEAR OFFERS,',
        titleSecondary: 'NOT BLIND SPENDING',
        description:
          'Before spending ad budget, we sharpen your offer and landing page so paid clicks turn into real customer inquiries.',
      },
      topRight: {
        titlePrimary: 'ACCURATE TRACKING,',
        titleSecondary: 'NOT BLIND OPTIMIZATION',
        description:
          'Server-side conversion tracking connects every lead and purchase back to the exact ad and audience that drove it.',
      },
      bottomLeft: {
        titlePrimary: 'FRESH CREATIVE,',
        titleSecondary: 'NOT AD FATIGUE',
        description:
          'We test clear headlines, short videos, and multiple angles regularly so your cost per lead stays low over time.',
      },
      bottomRight: {
        titlePrimary: 'PROFITABLE ROAS,',
        titleSecondary: 'NOT EMPTY CLICKS',
        description:
          'We cut wasted spend quickly and scale only the campaigns delivering profitable customers with 0% ad spend markup.',
      },
    },
  },

  'social-media': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO SOCIAL MEDIA',
    tenets: {
      topLeft: {
        titlePrimary: 'GENUINE VALUE,',
        titleSecondary: 'NOT RANDOM POSTING',
        description:
          'Every post is planned around your audience—combining short videos, educational tips, and brand proof that earn attention.',
      },
      topRight: {
        titlePrimary: 'ACTIVE ENGAGEMENT,',
        titleSecondary: 'NOT SILENT INBOXES',
        description:
          'We monitor comments and direct messages promptly in your brand voice, turning interested followers into warm leads.',
      },
      bottomLeft: {
        titlePrimary: 'MONTHLY CALENDARS,',
        titleSecondary: 'NOT LAST-MINUTE RUSH',
        description:
          'Your content is planned, scripted, and approved ahead of time so your channels stay consistent without taking your time.',
      },
      bottomRight: {
        titlePrimary: 'BRAND TRUST,',
        titleSecondary: 'NOT FAKE FOLLOWERS',
        description:
          'We focus on real reach, saves, shares, and customer inquiries that build lasting credibility in your market.',
      },
    },
  },

  'email-marketing': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO EMAIL MARKETING',
    tenets: {
      topLeft: {
        titlePrimary: 'OWNED AUDIENCE,',
        titleSecondary: 'NOT RENTED REACH',
        description:
          'Unlike social algorithms, your email list belongs to you—giving you a direct line to customers whenever you launch.',
      },
      topRight: {
        titlePrimary: 'SMART AUTOMATION,',
        titleSecondary: 'NOT MANUAL FOLLOW-UPS',
        description:
          'Welcome, abandoned-cart, and win-back flows run automatically 24/7 so no interested lead slips through the cracks.',
      },
      bottomLeft: {
        titlePrimary: 'INBOX PLACEMENT,',
        titleSecondary: 'NOT SPAM FOLDERS',
        description:
          'Proper SPF/DKIM authentication and clean list hygiene ensure your emails land safely in the primary inbox.',
      },
      bottomRight: {
        titlePrimary: 'REPEAT REVENUE,',
        titleSecondary: 'NOT MASS BLASTS',
        description:
          'Segmented messaging sends relevant offers to each customer group, driving higher clicks and repeat orders.',
      },
    },
  },

  'web-development': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO WEB DESIGN',
    tenets: {
      topLeft: {
        titlePrimary: 'CLEAR CONVERSIONS,',
        titleSecondary: 'NOT JUST DECORATION',
        description:
          'Every page guides visitors smoothly to call, book a consultation, or request a quote without clutter or confusion.',
      },
      topRight: {
        titlePrimary: 'SUB-SECOND SPEED,',
        titleSecondary: 'NOT BLOATED TEMPLATES',
        description:
          'Built with clean modern code so your website opens almost instantly on mobile phones and passes Core Web Vitals.',
      },
      bottomLeft: {
        titlePrimary: 'MOBILE FIRST,',
        titleSecondary: 'NOT DESKTOP ONLY',
        description:
          'Since most visitors browse on their phones, every layout, button, and form is designed for effortless mobile use.',
      },
      bottomRight: {
        titlePrimary: 'FULL OWNERSHIP,',
        titleSecondary: 'NOT LOCKED PLATFORMS',
        description:
          'You own 100% of your domain, website code, and content—giving you complete freedom with zero platform lock-in.',
      },
    },
  },

  'video-photo': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO VIDEO & PHOTO',
    tenets: {
      topLeft: {
        titlePrimary: 'STRONG HOOKS,',
        titleSecondary: 'NOT BORING INTROS',
        description:
          'The first three seconds decide whether viewers stay. We frame every video to capture attention immediately.',
      },
      topRight: {
        titlePrimary: 'BRAND CONSISTENCY,',
        titleSecondary: 'NOT STOCK PHOTOS',
        description:
          'Authentic photography and sharp color grading showcase your real team, products, and craft at a studio standard.',
      },
      bottomLeft: {
        titlePrimary: 'PLATFORM FORMATS,',
        titleSecondary: 'NOT ONE-SIZE-FITS-ALL',
        description:
          'Deliverables are exported in 9:16 vertical for Reels/TikTok and 16:9 widescreen for your website and ads.',
      },
      bottomRight: {
        titlePrimary: 'BUILT TO CONVERT,',
        titleSecondary: 'NOT JUST LOOK NICE',
        description:
          'Every visual asset is crafted to explain your value clearly and drive more clicks, trust, and inquiries.',
      },
    },
  },

  // =========================================================================
  // SPECIFIC SUB-SERVICE PAGES (Tailored, Accurate & Plain-English)
  // =========================================================================
  'local-seo': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO LOCAL SEO',
    tenets: {
      topLeft: {
        titlePrimary: 'GOOGLE BUSINESS,',
        titleSecondary: 'FULLY OPTIMIZED',
        description:
          'We verify categories, service areas, photos, and weekly updates so your Google Maps profile stands out cleanly.',
      },
      topRight: {
        titlePrimary: 'LOCAL CITATIONS,',
        titleSecondary: '100% CONSISTENT',
        description:
          'Your business name, address, and phone number are matched accurately across trusted local directories and maps.',
      },
      bottomLeft: {
        titlePrimary: 'CUSTOMER REVIEWS,',
        titleSecondary: 'STEADY GROWTH',
        description:
          'Simple review workflows help happy customers leave 5-star Google feedback, building instant trust with locals.',
      },
      bottomRight: {
        titlePrimary: 'MAP PACK CALLS,',
        titleSecondary: 'REAL FOOT TRAFFIC',
        description:
          'We track phone calls, direction requests, and website clicks from Google Maps—turning nearby searches into bookings.',
      },
    },
  },

  'on-page-seo': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO ON-PAGE SEO',
    tenets: {
      topLeft: {
        titlePrimary: 'SEARCH INTENT,',
        titleSecondary: 'MATCHED CLEARLY',
        description:
          'We map every service page to what real buyers search for so visitors immediately see they are in the right place.',
      },
      topRight: {
        titlePrimary: 'CLEAN STRUCTURE,',
        titleSecondary: 'EASY TO SCAN',
        description:
          'Clear headings, meta titles, and readable paragraphs help both human visitors and Google understand your offer.',
      },
      bottomLeft: {
        titlePrimary: 'INTERNAL LINKS,',
        titleSecondary: 'GUIDED JOURNEYS',
        description:
          'Thoughtful links connect related pages across your website, helping search engines crawl and buyers take action.',
      },
      bottomRight: {
        titlePrimary: 'CONVERSION COPY,',
        titleSecondary: 'MORE INQUIRIES',
        description:
          'Every page balances search relevance with clear calls to action so organic visitors become paying clients.',
      },
    },
  },

  'off-page-seo': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO OFF-PAGE SEO',
    tenets: {
      topLeft: {
        titlePrimary: 'QUALITY LINKS,',
        titleSecondary: 'NOT SPAM VOLUME',
        description:
          'We earn backlinks from genuine industry publications and trusted websites—never low-quality link farms.',
      },
      topRight: {
        titlePrimary: 'BRAND MENTIONS,',
        titleSecondary: 'DIGITAL PR',
        description:
          'Reputable citations and editorial features show Google and AI engines that your business is an established leader.',
      },
      bottomLeft: {
        titlePrimary: 'COMPETITOR GAPS,',
        titleSecondary: 'SMART OUTREACH',
        description:
          'We analyze where top competitors earn their authority and systematically build stronger credibility for your domain.',
      },
      bottomRight: {
        titlePrimary: 'SAFE AUTHORITY,',
        titleSecondary: 'LONG-TERM RANKINGS',
        description:
          'White-hat link building protects your website from algorithm penalties while steadily lifting competitive keywords.',
      },
    },
  },

  'technical-seo': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO TECHNICAL SEO',
    tenets: {
      topLeft: {
        titlePrimary: 'CLEAN CRAWLING,',
        titleSecondary: 'ZERO DEAD ENDS',
        description:
          'We fix broken links, duplicate pages, sitemaps, and indexing errors so Google reads your entire site cleanly.',
      },
      topRight: {
        titlePrimary: 'CORE WEB VITALS,',
        titleSecondary: 'FAST LOADING',
        description:
          'Optimizing scripts, images, and layout stability keeps your site fast and smooth on mobile and desktop.',
      },
      bottomLeft: {
        titlePrimary: 'SCHEMA MARKUP,',
        titleSecondary: 'AI & RICH RESULTS',
        description:
          'Structured JSON-LD data helps Google, ChatGPT, and AI Overviews accurately understand your services and reviews.',
      },
      bottomRight: {
        titlePrimary: 'SITE HEALTH,',
        titleSecondary: 'HIGHER RANKINGS',
        description:
          'A technically sound foundation multiplies the impact of every piece of content and campaign you launch.',
      },
    },
  },

  'campaign-strategy-funnel-alignment': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO AD STRATEGY',
    tenets: {
      topLeft: {
        titlePrimary: 'AUDIENCE TARGETING,',
        titleSecondary: 'BUYER FOCUSED',
        description:
          'We structure campaigns around high-intent customer segments rather than broad audiences that waste ad spend.',
      },
      topRight: {
        titlePrimary: 'FUNNEL ALIGNMENT,',
        titleSecondary: 'MATCHED PAGES',
        description:
          'Every ad sends visitors to a focused landing page that repeats the promise and makes booking effortless.',
      },
      bottomLeft: {
        titlePrimary: 'RETARGETING FLOWS,',
        titleSecondary: 'WARM RECOVERY',
        description:
          'Follow-up ads re-engage visitors who viewed your offer without converting yet, bringing them back to book.',
      },
      bottomRight: {
        titlePrimary: 'PIPELINE ROI,',
        titleSecondary: 'MEASURED DAILY',
        description:
          'Campaigns are judged on qualified leads, booked appointments, and cost per acquisition—not cheap clicks.',
      },
    },
  },

  'scroll-stopping-ad-creative-copy': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO AD CREATIVE',
    tenets: {
      topLeft: {
        titlePrimary: '3-SECOND HOOKS,',
        titleSecondary: 'STOP THE SCROLL',
        description:
          'Visual openers and clear headlines grab attention in crowded social feeds before users swipe past.',
      },
      topRight: {
        titlePrimary: 'MULTI-ANGLE TESTS,',
        titleSecondary: 'BEAT AD FATIGUE',
        description:
          'We test problem, proof, and offer angles across Reels, carousels, and statics to keep performance fresh.',
      },
      bottomLeft: {
        titlePrimary: 'DIRECT COPY,',
        titleSecondary: 'CLEAR NEXT STEP',
        description:
          'Simple, persuasive ad copy explains who the offer is for and exactly what happens when they click.',
      },
      bottomRight: {
        titlePrimary: 'LOWER CPA,',
        titleSecondary: 'HIGHER CTR',
        description:
          'Stronger ad creative improves platform relevance scores—lowering what you pay for every qualified lead.',
      },
    },
  },

  'tracking-pixel-conversions-api': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO AD TRACKING',
    tenets: {
      topLeft: {
        titlePrimary: 'SERVER-SIDE CAPI,',
        titleSecondary: 'RELIABLE DATA',
        description:
          'Direct server-to-server tracking captures conversions missed by browser ad blockers and iOS privacy limits.',
      },
      topRight: {
        titlePrimary: 'CLEAN EVENTS,',
        titleSecondary: 'ZERO DUPLICATES',
        description:
          'Deduplicated lead, booking, and purchase events feed clean signals into Meta and Google Ads algorithms.',
      },
      bottomLeft: {
        titlePrimary: 'GA4 & GTM,',
        titleSecondary: 'FULL VISIBILITY',
        description:
          'Google Tag Manager and GA4 are configured cleanly so you see exactly which campaigns drive form fills and calls.',
      },
      bottomRight: {
        titlePrimary: 'SMARTER BIDDING,',
        titleSecondary: 'BETTER RESULTS',
        description:
          'When ad platforms receive accurate conversion data, their targeting automatically finds more high-value buyers.',
      },
    },
  },

  'budget-control-optimization-scaling': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO BUDGET SCALING',
    tenets: {
      topLeft: {
        titlePrimary: 'EARLY CUTS,',
        titleSecondary: 'ZERO WASTED SPEND',
        description:
          'Underperforming ads and expensive placements are paused quickly before they drain your monthly budget.',
      },
      topRight: {
        titlePrimary: 'CONTROLLED SCALING,',
        titleSecondary: 'PROTECT MARGINS',
        description:
          'Winning campaigns are scaled gradually so your cost per lead stays profitable as daily spend grows.',
      },
      bottomLeft: {
        titlePrimary: 'BID DISCIPLINE,',
        titleSecondary: '0% MARKUP',
        description:
          'You pay Google and Meta directly with complete transparency into every dollar spent across your account.',
      },
      bottomRight: {
        titlePrimary: 'NET PROFIT,',
        titleSecondary: 'STEADY GROWTH',
        description:
          'Every budget adjustment is tied to your target cost per customer and real return on ad spend.',
      },
    },
  },

  'nextjs-react-applications': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO CUSTOM WEBSITES',
    tenets: {
      topLeft: {
        titlePrimary: 'BESPOKE DESIGN,',
        titleSecondary: 'NO GENERIC TEMPLATES',
        description:
          'Your site is designed around your brand and customers rather than squeezed into an off-the-shelf theme.',
      },
      topRight: {
        titlePrimary: 'NEXT.JS SPEED,',
        titleSecondary: 'INSTANT LOADS',
        description:
          'Server-rendered React pages load in under a second, keeping visitors engaged instead of bouncing.',
      },
      bottomLeft: {
        titlePrimary: 'SEO READY,',
        titleSecondary: 'BUILT FROM DAY ONE',
        description:
          'Clean semantic HTML, fast Core Web Vitals, and structured metadata are baked into every page automatically.',
      },
      bottomRight: {
        titlePrimary: '100% YOURS,',
        titleSecondary: 'CLEAN CODEBASE',
        description:
          'You own your domain, repository, and hosting with zero proprietary plugins or expensive maintenance traps.',
      },
    },
  },

  'conversion-rate-optimization': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO CONVERSION UX',
    tenets: {
      topLeft: {
        titlePrimary: 'CLEAR HIERARCHY,',
        titleSecondary: '3-SECOND CLARITY',
        description:
          'Visitors immediately see what you offer, who it helps, and how to take the next step above the fold.',
      },
      topRight: {
        titlePrimary: 'FRICTION REMOVAL,',
        titleSecondary: 'SIMPLE FORMS',
        description:
          'We shorten clunky forms, add clear trust signals, and place accessible CTAs where buyers naturally look.',
      },
      bottomLeft: {
        titlePrimary: 'MOBILE THUMB UX,',
        titleSecondary: 'TAP-FRIENDLY FLOW',
        description:
          'Click-to-call buttons, sticky mobile actions, and clean spacing make converting on a phone effortless.',
      },
      bottomRight: {
        titlePrimary: 'MORE LEADS,',
        titleSecondary: 'SAME TRAFFIC',
        description:
          'Raising your conversion rate lowers acquisition costs across SEO, Google Ads, and Meta simultaneously.',
      },
    },
  },

  'account-profile-management': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO PROFILE MANAGEMENT',
    tenets: {
      topLeft: {
        titlePrimary: 'CLEAR BIOS,',
        titleSecondary: 'INSTANT CREDIBILITY',
        description:
          'We refine your bio, profile photo, highlights, and links so new visitors immediately understand what you offer.',
      },
      topRight: {
        titlePrimary: 'CONSISTENT BRANDING,',
        titleSecondary: 'ACROSS PLATFORMS',
        description:
          'Your Instagram, Facebook, LinkedIn, and YouTube profiles share one cohesive visual look and message.',
      },
      bottomLeft: {
        titlePrimary: 'ACCOUNT SECURITY,',
        titleSecondary: '100% YOURS',
        description:
          'You retain full admin ownership and two-factor security over every social account and asset we manage.',
      },
      bottomRight: {
        titlePrimary: 'ALWAYS ACTIVE,',
        titleSecondary: 'ZERO GAPS',
        description:
          'Regular updates, pinned offers, and clean link tracking ensure your profiles never look neglected.',
      },
    },
  },

  'content-planning-platform-adaptation': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO CONTENT PLANNING',
    tenets: {
      topLeft: {
        titlePrimary: 'PLATFORM NATIVE,',
        titleSecondary: 'NO COPY-PASTE',
        description:
          'Each post is shaped for how people actually browse Instagram Reels, LinkedIn, or YouTube Shorts.',
      },
      topRight: {
        titlePrimary: 'MONTHLY CALENDARS,',
        titleSecondary: 'PRE-APPROVED',
        description:
          'You review and approve a full month of posts in advance so there are zero surprises or last-minute rushes.',
      },
      bottomLeft: {
        titlePrimary: 'BALANCED MIX,',
        titleSecondary: 'VALUE & OFFERS',
        description:
          'We blend helpful tips, behind-the-scenes proof, and clear calls to action so followers trust and buy.',
      },
      bottomRight: {
        titlePrimary: 'STEADY REACH,',
        titleSecondary: 'AUDIENCE GROWTH',
        description:
          'Consistent weekly publishing builds momentum with platform algorithms and keeps your brand top of mind.',
      },
    },
  },

  'community-engagement-inbox-care': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO COMMUNITY CARE',
    tenets: {
      topLeft: {
        titlePrimary: 'FAST REPLIES,',
        titleSecondary: 'IN YOUR VOICE',
        description:
          'We respond promptly to comments and direct messages in a friendly, natural tone tailored to your brand.',
      },
      topRight: {
        titlePrimary: 'LEAD ROUTING,',
        titleSecondary: 'ZERO MISSED DMs',
        description:
          'Serious questions and quote requests in your inbox are flagged and forwarded directly to your team.',
      },
      bottomLeft: {
        titlePrimary: 'SPAM FILTERING,',
        titleSecondary: 'CLEAN COMMENTS',
        description:
          'Bot spam and inappropriate comments are cleared promptly so your brand pages stay professional.',
      },
      bottomRight: {
        titlePrimary: 'REAL LOYALTY,',
        titleSecondary: 'HIGHER TRUST',
        description:
          'Active two-way conversations turn passive followers into repeat customers and word-of-mouth advocates.',
      },
    },
  },

  'performance-tracking-monthly-adjustments': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO SOCIAL REPORTING',
    tenets: {
      topLeft: {
        titlePrimary: 'PLAIN ENGLISH,',
        titleSecondary: 'NO CONFUSING CHARTS',
        description:
          'Monthly summaries highlight what worked, what reached the most buyers, and how your audience grew.',
      },
      topRight: {
        titlePrimary: 'CONTENT INSIGHTS,',
        titleSecondary: 'DOUBLE DOWN',
        description:
          'We track saves, shares, watch time, and profile clicks to produce more of the topics your audience loves.',
      },
      bottomLeft: {
        titlePrimary: 'LEAD ATTRIBUTION,',
        titleSecondary: 'REAL INQUIRIES',
        description:
          'Website clicks, DM inquiries, and link-in-bio actions are tracked alongside reach so ROI stays clear.',
      },
      bottomRight: {
        titlePrimary: 'MONTHLY TUNING,',
        titleSecondary: 'CONTINUOUS LIFT',
        description:
          'Every month’s data directly shapes next month’s content calendar for stronger engagement.',
      },
    },
  },

  'targeted-email-campaigns': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO EMAIL CAMPAIGNS',
    tenets: {
      topLeft: {
        titlePrimary: 'SMART SEGMENTS,',
        titleSecondary: 'RELEVANT OFFERS',
        description:
          'Subscribers receive campaigns matched to their interests and purchase history rather than generic blasts.',
      },
      topRight: {
        titlePrimary: 'CLEAR COPY,',
        titleSecondary: 'STRONG CALLS TO ACTION',
        description:
          'Concise, scannable emails respect your reader’s time and guide them straight to the offer or booking page.',
      },
      bottomLeft: {
        titlePrimary: 'TIMED LAUNCHES,',
        titleSecondary: 'CONSISTENT CADENCE',
        description:
          'Seasonal promotions, product drops, and helpful newsletters keep your brand top of mind every week.',
      },
      bottomRight: {
        titlePrimary: 'ATTRIBUTED SALES,',
        titleSecondary: 'MEASURED ROI',
        description:
          'Every campaign tracks clicks, conversions, and revenue generated so your email list pays for itself.',
      },
    },
  },

  'automated-email-flows': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO EMAIL AUTOMATION',
    tenets: {
      topLeft: {
        titlePrimary: 'WELCOME SERIES,',
        titleSecondary: 'FIRST IMPRESSIONS',
        description:
          'New leads and subscribers immediately receive your story, best proof, and next step while interest is highest.',
      },
      topRight: {
        titlePrimary: 'CART RECOVERY,',
        titleSecondary: 'RECOVER LOST SALES',
        description:
          'Automated reminders gently bring back shoppers who browsed or left items in their cart without checking out.',
      },
      bottomLeft: {
        titlePrimary: 'POST-PURCHASE,',
        titleSecondary: 'REPEAT ORDERS',
        description:
          'Follow-up sequences request reviews, share helpful tips, and introduce complementary products.',
      },
      bottomRight: {
        titlePrimary: '24/7 REVENUE,',
        titleSecondary: 'ON AUTOPILOT',
        description:
          'Once built and tested, behavior-triggered flows convert subscribers every day without manual sending.',
      },
    },
  },

  'template-design-conversion-testing': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO EMAIL DESIGN',
    tenets: {
      topLeft: {
        titlePrimary: 'MOBILE READABLE,',
        titleSecondary: 'ON EVERY DEVICE',
        description:
          'Templates are tested across iPhone, Android, Gmail, and Outlook dark/light modes so layouts never break.',
      },
      topRight: {
        titlePrimary: 'A/B SUBJECT TESTS,',
        titleSecondary: 'HIGHER OPENS',
        description:
          'Testing subject lines, preview text, and send times steadily improves how many subscribers read your emails.',
      },
      bottomLeft: {
        titlePrimary: 'FAST LOADING,',
        titleSecondary: 'CLEAN VISUALS',
        description:
          'Lightweight graphics and clear CTA buttons ensure emails load instantly and make clicking effortless.',
      },
      bottomRight: {
        titlePrimary: 'BRAND POLISH,',
        titleSecondary: 'REUSABLE BLOCKS',
        description:
          'Modular brand templates keep every campaign looking crisp, trustworthy, and unmistakably yours.',
      },
    },
  },

  'platform-setup-migration-list-growth': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO EMAIL SETUP',
    tenets: {
      topLeft: {
        titlePrimary: 'DOMAIN AUTH,',
        titleSecondary: 'SPF, DKIM & DMARC',
        description:
          'Proper DNS authentication protects your sender reputation so emails land in the primary inbox, not spam.',
      },
      topRight: {
        titlePrimary: 'CLEAN MIGRATION,',
        titleSecondary: 'ZERO LOST DATA',
        description:
          'We smoothly move lists, tags, and automations into Klaviyo, Mailchimp, or ActiveCampaign without downtime.',
      },
      bottomLeft: {
        titlePrimary: 'OPT-IN GROWTH,',
        titleSecondary: 'QUALITY SUBSCRIBERS',
        description:
          'High-converting sign-up forms turn website visitors into permission-based subscribers every day.',
      },
      bottomRight: {
        titlePrimary: 'LIST HYGIENE,',
        titleSecondary: 'HIGH DELIVERABILITY',
        description:
          'Removing bounced and unengaged contacts keeps deliverability strong and platform costs lean.',
      },
    },
  },

  'speed-sub-second-edge-infrastructure': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO WEBSITE SPEED',
    tenets: {
      topLeft: {
        titlePrimary: 'EDGE CACHING,',
        titleSecondary: 'GLOBAL DELIVERY',
        description:
          'Pages and assets are served from nearby edge servers so your site opens in under a second anywhere.',
      },
      topRight: {
        titlePrimary: 'IMAGE OPTIMIZATION,',
        titleSecondary: 'WEBP & AVIF',
        description:
          'Photos are compressed cleanly and sized per screen without losing sharpness, cutting load times dramatically.',
      },
      bottomLeft: {
        titlePrimary: 'ZERO BLOAT,',
        titleSecondary: 'CLEAN SCRIPTS',
        description:
          'We remove heavy unused plugins and render-blocking code that slow down mobile browsers.',
      },
      bottomRight: {
        titlePrimary: 'CORE WEB VITALS,',
        titleSecondary: 'SEO & CONVERSION BOOST',
        description:
          'Faster pages keep visitors engaged longer, lower bounce rates, and improve Google search rankings.',
      },
    },
  },

  'custom-lead-booking-funnels': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO BOOKING FUNNELS',
    tenets: {
      topLeft: {
        titlePrimary: 'SIMPLE STEPS,',
        titleSecondary: 'HIGH COMPLETION',
        description:
          'Short, logical intake steps feel easy to finish on mobile—capturing far more leads than long forms.',
      },
      topRight: {
        titlePrimary: 'CALENDAR SYNC,',
        titleSecondary: 'INSTANT BOOKINGS',
        description:
          'Qualified prospects can pick an open slot directly on your calendar without days of email back-and-forth.',
      },
      bottomLeft: {
        titlePrimary: 'CRM & EMAIL ALERTS,',
        titleSecondary: 'ZERO MANUAL ENTRY',
        description:
          'Every submission syncs cleanly to your inbox or CRM with all project details organized automatically.',
      },
      bottomRight: {
        titlePrimary: 'CLEAR FOLLOW-UP,',
        titleSecondary: 'FASTER RESPONSE',
        description:
          'Instant confirmation messages reassure prospects that their inquiry was received and when you will reply.',
      },
    },
  },

  'wordpress-websites': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO WORDPRESS',
    tenets: {
      topLeft: {
        titlePrimary: 'CLEAN THEMES,',
        titleSecondary: 'NO BLOATED BUILDERS',
        description:
          'We build lightweight WordPress sites without heavy unused plugins that slow down mobile loading.',
      },
      topRight: {
        titlePrimary: 'EASY EDITING,',
        titleSecondary: 'FULL CONTROL',
        description:
          'Update text, photos, and blog posts yourself in minutes with a clean, organized WordPress dashboard.',
      },
      bottomLeft: {
        titlePrimary: 'SEO & SECURITY,',
        titleSecondary: 'HARDENED SETUP',
        description:
          'Clean URLs, schema markup, SSL, and automated backups keep your WordPress site fast and protected.',
      },
      bottomRight: {
        titlePrimary: 'BUILT TO CONVERT,',
        titleSecondary: 'MORE INQUIRIES',
        description:
          'Clear service pages, fast contact forms, and mobile click-to-call buttons turn visitors into leads.',
      },
    },
  },

  'wix-websites': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO WIX WEBSITES',
    tenets: {
      topLeft: {
        titlePrimary: 'CUSTOM LAYOUTS,',
        titleSecondary: 'NOT COOKIE-CUTTER',
        description:
          'We customize Wix Studio layouts around your brand colors, photography, and offer—so it looks bespoke.',
      },
      topRight: {
        titlePrimary: 'MOBILE POLISH,',
        titleSecondary: 'CLEAN ON PHONES',
        description:
          'Every section is carefully tuned on the mobile editor so buttons, menus, and text never feel cramped.',
      },
      bottomLeft: {
        titlePrimary: 'LOCAL SEO SETUP,',
        titleSecondary: 'FOUND ON GOOGLE',
        description:
          'Proper page titles, clean slugs, and Google Search Console setup help your Wix site rank for local searches.',
      },
      bottomRight: {
        titlePrimary: 'SIMPLE HANDOFF,',
        titleSecondary: 'MANAGE EASILY',
        description:
          'Easy-to-use bookings, forms, and content editing let your team manage day-to-day updates effortlessly.',
      },
    },
  },

  'facebook-marketing': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO FACEBOOK MARKETING',
    tenets: {
      topLeft: {
        titlePrimary: 'COMMUNITY FIRST,',
        titleSecondary: 'NOT BROADCASTING',
        description:
          'We craft native posts, polls, and group-friendly updates that spark real local shares and comments.',
      },
      topRight: {
        titlePrimary: 'NATIVE VIDEO,',
        titleSecondary: 'NOT EXTERNAL LINKS',
        description:
          'Short-form Reels and native uploads that Facebook’s feed actively distributes instead of burying.',
      },
      bottomLeft: {
        titlePrimary: 'FAST MESSENGER,',
        titleSecondary: 'ZERO MISSED LEADS',
        description:
          'Prompt, warm replies to page comments and Messenger inquiries that turn questions into booked calls.',
      },
      bottomRight: {
        titlePrimary: 'LOCAL TRUST,',
        titleSecondary: 'REAL PROOF',
        description:
          'Customer stories, behind-the-scenes proof, and reviews that build neighborhood buyer confidence.',
      },
    },
  },

  'instagram-marketing': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO INSTAGRAM MARKETING',
    tenets: {
      topLeft: {
        titlePrimary: 'REELS HOOKS,',
        titleSecondary: '3-SECOND RETENTION',
        description:
          'Vertical Reels engineered around early watch-time and shares so Explore surfaces your brand to new buyers.',
      },
      topRight: {
        titlePrimary: 'CAROUSELS,',
        titleSecondary: 'BUILT FOR SAVES',
        description:
          'Step-by-step visual carousels designed to earn saves, shares, and high-intent profile visits.',
      },
      bottomLeft: {
        titlePrimary: 'INSTAGRAM SEO,',
        titleSecondary: 'SEARCHABLE BIOS',
        description:
          'Keyword-aligned bios, alt text, and captions so buyers find you directly in Instagram Search.',
      },
      bottomRight: {
        titlePrimary: 'STORIES & DMS,',
        titleSecondary: 'WARM CONVERSIONS',
        description:
          'Daily Stories and friendly DM conversations that move profile visitors naturally into inquiries.',
      },
    },
  },

  'linkedin-marketing': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO LINKEDIN MARKETING',
    tenets: {
      topLeft: {
        titlePrimary: 'FOUNDER VOICE,',
        titleSecondary: 'NOT CORPORATE FLUFF',
        description:
          'Practical B2B insights written in a real leader’s voice rather than stiff company press releases.',
      },
      topRight: {
        titlePrimary: 'PDF CAROUSELS,',
        titleSecondary: 'DEEP ENGAGEMENT',
        description:
          'High-dwell-time document carousels and case breakdowns that LinkedIn’s feed rewards with reach.',
      },
      bottomLeft: {
        titlePrimary: 'BUYER NETWORK,',
        titleSecondary: 'DECISION-MAKERS',
        description:
          'Consistent, thoughtful commenting and connection-building with your actual target B2B buyers.',
      },
      bottomRight: {
        titlePrimary: 'PIPELINE TRUST,',
        titleSecondary: 'BEFORE THE CALL',
        description:
          'Visible expertise and real client outcomes so prospects already trust your team before booking.',
      },
    },
  },

  'youtube-marketing': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO YOUTUBE GROWTH',
    tenets: {
      topLeft: {
        titlePrimary: 'SEARCH INTENT,',
        titleSecondary: 'EVERGREEN TOPICS',
        description:
          'Video topics mapped directly to what buyers actively search on YouTube and Google every day.',
      },
      topRight: {
        titlePrimary: 'THUMBNAIL & TITLE,',
        titleSecondary: 'FIRST CLICK',
        description:
          'Clear, curiosity-driven packaging planned before filming so your videos earn high click-through rates.',
      },
      bottomLeft: {
        titlePrimary: 'RETENTION EDITING,',
        titleSecondary: 'ZERO FILLER',
        description:
          'Tight pacing, visual chapters, and clean motion graphics that keep viewers watching to the CTA.',
      },
      bottomRight: {
        titlePrimary: 'SHORTS + LONG-FORM,',
        titleSecondary: 'COMPOUNDING',
        description:
          'YouTube Shorts used as top-of-funnel discovery that feeds viewers into your deeper authority videos.',
      },
    },
  },

  'pinterest-marketing': {
    centerTop: 'OUR APPROACH',
    centerBottom: 'TO PINTEREST MARKETING',
    tenets: {
      topLeft: {
        titlePrimary: 'VISUAL SEARCH,',
        titleSecondary: 'KEYWORD BOARDS',
        description:
          'Pin titles, descriptions, and boards structured around Pinterest’s high-intent visual search queries.',
      },
      topRight: {
        titlePrimary: 'DESIGNED PINS,',
        titleSecondary: 'HIGH-SAVE FORMATS',
        description:
          'Crisp 2:3 vertical Pin creatives with clear typography that earn repins and outbound clicks.',
      },
      bottomLeft: {
        titlePrimary: 'SEASONAL TIMING,',
        titleSecondary: '45 DAYS AHEAD',
        description:
          'Publishing seasonal boards early so your Pins index before peak shopper planning windows.',
      },
      bottomRight: {
        titlePrimary: 'EVERGREEN TRAFFIC,',
        titleSecondary: 'DIRECT LINKS',
        description:
          'Every Pin links cleanly to product pages, guides, or lead magnets that compound traffic for months.',
      },
    },
  },
};

const SUBTOPIC_ALIASES: Record<string, string> = {
  'campaign-strategy': 'campaign-strategy-funnel-alignment',
  'ad-creative-copy': 'scroll-stopping-ad-creative-copy',
  'bid-budget-optimization': 'budget-control-optimization-scaling',
  'nextjs-15-applications': 'nextjs-react-applications',
  'content-planning-adaptation': 'content-planning-platform-adaptation',
  'instagram-growth': 'instagram-marketing',
  'facebook-growth': 'facebook-marketing',
};

interface ServiceApproachSectionProps {
  slug?: string;
  subtopic?: string;
  customTitle?: string;
}

export function ServiceApproachSection({
  slug = 'seo',
  subtopic,
  customTitle,
}: ServiceApproachSectionProps) {
  const normalizedSlug =
    slug === 'meta-ads'
      ? 'ppc'
      : slug === 'web'
      ? 'web-development'
      : slug === 'social'
      ? 'social-media'
      : slug;

  const resolvedSubtopic = subtopic ? SUBTOPIC_ALIASES[subtopic] || subtopic : undefined;

  // Prefer subtopic-specific tenets when available; fall back cleanly to parent service category
  const data =
    (resolvedSubtopic && APPROACH_DATA[resolvedSubtopic]) ||
    APPROACH_DATA[normalizedSlug] ||
    APPROACH_DATA['all-services'];

  const centerBottomText =
    resolvedSubtopic && APPROACH_DATA[resolvedSubtopic]
      ? data.centerBottom
      : customTitle
      ? `TO ${customTitle.toUpperCase()}`
      : data.centerBottom;

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#050505] text-white select-none overflow-hidden border-t border-b border-white/[0.09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* DESKTOP LAYOUT */}
        <div className="hidden lg:block relative min-h-[580px] w-full">
          {/* CENTER CIRCULAR HUB */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative w-72 h-72 rounded-full bg-[#171717] border border-[#C8FF32]/40 shadow-[0_0_40px_rgba(200,255,50,0.08)] flex flex-col items-center justify-center text-center p-6 transition-transform duration-300 hover:scale-105">
              <div className="absolute inset-3 rounded-full border border-white/[0.08] pointer-events-none" />
              <span className="text-xl font-display font-extrabold uppercase tracking-widest text-white leading-tight">
                {data.centerTop}
              </span>
              <span className="text-xl sm:text-2xl font-display font-extrabold uppercase tracking-wider text-[#C8FF32] mt-1 leading-tight">
                {centerBottomText}
              </span>
            </div>
          </div>

          {/* SVG CONNECTOR LINES */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            viewBox="0 0 1000 580"
            fill="none"
            preserveAspectRatio="none"
          >
            <path d="M 400 240 L 320 130 L 270 130" stroke="#C8FF32" strokeWidth="1.75" strokeOpacity="0.6" />
            <circle cx="270" cy="130" r="5" fill="#050505" stroke="#C8FF32" strokeWidth="2" />

            <path d="M 600 240 L 680 130 L 730 130" stroke="#C8FF32" strokeWidth="1.75" strokeOpacity="0.6" />
            <circle cx="730" cy="130" r="5" fill="#050505" stroke="#C8FF32" strokeWidth="2" />

            <path d="M 400 340 L 320 450 L 270 450" stroke="#C8FF32" strokeWidth="1.75" strokeOpacity="0.6" />
            <circle cx="270" cy="450" r="5" fill="#050505" stroke="#C8FF32" strokeWidth="2" />

            <path d="M 600 340 L 680 450 L 730 450" stroke="#C8FF32" strokeWidth="1.75" strokeOpacity="0.6" />
            <circle cx="730" cy="450" r="5" fill="#050505" stroke="#C8FF32" strokeWidth="2" />
          </svg>

          {/* 1. TOP-LEFT */}
          <div className="absolute top-4 left-4 max-w-[290px] text-left z-20">
            <h3 className="text-lg font-display font-extrabold tracking-tight leading-tight uppercase">
              <span className="text-white block">{data.tenets.topLeft.titlePrimary}</span>
              <span className="text-[#C8FF32] block text-xl">
                {data.tenets.topLeft.titleSecondary}
              </span>
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-[#A1A1A1] leading-relaxed font-sans">
              {data.tenets.topLeft.description}
            </p>
          </div>

          {/* 2. TOP-RIGHT */}
          <div className="absolute top-4 right-4 max-w-[290px] text-right z-20">
            <h3 className="text-lg font-display font-extrabold tracking-tight leading-tight uppercase">
              <span className="text-white block">{data.tenets.topRight.titlePrimary}</span>
              <span className="text-[#C8FF32] block text-xl">
                {data.tenets.topRight.titleSecondary}
              </span>
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-[#A1A1A1] leading-relaxed font-sans">
              {data.tenets.topRight.description}
            </p>
          </div>

          {/* 3. BOTTOM-LEFT */}
          <div className="absolute bottom-4 left-4 max-w-[290px] text-left z-20">
            <h3 className="text-lg font-display font-extrabold tracking-tight leading-tight uppercase">
              <span className="text-white block">{data.tenets.bottomLeft.titlePrimary}</span>
              <span className="text-[#C8FF32] block text-xl">
                {data.tenets.bottomLeft.titleSecondary}
              </span>
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-[#A1A1A1] leading-relaxed font-sans">
              {data.tenets.bottomLeft.description}
            </p>
          </div>

          {/* 4. BOTTOM-RIGHT */}
          <div className="absolute bottom-4 right-4 max-w-[290px] text-right z-20">
            <h3 className="text-lg font-display font-extrabold tracking-tight leading-tight uppercase">
              <span className="text-white block">{data.tenets.bottomRight.titlePrimary}</span>
              <span className="text-[#C8FF32] block text-xl">
                {data.tenets.bottomRight.titleSecondary}
              </span>
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-[#A1A1A1] leading-relaxed font-sans">
              {data.tenets.bottomRight.description}
            </p>
          </div>
        </div>

        {/* MOBILE & TABLET LAYOUT */}
        <div className="lg:hidden flex flex-col items-center gap-8">
          <div className="w-60 h-60 rounded-full bg-[#171717] border border-[#C8FF32]/40 flex flex-col items-center justify-center text-center p-6">
            <span className="text-lg font-display font-extrabold uppercase tracking-widest text-white leading-tight">
              {data.centerTop}
            </span>
            <span className="text-lg font-display font-extrabold uppercase tracking-wider text-[#C8FF32] mt-1 leading-tight">
              {centerBottomText}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-xl">
            {[
              data.tenets.topLeft,
              data.tenets.topRight,
              data.tenets.bottomLeft,
              data.tenets.bottomRight,
            ].map((t, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#171717] border border-white/[0.09] flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#C8FF32]" />
                  <span className="text-[10px] font-grotesk font-semibold uppercase tracking-wider text-[#C8FF32]">
                    Principle 0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base font-display font-bold tracking-tight uppercase leading-snug">
                  <span className="text-white">{t.titlePrimary} </span>
                  <span className="text-[#C8FF32]">{t.titleSecondary}</span>
                </h3>
                <p className="mt-2 text-xs text-[#A1A1A1] leading-relaxed">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
